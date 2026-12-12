# Live GitHub Repository Audit — 12 December 2026

**Repository:** `prayaggaikwad96/Full-Stack-Development`  
**Scope:** Remote GitHub state only. This report does not inspect either Windows PC, local Git worktrees, or independent backup media.

## Executive status

- Default branch: `main`
- Current `main` commit: `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735`
- Repository visibility: Public
- Repository archived: No
- Open pull requests after PR #111 merged and PR #112 closed: 0, before this audit-document PR was opened
- Open tracking issues: #28, #37, #53, #64, and #66
- Branch comparison: `main` is 3 commits ahead / 0 behind uppercase `Developer`
- Lowercase `developer` is a distinct ref, one commit behind `main`

The repository is **not fully synchronized**. The two-PC backup and restore gate in issue #28 remains unsatisfied and must be completed before moving primary or duplicate refs.

## Branch inventory

The remote branch listing returned the following refs at the audit capture:

| Branch | Head SHA | Protected summary |
|---|---|---|
| `main` | `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` | true |
| `Developer` | `3a05a8a1193da4e2441c758fb522bc6fda9037b2` | false |
| `developer` | `3a92bad28e966fb72609b68e2fec593d20003bd4` | true |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | `6c68a09756d30a004f2519dab06c9da7494005c8` | false |
| `docs/live-github-audit-2026-12-07` | `360007b0eeac7aa187a04d2b42ec9328ffb1cdb3` | false |
| `docs/repository-status-2026-12-10` | `fad1061f65ce65d0be728f1d57ebfbc2ab550057` | false |
| `fix/form-demo-safety-script-path-2026-12-12` | `5ffc5945834a2cc02502208da4a1de7ccd291493` | false |
| `docs/post-merge-audit-2026-12-12` | Temporary documentation review branch | false |

The branch `fix/form-demo-safety-path` used by merged PR #111 was automatically removed after merge because the repository has `delete_branch_on_merge=true`.

### Commit comparisons and retention

