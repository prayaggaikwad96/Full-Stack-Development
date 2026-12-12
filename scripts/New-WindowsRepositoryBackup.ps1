[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$RepositoryPath,
    [string]$BackupRoot = (Join-Path $HOME "GitBackups")
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

# Prevent PowerShell 7+ from turning benign native stderr output into terminating errors
# before our explicit $LASTEXITCODE checks run.
if (Get-Variable -Name "PSNativeCommandUseErrorActionPreference" -ErrorAction SilentlyContinue) {
    $PSNativeCommandUseErrorActionPreference = $false
}

function Invoke-GitText {
    param(
        [Parameter(Mandatory = $true)]
        [string]$WorkingDirectory,
        [Parameter(Mandatory = $true)]
        [string[]]$GitArguments
    )

    $output = & git -C $WorkingDirectory @GitArguments 2>&1
    $exitCode = $LASTEXITCODE
    $text = ($output | ForEach-Object { [string]$_ }) -join [Environment]::NewLine

    [pscustomobject]@{
        ExitCode = $exitCode
        Text     = $text
    }
}

function Save-GitReport {
    param(
        [Parameter(Mandatory = $true)]
        [string]$WorkingDirectory,
        [Parameter(Mandatory = $true)]
        [string[]]$GitArguments,
        [Parameter(Mandatory = $true)]
        [string]$Destination,
        [switch]$AllowFailure,
        [switch]$SanitizeUrls
    )

    $result = Invoke-GitText -WorkingDirectory $WorkingDirectory -GitArguments $GitArguments
    $text = $result.Text

    if ($SanitizeUrls) {
        $text = [regex]::Replace($text, '(?i)(https?://)[^/@\s]+@', '$1[REDACTED]@')
    }

    [System.IO.File]::WriteAllText($Destination, $text + [Environment]::NewLine, [System.Text.Encoding]::UTF8)

    if ($result.ExitCode -ne 0 -and -not $AllowFailure) {
        throw "Git command failed ($($GitArguments -join ' ')): $text"
    }

    return $result
}

function Test-HasCommits {
    param([Parameter(Mandatory = $true)][string]$WorkingDirectory)

    $refCheck = Invoke-GitText -WorkingDirectory $WorkingDirectory -GitArguments @("show-ref", "--verify", "--quiet", "HEAD")
    if ($refCheck.ExitCode -eq 0) {
        return $true
    }

    $anyRefCheck = Invoke-GitText -WorkingDirectory $WorkingDirectory -GitArguments @("show-ref")
    return ($anyRefCheck.ExitCode -eq 0 -and -not [string]::IsNullOrWhiteSpace($anyRefCheck.Text))
}

function New-And-VerifyBundle {
    param(
        [Parameter(Mandatory = $true)]
        [string]$WorkingDirectory,
        [Parameter(Mandatory = $true)]
        [string]$BundlePath,
        [Parameter(Mandatory = $true)]
        [string]$TestClonePath
    )

    if (Test-Path -LiteralPath $TestClonePath) {
        Remove-Item -LiteralPath $TestClonePath -Recurse -Force
    }

    try {
        if (-not (Test-HasCommits -WorkingDirectory $WorkingDirectory)) {
            return [pscustomobject]@{
                Bundle            = $null
                Verified          = $false
                SkippedEmptyRepo  = $true
                RestoredCloneFsck = "skipped (no commits)"
                Bytes             = 0
            }
        }

        $createOutput = & git -C $WorkingDirectory bundle create $BundlePath --all 2>&1
        if ($LASTEXITCODE -ne 0) {
            throw "git bundle create failed in '$WorkingDirectory': $($createOutput -join [Environment]::NewLine)"
        }

        $verifyOutput = & git -C $WorkingDirectory bundle verify $BundlePath 2>&1
        if ($LASTEXITCODE -ne 0) {
            throw "git bundle verify failed for '$BundlePath': $($verifyOutput -join [Environment]::NewLine)"
        }

        $cloneOutput = & git clone --mirror $BundlePath $TestClonePath 2>&1
        if ($LASTEXITCODE -ne 0) {
            throw "Bundle restore test (git clone --mirror) failed: $($cloneOutput -join [Environment]::NewLine)"
        }

        $fsckOutput = & git "--git-dir=$TestClonePath" fsck --full --no-reflogs 2>&1
        if ($LASTEXITCODE -ne 0) {
            throw "Restored bundle failed git fsck: $($fsckOutput -join [Environment]::NewLine)"
        }

        [pscustomobject]@{
            Bundle            = $BundlePath
            Verified          = $true
            SkippedEmptyRepo  = $false
            RestoredCloneFsck = "passed"
            Bytes             = (Get-Item -LiteralPath $BundlePath).Length
        }
    }
    finally {
        if (Test-Path -LiteralPath $TestClonePath) {
            Remove-Item -LiteralPath $TestClonePath -Recurse -Force -ErrorAction SilentlyContinue
        }
    }
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw "Git was not found on PATH. Install Git for Windows and reopen PowerShell."
}

if (-not (Test-Path -LiteralPath $RepositoryPath -PathType Container)) {
    throw "RepositoryPath does not exist or is not a directory: $RepositoryPath"
}

$requestedPath = (Resolve-Path -LiteralPath $RepositoryPath).Path
$rootResult = Invoke-GitText -WorkingDirectory $requestedPath -GitArguments @("rev-parse", "--show-toplevel")
if ($rootResult.ExitCode -ne 0 -or [string]::IsNullOrWhiteSpace($rootResult.Text)) {
    throw "RepositoryPath is not inside a valid Git working tree."
}

$repoRoot = (Resolve-Path -LiteralPath $rootResult.Text.Trim()).Path
$repoName = Split-Path -Leaf $repoRoot

$backupRootFull = [System.IO.Path]::GetFullPath($BackupRoot)
$rootPrefix = $repoRoot.TrimEnd([char[]]@('\', '/')) + [System.IO.Path]::DirectorySeparatorChar
if ($backupRootFull.Equals($repoRoot, [System.StringComparison]::OrdinalIgnoreCase) -or
    $backupRootFull.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw "BackupRoot must be outside the repository working tree."
}

New-Item -ItemType Directory -Path $backupRootFull -Force | Out-Null

$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$machine = $env:COMPUTERNAME
if ([string]::IsNullOrWhiteSpace($machine)) {
    $machine = "Windows-PC"
}
$safeMachine = ($machine -replace '[^A-Za-z0-9._-]', '-')
$outputDirectory = Join-Path $backupRootFull "$repoName-$safeMachine-$timestamp"
New-Item -ItemType Directory -Path $outputDirectory -Force | Out-Null

$stageDirectory = Join-Path $outputDirectory "working-tree-staging"
$restoreDirectory = Join-Path $outputDirectory "restore-test-working-tree"
$archivePath = Join-Path $outputDirectory "working-tree-files.zip"
$robocopyLog = Join-Path $outputDirectory "robocopy.log"

$warnings = New-Object System.Collections.Generic.List[string]
$bundleResults = New-Object System.Collections.Generic.List[object]

try {
    # Record read-only Git state before creating backups.
    $stateCommands = @(
        @{ Name = "status-porcelain-v2.txt"; Args = @("status", "--porcelain=v2", "--branch", "--untracked-files=all") },
        @{ Name = "status-including-ignored.txt"; Args = @("status", "--short", "--ignored", "--untracked-files=all") },
        @{ Name = "branches-and-upstreams.txt"; Args = @("branch", "--all", "--verbose", "--verbose") },
        @{ Name = "refs-and-object-ids.txt"; Args = @("show-ref", "--head") },
        @{ Name = "submodule-status.txt"; Args = @("submodule", "status", "--recursive") },
        @{ Name = "remote-names-and-urls.txt"; Args = @("remote", "--verbose") }
    )

    foreach ($entry in $stateCommands) {
        $allow = $entry.Name -eq "submodule-status.txt" -or $entry.Name -eq "remote-names-and-urls.txt"
        $sanitize = $entry.Name -eq "remote-names-and-urls.txt"
        $null = Save-GitReport -WorkingDirectory $repoRoot `
            -GitArguments $entry.Args `
            -Destination (Join-Path $outputDirectory $entry.Name) `
            -AllowFailure:$allow `
            -SanitizeUrls:$sanitize
    }

    # Query both case-distinct development ref names; either may exist remotely.
    $remoteHeads = Save-GitReport -WorkingDirectory $repoRoot `
        -GitArguments @("ls-remote", "--heads", "origin", "main", "Developer", "developer") `
        -Destination (Join-Path $outputDirectory "origin-main-developer-remote-refs.txt") `
        -AllowFailure `
        -SanitizeUrls

    if ($remoteHeads.ExitCode -ne 0) {
        $warnings.Add("Could not query origin's main/Developer/developer refs. Check network access and the origin remote.")
    }

    # Detect nested Git repositories (.git file or directory) without traversing common cache/build trees.
    $rootGitMarker = Join-Path $repoRoot ".git"
    $nestedMarkers = New-Object System.Collections.Generic.List[string]
    $stack = New-Object System.Collections.Stack
    $stack.Push($repoRoot)
    $skipDirectoryNames = @(".git", "node_modules", ".venv", "venv", "__pycache__", "dist", "build")

    while ($stack.Count -gt 0) {
        $currentDirectory = [string]$stack.Pop()
        $children = @(Get-ChildItem -LiteralPath $currentDirectory -Force -ErrorAction SilentlyContinue)
        foreach ($child in $children) {
            if ($child.Name -eq ".git") {
                if (-not $child.FullName.Equals($rootGitMarker, [System.StringComparison]::OrdinalIgnoreCase)) {
                    $nestedMarkers.Add($child.FullName)
                }
                continue
            }

            if ($child.PSIsContainer -and ($skipDirectoryNames -notcontains $child.Name)) {
                $stack.Push($child.FullName)
            }
        }
    }

    $nestedRoots = New-Object System.Collections.Generic.List[string]
    foreach ($marker in ($nestedMarkers | Sort-Object -Unique)) {
        $candidateRoot = Split-Path -Parent $marker
        $nestedRootResult = Invoke-GitText -WorkingDirectory $candidateRoot -GitArguments @("rev-parse", "--show-toplevel")
        if ($nestedRootResult.ExitCode -eq 0 -and -not [string]::IsNullOrWhiteSpace($nestedRootResult.Text)) {
            $nestedRoot = (Resolve-Path -LiteralPath $nestedRootResult.Text.Trim()).Path
            if (-not $nestedRoot.Equals($repoRoot, [System.StringComparison]::OrdinalIgnoreCase) -and
                -not $nestedRoots.Contains($nestedRoot)) {
                $nestedRoots.Add($nestedRoot)
            }
        }
    }

    if ($nestedRoots.Count -gt 0) {
        $warnings.Add("Detected $($nestedRoots.Count) nested Git working tree(s). Separate bundles and status reports were attempted for them.")
    }

    $rootBundle = Join-Path $outputDirectory "$repoName-all-refs.bundle"
    $rootBundleTest = Join-Path $outputDirectory "restore-test-root.git"
    $rootBundleResult = New-And-VerifyBundle -WorkingDirectory $repoRoot -BundlePath $rootBundle -TestClonePath $rootBundleTest
    $bundleResults.Add($rootBundleResult)

    if ($rootBundleResult.SkippedEmptyRepo) {
        $warnings.Add("Root repository has no commits yet; skipped Git bundle creation for root.")
    }

    $nestedIndex = 0
    foreach ($nestedRoot in $nestedRoots) {
        $nestedIndex++
        $nestedName = Split-Path -Leaf $nestedRoot
        $prefix = "nested-{0:D2}-{1}" -f $nestedIndex, ($nestedName -replace '[^A-Za-z0-9._-]', '-')
        $null = Save-GitReport -WorkingDirectory $nestedRoot `
            -GitArguments @("status", "--porcelain=v2", "--branch", "--untracked-files=all") `
            -Destination (Join-Path $outputDirectory "$prefix-status.txt") `
            -AllowFailure

        $nestedBundle = Join-Path $outputDirectory "$prefix-all-refs.bundle"
        $nestedTest = Join-Path $outputDirectory "restore-test-$prefix.git"
        $nestedBundleResult = New-And-VerifyBundle -WorkingDirectory $nestedRoot -BundlePath $nestedBundle -TestClonePath $nestedTest
        $bundleResults.Add($nestedBundleResult)

        if ($nestedBundleResult.SkippedEmptyRepo) {
            $warnings.Add("Nested repository '$nestedRoot' has no commits yet; skipped Git bundle creation for it.")
        }
    }

    # Archive working-tree files (including untracked and ignored files), excluding .git internals.
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    New-Item -ItemType Directory -Path $stageDirectory -Force | Out-Null

    $robocopyOutput = & robocopy $repoRoot $stageDirectory /E /COPY:DAT /DCOPY:DAT /R:1 /W:1 /XJ /XD ".git" /XF ".git" /NFL /NDL /NJH /NJS /NP 2>&1
    $robocopyExit = $LASTEXITCODE
    [System.IO.File]::WriteAllText($robocopyLog, (($robocopyOutput | ForEach-Object { [string]$_ }) -join [Environment]::NewLine), [System.Text.Encoding]::UTF8)

    if ($robocopyExit -ge 8) {
        throw "Robocopy failed with exit code $robocopyExit. See $robocopyLog"
    }
    if ($robocopyExit -gt 0) {
        $warnings.Add("Robocopy completed with exit code $robocopyExit (extra/mismatched/skipped items possible). Review robocopy.log if needed.")
    }

    if (Test-Path -LiteralPath $archivePath) {
        Remove-Item -LiteralPath $archivePath -Force
    }

    [System.IO.Compression.ZipFile]::CreateFromDirectory(
        $stageDirectory,
        $archivePath,
        [System.IO.Compression.CompressionLevel]::Optimal,
        $false
    )

    $zip = [System.IO.Compression.ZipFile]::OpenRead($archivePath)
    try {
        $archiveEntryCount = $zip.Entries.Count
    }
    finally {
        $zip.Dispose()
    }

    if ($archiveEntryCount -lt 1) {
        throw "The working-tree archive is empty."
    }

    [System.IO.Compression.ZipFile]::ExtractToDirectory($archivePath, $restoreDirectory)
    $restoredFileCount = @(Get-ChildItem -LiteralPath $restoreDirectory -File -Recurse -Force -ErrorAction SilentlyContinue).Count
    if ($restoredFileCount -lt 1) {
        throw "The working-tree archive extracted but contains no files."
    }

    Remove-Item -LiteralPath $stageDirectory -Recurse -Force
    Remove-Item -LiteralPath $restoreDirectory -Recurse -Force

    $verifiedBundles = @($bundleResults | Where-Object { $_.Verified -and -not [string]::IsNullOrWhiteSpace($_.Bundle) })
    $hashTargets = @($archivePath) + @($verifiedBundles | ForEach-Object { $_.Bundle })
    $hashes = @()
    foreach ($file in ($hashTargets | Select-Object -Unique)) {
        $hash = Get-FileHash -LiteralPath $file -Algorithm SHA256
        $hashes += [pscustomobject]@{
            File   = (Split-Path -Leaf $file)
            Bytes  = (Get-Item -LiteralPath $file).Length
            SHA256 = $hash.Hash
        }
    }

    $currentBranch = (Invoke-GitText -WorkingDirectory $repoRoot -GitArguments @("branch", "--show-current")).Text.Trim()
    $headCommitResult = Invoke-GitText -WorkingDirectory $repoRoot -GitArguments @("rev-parse", "HEAD")
    $headCommit = if ($headCommitResult.ExitCode -eq 0) { $headCommitResult.Text.Trim() } else { $null }

    $manifest = [pscustomobject]@{
        CreatedAt                    = (Get-Date).ToString("o")
        ComputerName                 = $machine
        Repository                   = $repoRoot
        CurrentBranch                = $currentBranch
        HeadCommit                   = $headCommit
        BackupDirectory              = $outputDirectory
        RootBundleVerified           = [bool]$rootBundleResult.Verified
        NestedRepositoriesDetected   = $nestedRoots.Count
        NestedBundlesVerified        = @($bundleResults | Select-Object -Skip 1 | Where-Object { $_.Verified }).Count
        WorkingTreeArchiveVerified   = $true
        WorkingTreeArchiveEntries    = $archiveEntryCount
        WorkingTreeRestoredFileCount = $restoredFileCount
        Files                        = $hashes
        Warnings                     = @($warnings)
        Notes                        = @(
            "Git bundles preserve committed refs and are verified by bundle verify, mirror clone, and fsck.",
            "The ZIP preserves working-tree files, including untracked and ignored files, while excluding .git metadata.",
            "Nested Git repositories receive separate bundles and status reports.",
            "The working-tree ZIP may contain .env files, credentials, personal data, or other ignored secrets. Keep this backup private and encrypted."
        )
    }

    $manifestPath = Join-Path $outputDirectory "backup-manifest.json"
    $manifest | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath $manifestPath -Encoding UTF8

    Write-Host ""
    Write-Host "BACKUP AND RESTORE TESTS COMPLETED" -ForegroundColor Green
    Write-Host "Repository: $repoRoot"
    Write-Host "Backup directory: $outputDirectory"
    Write-Host "Root Git bundle: $(if ($rootBundleResult.Verified) { 'verified (bundle verify + mirror clone + fsck)' } else { 'skipped (no commits)' })"
    Write-Host "Nested repositories: $($nestedRoots.Count) ($($manifest.NestedBundlesVerified) bundled and verified)"
    Write-Host "Working-tree ZIP: verified ($archiveEntryCount entries; extraction test passed)"
    Write-Host "Manifest: $manifestPath"

    if ($warnings.Count -gt 0) {
        Write-Host ""
        Write-Host "Warnings:" -ForegroundColor Yellow
        foreach ($warning in $warnings) {
            Write-Host " - $warning" -ForegroundColor Yellow
        }
    }

    Write-Host ""
    Write-Host "This script did not fetch, reset, checkout, commit, push, merge, or delete anything in the source repository."
}
finally {
    # Ensure temporary staging and test directories inside $outputDirectory are cleaned up even on failure.
    foreach ($tempPath in @($stageDirectory, $restoreDirectory, $rootBundleTest)) {
        if (-not [string]::IsNullOrWhiteSpace($tempPath) -and (Test-Path -LiteralPath $tempPath)) {
            Remove-Item -LiteralPath $tempPath -Recurse -Force -ErrorAction SilentlyContinue
        }
    }
    if (Test-Path -LiteralPath $outputDirectory) {
        Get-ChildItem -LiteralPath $outputDirectory -Filter "restore-test-*" -Force -ErrorAction SilentlyContinue |
            Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
    }
}