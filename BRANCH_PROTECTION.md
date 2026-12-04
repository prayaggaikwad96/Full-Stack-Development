# Branch Protection Baseline — 4 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified live state

| Item | Result |
| --- | --- |
| Default branch | `main` |
| Current `main` SHA | `a1eeacbad5f497109b3160cdfdb04e854fe4313d` |
| Current `Developer` SHA | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Main ahead / Developer behind | 116 / 0 commits |
| Main protected flag | `false` |
| Developer protected flag | `true` (full effective settings not verified) |
| Repository rulesets | 0 returned |
| Main → Developer PR #35 | Open, draft; 330 changed files (40,011 additions; 738 deletions) |
| Exact main / PR-head checks | 26 completed successful records across 14 distinct check names; duplicate names reflect separate push and PR events |
| Branch inventory | 39 refs: 2 primary, 21 other non-primary, 16 safety snapshots (includes this PR branch) |
| Open PRs | PRs #35 and #84 open/draft at this snapshot; #84 is this documentation correction |

The remote graph is fast-forward-compatible: `Developer` is the merge base and `main` is 116 commits ahead with no commits behind. This proves remote ancestry only, not local worktree synchronization, semantic equivalence, or restorable machine backups.

## Protection status

The live rulesets endpoint returned an empty list and the branch API reports `main protected=false`. Do not describe `main` as protected until an active ruleset targeting exactly `refs/heads/main` is visible in GitHub.

The prepared ruleset is [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json). Import it through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules) only after checking the import preview and current check names. The prepared template proposes pull requests, strict required checks, conversation resolution, no routine bypass actors, and restrictions on branch deletion and force pushes.

The prepared template contains twelve required contexts: CodeQL analysis, local-only form demo safety, ignore-rule validation, repository invariants, and the eight Python/Node matrix combinations. The current `main` head has successful runs for these contexts. Confirm the names in GitHub's import preview before activating the ruleset. The nested-tree comparison job is intentionally excluded: it generates a report but does not fail on substantive differences.

The API reports `Developer protected=true` and exposes ten required-check contexts:
- `Verify repository invariants`
- `CodeQL analysis`
- `Python 3.12 / Node.js 22`
- `Python 3.12 / Node.js 24`
- `Python 3.13 / Node.js 22`
- `Python 3.13 / Node.js 24`
- `Python 3.14 / Node.js 22`
- `Python 3.14 / Node.js 24`
- `Python 3.15 / Node.js 22`
- `Python 3.15 / Node.js 24`

The detailed classic protection endpoint returned HTTP 403 through the connected integration. Its independent approval, stale-review dismissal, bypass, force-push, and deletion configuration therefore remains unverified.

## Current checks and security interpretation

For exact `main` / PR #35 head `a1eeacbad5f497109b3160cdfdb04e854fe4313d`, GitHub returned 26 check-run records, all completed successfully, representing 14 distinct names. Duplicate names arise from separate push and pull-request workflow events. The inventory includes CodeQL, the eight Python/Node matrix combinations, local-only form-demo safety, ignore-rule validation, repository invariants, and nested-tree reporting.

A successful nested-tree report does not prove that the canonical and legacy learning trees are equal. The root README identifies `Prayag Gaikwad/` as canonical and `Full-Stack-Development/Prayag Gaikwad/` as a legacy nested copy. Review the current artifact and substantive differences before copying or deleting content.

The connected integration did not provide complete code-scanning, Dependabot-alert, secret-scanning, or account-level security inventories. No zero-alert or complete-security claim is made. Review repository **Security** settings manually.

## PR #35 — synchronization

[PR #35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) remains open and in draft from `main` into `Developer`. It changes 330 files (40,011 additions and 738 deletions). Its exact current head has successful check-run records, but passing checks and a mergeable flag do not approve the learning-content changes.

Keep it in draft until:
- Every changed path, including learning content, renamed/removed files, workflows, scripts, assets and project files, has been reviewed.
- Canonical ownership between `Prayag Gaikwad/` and `Full-Stack-Development/Prayag Gaikwad/` is respected and every substantive difference and unique path is accounted for.
- Both Windows worktrees are inspected, including local-only commits, nested repositories/submodules, ignored, untracked, staged and unstaged files.
- Independent encrypted backups from both PCs are copied to separate storage, hash-verified and restore-tested.
- An independent human review is obtained where available. The recorded PR #35 reviews are owner-authored `COMMENTED` reviews, not independent `APPROVED` reviews.
- The `main` ruleset is active and verified, and the final exact-head checks and full diff are rechecked immediately before synchronization.

Graph compatibility and a mergeable flag do not authorize synchronization. Do not merge, force-push, reset, or delete refs until all gates have evidence.

## Focused remediation PRs already merged

PRs #74 and #75 implemented local-only handling for educational registration and inquiry forms; PR #76 and #79 refreshed audit documentation; PR #82 and #83 corrected the 4 December audit and README/governance status. These merges do not resolve the separate PR #35 synchronization gates.

## Branch retention

The current complete branch search returned 39 refs, including the branch for this documentation PR:
- 2 primary refs: `main` and `Developer`.
- 16 `safety/*` snapshots.
- 21 other non-primary refs with history or purpose requiring review (including this documentation branch).

Preserve every non-primary ref pending unique-history review, open-PR/workflow reference checks, and independent recovery verification. A remote branch tip does not include uncommitted, ignored, untracked, or local-only files. Do not delete branches based only on age, naming, or apparent reachability.

## Two-PC recovery verification

Neither Windows PC's local state, physical backup copy, nor restore test can be verified remotely. Follow [docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) on both machines before synchronization.

The helper at [scripts/New-WindowsRepositoryBackup.ps1](scripts/New-WindowsRepositoryBackup.ps1) captures Git refs and the working tree and verifies its generated bundle/archive. It has not been run on either PC according to the available audit record. Copy each encrypted backup to a second independent storage location, verify hashes, and restore-test from that second copy. Backup folders may include ignored secrets and personal data; do not commit or upload them to GitHub.

## Integration limitations and owner actions

The connected integration can read repository and check metadata and update repository files, but it cannot activate or edit rulesets/classic branch protection. It also cannot inspect either local Windows worktree or perform physical backup/restore tests.

Owner actions before synchronization:
1. Import [the prepared main ruleset](docs/github-main-branch-ruleset.json) through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules).
2. Confirm enforcement is **Active**, its target is exactly `refs/heads/main`, its required contexts match the current workflows, and the bypass list is empty.
3. Run the recovery checklist on both PCs and retain encrypted independent copies plus restore-test evidence.
4. Review the complete PR #35 diff and obtain independent review where available.
5. Re-fetch both branch refs and run final checks immediately before any synchronization.

This document is a live remote-state snapshot as of 4 December 2026. It does not claim that main is protected, that all security alerts are zero, that all learning examples have passed browser QA, or that local PCs are synchronized and recoverable.