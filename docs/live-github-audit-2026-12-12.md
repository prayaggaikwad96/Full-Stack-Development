# Live GitHub Repository Audit — 12 December 2026 (corrected branch-case refresh)

**Repository:** `prayaggaikwad96/Full-Stack-Development`  
**Scope:** Remote GitHub state only. This report does not inspect either Windows PC, local Git worktrees, or independent backup media. It does not claim an account-wide re-audit of the other six repositories.

## Executive status

- Default branch: `main`; repository is public and not archived.
- Current `main` commit: `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735`.
- Current lowercase `developer` commit: `3a92bad28e966fb72609b68e2fec593d20003bd4`.
- Exact-SHA comparison: `main` is 1 commit ahead / 0 behind `developer`; the one-commit delta changes `README.md`, `.github/workflows/form-demo-safety.yml`, and `scripts/Dheeraj/check_local_only_form_demos.py`.
- The current branch inventory contains 8 refs. The two primary refs are `main` and lowercase `developer`. Uppercase `Developer` is absent from the live branch listing; a direct lookup of that exact ref returned no commit.
- Open PRs in this repository: PR #114 only (draft, unmerged). Open tracking issues: #28, #37, #53, #64 and #66.
- All five push-triggered workflows on the current `main` commit completed successfully.
- PR #114's head before this correction (`f3136791469aff2abaa89dacaaa08a5a2b0ff379`) passed 7/7 returned pull-request workflow runs. This is a point-in-time result; any further PR update creates a new exact head and must be rechecked.

The repository is **not fully synchronized**. Issue #28's two-PC backup, hash-verification, and independent restore-test gate remains open. Do not move `developer` until both local copies are inspected and backed up.

## Live branch inventory

The branch-search endpoint returned these 8 refs:

| Branch | Head SHA | Comparison to `main` | Decision |
|---|---|---:|---|
| `main` | `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` | Default | Retain |
| `developer` | `3a92bad28e966fb72609b68e2fec593d20003bd4` | 0 ahead / 1 behind | Retain; primary development ref |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | `6c68a09756d30a004f2519dab06c9da7494005c8` | 36 ahead / 452 behind | Preserve; unique CodePilot application and test history |
| `docs/live-github-audit-2026-12-07` | `360007b0eeac7aa187a04d2b42ec9328ffb1cdb3` | 2 ahead / 26 behind | Preserve; unique dated audit commits |
| `docs/live-github-audit-2026-12-12` | `32b24c1c1faead9cd734056cf4f59863b200ee1f` | 2 ahead / 0 behind | Preserve; source branch for closed PR #113 |
| `docs/post-merge-audit-2026-12-12` | Current PR #114 head | Active PR branch | Keep while PR #114 is open |
| `docs/repository-status-2026-12-10` | `fad1061f65ce65d0be728f1d57ebfbc2ab550057` | 6 ahead / 14 behind | Preserve; contains unique report/documentation history |
| `fix/form-demo-safety-script-path-2026-12-12` | `5ffc5945834a2cc02502208da4a1de7ccd291493` | 3 ahead / 1 behind | Preserve pending review; closed PR #112 source with branch-only commits |

The previous draft inventory included a separate uppercase `Developer` ref at `3a05a8a1193da4e2441c758fb522bc6fda9037b2`. That name is not present in the latest branch listing, and the exact ref lookup now returns no commit. Therefore it is not a current primary branch and must not be recreated. Keep only `main` and lowercase `developer` as the intended primary branches.

### Branch cleanup decision

No secondary branch is proven safe to delete merely from age or a closed PR:

- The CodePilot archive has 36 unique commits.
- The 7 December audit, 10 December repository-status, 12 December audit and closed-PR #112 source branches all contain branch-only commits.
- PR #114's head is an active review branch and must remain while the PR is open.
- The lowercase `developer` ref contains no commits unique to itself relative to `main`, but its local worktree use and both independent backups have not been checked; do not move or delete it yet.

The cleanup workflow is audit-only and does not delete refs. The connected GitHub toolset available in this session exposes branch search and guarded ref updates but no branch-ref deletion operation. No branch was deleted or rewritten in this audit.

## Pull-request and CI status

- **PR #111** merged to `main` at `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735`. Its exact PR head passed 14/14 reported checks.
- **PR #112** closed unmerged as superseded by #111. Its source ref still has three branch-only commits and is retained pending local/history review.
- **PR #113** closed unmerged as overlapping audit documentation. Its source ref remains present with two branch-only commits.
- **PR #114** is the only open PR. It remains draft; do not merge until its updated exact-head checks complete and a human review is recorded.

### Main push workflows

The following five push-triggered workflows on `main` commit `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` all completed successfully:

| Workflow | Result |
|---|---|
| CodeQL | Success |
| CodePilot tests | Success |
| Repository consistency audit | Success |
| Local-only form demo safety | Success |
| Root gitignore validation | Success |

The CI issue at `3a92bad28e966fb72609b68e2fec593d20003bd4` was caused by a workflow invoking the validator at its old path. PR #111 corrected that path, fixed the nested validator's repository-root calculation, and fixed a false-negative style-in-head assertion. The nested-tree workflow remains a report, not an equality gate.