| Secondary ref | Commits unique to branch vs current main | Observed tree differences | Decision |
|---|---:|---|---|
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 36 | CodePilot project, workflow, tests and supporting files | Preserve |
| `docs/live-github-audit-2026-12-07` | 2 | README and historical audit report | Preserve |
| `docs/repository-status-2026-12-10` | 6 | README, protection guide and historical audit report | Preserve |
| `fix/form-demo-safety-script-path-2026-12-12` (closed PR #112) | 3 | Workflow and validator | Retain pending local and branch-history review |
| `developer` | 0 | One commit behind main; no tree difference in comparison | Preserve until both PCs and remotes are checked |

The historical refs contain branch-only commits. The closed #112 branch is superseded by the more complete merged #111 change, but its ref still has branch-only commits and changed paths. It should not be deleted solely because its PR is closed. The connector used for this audit does not expose a branch-ref deletion action.

The workflow `.github/workflows/cleanup-redundant-branches.yml` is explicitly read-only: it reports reachability candidates and never deletes, rewrites, or force-updates refs.

## Pull requests

- **PR #111** — merged by squash on 12 December 2026. Merge commit: `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735`.
- PR #111's exact head `786aa03bfd9054331b842f934523e01fce84b4af` passed all 14 reported check runs, including CodeQL, all eight Python/Node combinations, local-only form-demo safety, ignore validation, repository invariants, and nested-tree comparison.
- **PR #112** — closed unmerged as superseded by #111. Its branch remains pending local and history review.
- No open PRs remained immediately after those two PR dispositions.

No historical merged or closed-unmerged PR record was deleted, rewritten, or reopened.

## CI and quality checks

For the merged `main` commit `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735`, all five returned push-triggered workflows completed successfully:

| Workflow | Result |
|---|---|
| CodeQL | Success |
| CodePilot tests | Success |
| Repository consistency audit | Success |
| Local-only form demo safety | Success |
| Root gitignore validation | Success |

The form-demo regression was corrected in PR #111:
1. The workflow invoked the validator at its old path after the file had moved under `scripts/Dheeraj/`.
2. The nested validator still calculated the repository root one directory too shallow.
3. The newsletter test relied on a transient parser flag that was reset by the closing `</style>` tag; it now counts style blocks and verifies that every block is inside `<head>`.

The exact PR head passed 14/14 reported checks. The post-merge push result also passed all five workflows. The nested-tree audit is a report, not an equality gate; its success does not mean the canonical and legacy learning trees are identical.

## Branch protection and repository settings

The latest branch inventory reports:
- `main`: protected summary true
- `Developer`: protected summary false
- `developer`: protected summary true

The repository rulesets endpoint returned an empty list. Detailed classic branch-protection reads for `main`, `Developer`, and `developer` returned HTTP 403 (resource not accessible by integration). Therefore the effective required reviews, required status-check contexts, strict-up-to-date setting, bypass actors, force-push restrictions, and deletion restrictions remain **unverified**.

The repository settings metadata returned:
- Default branch: `main`
- Auto-merge: enabled
- Merge, squash, and rebase methods: enabled
- Delete head branches on merge: enabled
- Automatic update-branch option: disabled

`.github/CODEOWNERS` assigns all files to the repository owner only. The proposed ruleset template specifies zero required approvals; its presence in the repository is not proof that a ruleset is active. Verify the live settings in GitHub's Rules/Branches settings and check every exact required context before relying on the policy.

## Security and dependencies

- `SECURITY.md` provides a private vulnerability-reporting route through GitHub's Security tab where private vulnerability reporting is available.
- CodeQL is configured for GitHub Actions, JavaScript/TypeScript, and Python; the latest merged-main push workflow passed.
- Dependabot is configured for weekly GitHub Actions updates.
- No full Dependabot-alert, code-scanning-alert, secret-scanning-alert, push-protection, or account-security inventory could be verified through the connected integration. An inaccessible endpoint is not evidence of zero alerts.
- The tracked-tree scan and repository metadata available here do not certify that all dependencies, secrets, or security settings are clear.

Review the repository Security and analysis settings directly. If any credential is exposed, revoke and rotate it; deleting it from a Git branch is not sufficient.

## Two-PC recovery and synchronization gate

Issue #28 remains open. Neither local Windows worktree can be inspected through the remote GitHub connector. No independent backup, SHA-256 verification, or restore test from backup media was evidenced for either PC.

Before synchronizing:
1. Run the documented backup helper separately on both PCs before pulling or changing refs.
2. Inspect staged, unstaged, untracked, ignored, nested-repository, and local-only commit state.
3. Create an all-refs Git bundle and a full working-tree archive for each PC.
4. Copy each backup to independent storage, verify SHA-256 hashes, and restore-test from that independent copy.
5. Compare local `origin/main` and `origin/Developer` refs and inspect any local-only commits before changing either local branch.
6. Only if the local worktrees are clean or their unique work is safely preserved, fast-forward uppercase `Developer` to `origin/main` without force. Do not move `main` as a synchronization shortcut.
7. Preserve lowercase `developer` until both PCs and their configured remotes have been checked; do not delete it merely because its name differs by case.

## Open tracking issues

Keep these issues open until their separate acceptance criteria are evidenced:

- #28 — two-PC backup, local worktree inspection, and restore tests.
- #37 — account-wide GitHub health remediation.
- #53 — verified branch protection and required checks.
- #64 — security settings and alert remediation.
- #66 — account-wide audit snapshot.

## Actions completed in this pass

- Merged the reviewed CI correction through PR #111 after its exact-head checks passed.
- Closed PR #112 as superseded and retained its branch history.
- Refreshed README branch/CI status, branch-protection evidence, and Windows backup/synchronization guidance.
- Added this dated remote audit report.
- Preserved all primary, archive, and historical refs.
- Did not force-push, delete branches, rewrite history, change secrets, or claim local backup/security completion.

**Completion status:** CI fix merged and verified on remote main. Full repository governance, security inventory, branch synchronization, and two-PC recovery remain open because their owner-side evidence or elevated GitHub settings access is still required.
