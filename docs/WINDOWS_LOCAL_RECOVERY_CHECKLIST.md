# Windows Git Worktree Backup and Verification

Use this procedure on **each Windows PC** that has a local copy of Full-Stack-Development. It is intentionally separate from synchronization: capture local state first, and only then consider pulling, merging, or changing refs. The helper has been reviewed and its bundle-verification context corrected, but it has **not** been executed against your two PCs; do not treat either machine as backed up until its own run and independent restore checks pass.

## What the helper does

The helper at scripts/New-WindowsRepositoryBackup.ps1:

- Records the current branch, commit, all refs, upstream tracking, remote names/URLs, staged/unstaged/untracked state, ignored-file names, and submodule status.
- Records the exact remote `main`, lowercase `developer`, and a legacy uppercase `Developer` probe. The current remote state has `main` and `developer` synchronized at the same SHA; uppercase `Developer` is absent.
- Creates a Git bundle of all refs and verifies it with `git -C <repository-root> bundle verify`, a mirror clone, and `git fsck`. The explicit repository context matters when the helper is launched from another working directory.
- Detects nested Git repositories and creates a separate bundle and status report for each one.
- Copies the complete working tree (including hidden, ignored, and untracked files) into a ZIP while excluding .git internals. It then opens and extracts the ZIP to verify that it is readable.
- Writes a JSON manifest containing SHA-256 hashes of the backup bundles and working-tree archive.

It does **not** fetch, checkout, reset, commit, push, merge, force-push, or delete repository data. Backup files are written outside the repository.

## Run it on each PC

Do not pull or synchronize first. Download the helper from the current main branch into a temporary directory so you can capture the local repository exactly as it stands:

    $script = Join-Path $env:TEMP "New-WindowsRepositoryBackup.ps1"
    Invoke-WebRequest -Uri "https://raw.githubusercontent.com/prayaggaikwad96/Full-Stack-Development/main/scripts/New-WindowsRepositoryBackup.ps1" -OutFile $script
    Get-Content -LiteralPath $script

Review the script, then run it against the actual local repository path. Choose a backup drive/folder outside the repository; use an encrypted drive or an encrypted folder:

    Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
    & $script -RepositoryPath "C:\Prayag Gaikwad\Full-Stack-Development" -BackupRoot "D:\GitBackups"

Change the paths to match the actual PC. Repeat on the second PC using its own local repository path and backup destination.

If D: is unavailable, use a suitable external drive or a folder under your user profile, for example:

    & $script -RepositoryPath "C:\Prayag Gaikwad\Full-Stack-Development" -BackupRoot "$env:USERPROFILE\GitBackups"

## Inspect the results

Each run creates a timestamped folder, for example:

    D:\GitBackups\
      Full-Stack-Development-PC1-20261201-120000\
        Full-Stack-Development-all-refs.bundle
        working-tree-files.zip
        backup-manifest.json
        status-porcelain-v2.txt
        status-including-ignored.txt
        branches-and-upstreams.txt
        refs-and-object-ids.txt
        remote-names-and-urls.txt
        origin-branch-refs.txt
        submodule-status.txt
        ...

Only treat a machine as backed up after:

1. The script reports the root bundle verification passed.
2. Every detected nested repository has a separate verified bundle.
3. The working-tree ZIP extraction test passed.
4. You have copied the backup folder to a second independent storage location.
5. The second copy's files match the SHA-256 hashes in backup-manifest.json.

The script verifies that the Git bundle can be cloned and that the working-tree ZIP can be extracted. The independent second copy and physical restore test from that second location are still owner actions.

## Important handling rules

- The ZIP deliberately includes ignored files so untracked work and local configuration are not silently omitted. It may contain .env files, API keys, tokens, personal data, and other secrets. **Never commit or upload these backup folders to GitHub, cloud sharing, or a public location.** Store them encrypted and restrict access.
- Git bundles preserve committed refs, not uncommitted files; that is why the separate working-tree ZIP is required.
- Nested Git repositories are bundled separately. Inspect every nested-repository status report; the parent ZIP contains its working files but not its .git metadata.
- Junctions are skipped by the file-copy operation. Review any junctions or symlinks used by your worktree separately.
- If the script reports a failed command or an incomplete copy, do not synchronize. Fix the backup issue and rerun the procedure.
- Keep both primary branches and all recovery refs intact until both PCs pass these checks.