### PR #114 exact-head evidence at pre-refresh head

At `f3136791469aff2abaa89dacaaa08a5a2b0ff379`, the seven returned workflows completed successfully: CodeQL, CodePilot tests, repository consistency, nested-tree audit, root gitignore validation, local-only form safety, and PowerShell syntax parsing. No formal reviews or inline review threads were returned. These checks are no longer evidence for any commit created after this audit refresh; re-fetch all checks for the updated PR head.

## Workflows and branch-name consistency

The active workflows previously targeted uppercase `Developer` in their push/pull-request branch filters, while the live remote inventory contains lowercase `developer`. That mismatch meant the intended lowercase branch would not receive the same push/PR CI coverage.

This PR changes the active workflow triggers to target `main` and lowercase `developer`, and updates the repository-consistency audit to fetch and compare those exact refs. The cleanup audit classifies both as primary and never deletes them. The backup helper records the exact current refs and probes the old uppercase spelling so any unexpected stale alias can be identified.

## Branch protection, rulesets and repository settings

- The latest branch-name search returns `main` and `developer`; it does not return a protected-status field.
- The repository rulesets endpoint returned an empty list in the prior audit. Detailed classic branch-protection reads returned HTTP 403 to the connected integration.
- Effective required pull requests, required check contexts, strict-up-to-date behavior, conversation resolution, bypass actors, force-push restrictions, and deletion restrictions for either `main` or `developer` remain **unverified**.
- The repository allows auto-merge and merge, squash, and rebase methods; delete-head-branch-on-merge is enabled; automatic branch update is disabled.
- `.github/CODEOWNERS` assigns all paths to the owner only. The proposed ruleset JSON is a template, not an active ruleset. It specifies zero required approvals because self-review is not independent review.

Verify the effective settings directly in [Rules / Branches](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Do not claim the repository is fully protected solely from a protected summary flag.

## Security, dependencies and learning-tree integrity

- CodeQL is configured for GitHub Actions, JavaScript/TypeScript and Python; the current `main` push run passed.
- Dependabot is configured for weekly GitHub Actions updates.
- Complete Dependabot-alert, code-scanning-alert, secret-scanning-alert, push-protection and account-security inventories were not available through the integration. An inaccessible alert endpoint is not evidence of zero alerts.
- No new dependency ecosystem was added because the tracked tree contained no corresponding package manifests/lockfiles.
- The nested-tree comparison is report-only. The historical path-level report found content differences and one-sided files between the canonical and legacy learning trees. Do not bulk-copy, overwrite or delete either tree without path-by-path review.

Review [Security and analysis settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/security_analysis) directly. Revoke and rotate any exposed credential; deleting it from a branch is insufficient.

## Two-PC backup and synchronization gate

Issue #28 remains open. Neither Windows worktree, local-only commits, dirty/untracked/ignored files, nested repositories or external backup locations can be inspected through this remote connector. No evidence of independent backup copies, SHA-256 verification or restore tests from both PCs was supplied.

Before synchronizing `developer`:

1. On each PC, run `scripts/New-WindowsRepositoryBackup.ps1` before pulling or changing refs.
2. Inspect staged, unstaged, untracked, ignored, nested-repository, submodule and local-only commit state.
3. Create a Git bundle of all refs and a full working-tree ZIP, including ignored/untracked files.
4. Copy each backup to independent storage, verify SHA-256 hashes, and restore-test from that independent copy.
5. Confirm both PCs use the intended repository URL and exact remote names `origin/main` and `origin/developer`.
6. Confirm no local-only commits or uncommitted work would be lost.
7. Only then, if the graph remains fast-forwardable and policy permits, fast-forward lowercase `developer` to `origin/main` without force; do not move `main`.

Never upload private backup archives to GitHub. They can contain ignored .env files, credentials, personal data and local-only work.

## Open tracking issues

Retain the five actionable issues until their acceptance criteria are evidenced:

- #28 — two-PC backups, hashes and independent restore tests.
- #37 — account-wide GitHub health remediation.
- #53 — effective branch protection and required-check verification.
- #64 — repository/account security settings and alert remediation.
- #66 — account-wide audit snapshot and per-repository status.

Only Full-Stack-Development was freshly revalidated in this update. The other six connected repositories, their branch inventories, PRs, checks and security settings are not claimed as freshly audited.

## Final disposition

- **Verified:** current remote primary refs are `main` and lowercase `developer`; main is one commit ahead; the five current main push workflows passed; PR #114 pre-refresh head had 7/7 checks.
- **Preserve:** `main`, `developer`, all six non-primary branches listed above, closed PR history, and five open tracking issues.
- **Not performed:** no branch movement/deletion, force-push, reset, history rewrite, security-setting change, secret change or local PC operation.
- **Still owner-side:** verify branch rules/security settings, complete both PC backup/restore runs, review local worktrees, then authorize a normal fast-forward if safe.

**Completion status:** remote CI repair on `main` is verified. Repository branch synchronization, detailed governance/security verification and two-PC recovery are not complete until their owner-side evidence is available.
