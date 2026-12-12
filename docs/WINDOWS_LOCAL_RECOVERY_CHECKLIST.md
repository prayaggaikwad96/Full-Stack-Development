# Windows Git Worktree Backup and Verification

Use this procedure on **each Windows PC** that has a local copy of Full-Stack-Development. It is intentionally separate from synchronization: capture local state first, and only then consider pulling, merging, or changing refs. The helper has been reviewed and its bundle-verification context corrected, but it has **not** been executed against your two PCs; do not treat either machine as backed up until its own run and independent restore checks pass.

## What the helper does

The helper at scripts/New-WindowsRepositoryBackup.ps1:

- Records the current branch, commit, all refs, upstream tracking, remote names/URLs, staged/unstaged/untracked state, ignored-file names, and submodule status.
- Records the remote `main`, lowercase `developer`, and a legacy uppercase `Developer` probe so an unexpected stale case-variant ref is visible. The intended remote development branch is lowercase `developer`; do not recreate the uppercase name.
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

Only after both PC backups have been independently copied and restore-tested should any branch synchronization be considered. As of 12 December 2026, remote `main` is at `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` and lowercase `developer` is at `3a92bad28e966fb72609b68e2fec593d20003bd4`; a commit-SHA comparison reports `main` one commit ahead / 0 behind `developer`. The uppercase `Developer` ref is absent from the current remote branch inventory; do not recreate it. First verify each PC's local status, upstream tracking, local-only commits, and exact branch casing against the captured remote refs. If and only if both worktrees contain no unique local commits or uncommitted changes that need preservation, fast-forward lowercase `developer` to `origin/main` using a normal fast-forward-only operation, then push `developer` only after verifying the effective branch rule. Do not force-push or move `main`. If either worktree diverges or has uncommitted/untracked work, stop and reconcile it separately before pushing.