## After both machines pass

Compare the origin-branch-refs.txt files and confirm both local origins point to the intended repository. Then inspect the captured status files for local-only commits, uncommitted modifications, untracked work, ignored data, and nested repositories.

Remote `main` and lowercase `developer` are already synchronized at `712c77e955b348b3258f700f0752c68329c100ae` (0 ahead / 0 behind); uppercase `Developer` is absent. This does not prove that either local PC is synchronized. Before treating the two-PC setup as complete, inspect each local branch, upstream, commit SHA, staged/unstaged/untracked/ignored files, nested repositories, and submodules. Create and restore-test independent backups first. Only fast-forward a local branch when its unique work is preserved and the exact local branch name is verified. Do not recreate uppercase `Developer`, force-push, reset, or move remote `main`.


## Safe local fast-forward procedure after both backups pass

Run this procedure separately on **each PC**, only after that PC's backup bundle, complete working-tree archive, independent second copy, SHA-256 checks, and restore test have passed. Do not run it while there are local edits or unknown local-only commits.

Open PowerShell in the repository and set the actual path:

```powershell
Set-Location "C:\Prayag Gaikwad\Full-Stack-Development"

# Stop before fetching if the current worktree contains tracked or untracked changes.
if ((git status --porcelain).Length -ne 0) {
    throw "Worktree is not clean. Preserve and review local changes before syncing."
}

git fetch origin
if ($LASTEXITCODE -ne 0) { throw "Fetch failed; stop." }

# The remote primary refs must agree before either local branch is moved.
$remoteMain = (git rev-parse origin/main).Trim()
$remoteDeveloper = (git rev-parse origin/developer).Trim()
if ($LASTEXITCODE -ne 0 -or $remoteMain -ne $remoteDeveloper) {
    throw "origin/main and origin/developer differ or could not be read. Stop and review; do not synchronize one onto the other."
}

foreach ($branch in @("main", "developer")) {
    $target = "origin/$branch"
    git switch $branch
    if ($LASTEXITCODE -ne 0) { throw "Could not switch to $branch; stop." }

    if ((git status --porcelain).Length -ne 0) {
        throw "Worktree is not clean on $branch; stop without merging."
    }

    # Stop if the local branch has unique or divergent commits.
    git merge-base --is-ancestor HEAD $target
    if ($LASTEXITCODE -ne 0) {
        throw "$branch has unique or divergent local commits. Do not reset, rebase, or force-push; preserve and review them."
    }

    # Only a normal fast-forward to that branch's own upstream is allowed.
    git merge --ff-only $target
    if ($LASTEXITCODE -ne 0) { throw "Fast-forward failed on $branch; stop." }
}

$localMain = (git rev-parse main).Trim()
$localDeveloper = (git rev-parse developer).Trim()
$remoteMain = (git rev-parse origin/main).Trim()
$remoteDeveloper = (git rev-parse origin/developer).Trim()

[pscustomobject]@{
    LocalMain = $localMain
    LocalDeveloper = $localDeveloper
    OriginMain = $remoteMain
    OriginDeveloper = $remoteDeveloper
    AllFourEqual = ($localMain -eq $localDeveloper -and $localMain -eq $remoteMain -and $remoteMain -eq $remoteDeveloper)
}

if ($localMain -ne $localDeveloper -or $localMain -ne $remoteMain -or $remoteMain -ne $remoteDeveloper) {
    throw "Local and remote refs do not all match. Stop and review; do not force synchronization."
}
```

This procedure does not commit, stash, reset, rebase, force-push, or delete branches. If it stops because a local branch has unique commits, leave that branch intact and review its commits against its own `origin/$branch` ref before making a decision. Repeat on the second PC only after the first PC's backup and status evidence have been saved independently.

**Remote audit checkpoint (18 December 2026):** `main` and `developer` were identical at `712c77e955b348b3258f700f0752c68329c100ae`. The remote may advance after this snapshot; the commands above intentionally fetch the current `origin/main` and `origin/developer` rather than hard-coding this SHA. Local completion is established only when the four printed SHAs match on each PC.