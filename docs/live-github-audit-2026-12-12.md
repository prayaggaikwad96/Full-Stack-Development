# Live GitHub Repository Audit — 12 December 2026

**Repository:** `prayaggaikwad96/Full-Stack-Development`  
**Scope:** Remote GitHub state only. This report does not inspect either Windows PC, local Git worktrees, or independent backup media.

## Executive status

- Default branch: `main`
- Current `main` commit: `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735`
- Repository visibility: Public
- Repository archived: No
- Open Full-Stack-Development pull requests after consolidation: PR #114 (this documentation review); PR #113 was closed unmerged as a duplicate and its branch remains retained.
- Open tracking issues: #28, #37, #53, #64, and #66
- A live read briefly found uppercase `Developer` missing; it was restored at its last verified SHA `3a05a8a1193da4e2441c758fb522bc6fda9037b2` without changing `main` or rewriting history.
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
| `docs/live-github-audit-2026-12-12` | `32b24c1c1faead9cd734056cf4f59863b200ee1f` | false |
| `docs/post-merge-audit-2026-12-12` | Current PR #114 documentation review branch | false |

The branch `fix/form-demo-safety-path` used by merged PR #111 was automatically removed after merge because the repository has `delete_branch_on_merge=true`.

The uppercase `Developer` ref was re-created at its last verified SHA after a live read found it absent. This restores the exact previous branch tip; it does not move `main`, merge commits, or rewrite history. Its branch summary remains unprotected and effective rules require owner-side verification.

### Commit comparisons and retention

| Secondary ref | Commits unique to branch vs current main | Observed tree differences | Decision |
|---|---:|---|---|
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 36 | CodePilot project, workflow, tests and supporting files | Preserve |
| `docs/live-github-audit-2026-12-07` | 2 | README and historical audit report | Preserve |
| `docs/repository-status-2026-12-10` | 6 | README, protection guide and historical audit report | Preserve |
| `fix/form-demo-safety-script-path-2026-12-12` (closed PR #112) | 3 | Workflow and validator | Retain pending local and branch-history review |
| `developer` | 0 | One commit behind main; no tree difference in comparison | Preserve until both PCs and remotes are checked |

The historical refs contain branch-only commits. The closed #112 branch is superseded by the more complete merged #111 change, but its ref still has branch-only commits and changed paths. It should not be deleted solely because its PR is closed. The connector used for this audit does not expose a branch-ref deletion action.

The workflow `.github/workflows/cleanup-redundant-branches.yml` is explicitly read-only: it reports reachability candidates and never deletes, rewrites, or force-updates refs. It retains `main`, `Developer`, and the case-distinct lowercase `developer` ref pending two-PC worktree and remote verification, instead of classifying lowercase `developer` as a cleanup candidate. The Windows backup helper now records all three exact remote ref names separately.

## Pull requests

- **PR #111** — merged by squash on 12 December 2026. Merge commit: `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735`.
- PR #111's exact head `786aa03bfd9054331b842f934523e01fce84b4af` passed all 14 reported check runs, including CodeQL, all eight Python/Node combinations, local-only form-demo safety, ignore validation, repository invariants, and nested-tree comparison.
- **PR #112** — closed unmerged as superseded by #111. Its branch remains pending local and history review.
- **PR #113** — closed unmerged as an overlapping audit-document PR in favor of the more comprehensive PR #114. Its branch remains in the remote inventory because this integration has no branch-delete operation.
- **PR #114** — the consolidated documentation PR updating the README, branch-protection guide, Windows recovery checklist, and this audit. It is the single open PR in this repository and remains draft pending exact-head checks and review.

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


## Account-wide snapshot — 12 December 2026

This supplemental inventory covers the seven connected public repositories. Branch and PR totals include temporary documentation-review refs created during this audit.

| Repository | Default branch | Branch refs | Default SHA | Protected summary |
|---|---|---:|---|---|
| Full-Stack-Development | `main` | 9 | `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` | true |
| Computer-Classes | `main` | 1 | `93650959172266083b4a59ff17abae1d07593f5e` | true |
| virtual | `main` | 37 | `ab10476c79debe7cdaa9941027022bfaa3ad40e0` | true |
| rea | `main` | 34 | `8a00cd631a46d0520efe336cc6b5cb06848fc302` | true |
| altair | `master` | 11 | `d31731cd540121c4630ffbc607fb3bee34243e61` | true |
| git | `master` | 12 | `5a9679ab38c0c0baacc02ae8d2c7c26b554686a7` | true |
| prayaggaikwad96 | `main` | 4 | `c3db0aa297eb8d9b35e1355e8dc39e3796353466` | true |
| **Total** |  | **108** |  |  |

- Pull requests: **204 total** — 6 open and 198 closed (125 merged; 73 closed unmerged).
- The six open PRs at the account-wide audit capture were Full-Stack-Development #114; virtual #29, #30, #31 and #34; and git #11.
- Six issues remain open: Full-Stack-Development #28, #37, #53, #64 and #66; Computer-Classes #18.
- Default-branch push runs: Full-Stack-Development all five returned workflows passed; Computer-Classes CodeQL passed; virtual CodeQL and GitHub Actions Security Analysis passed while Release/autofix were skipped by conditions. No push runs were returned for rea, altair, git, or the profile repository; missing runs are not green CI evidence.
- The public rulesets endpoint returned zero rulesets for all seven repositories. Detailed classic branch-protection reads are unavailable to this integration. Protected summary flags do not prove effective required reviews, contexts, bypass, force-push, or deletion policy.
- Account-wide dependency, code-scanning, secret-scanning, and push-protection alert inventories remain unverified. Do not claim a clean security inventory.

The account-wide open PR disposition remains: virtual #29/#31 need independent dependency/compatibility review; virtual #30 is non-mergeable with 109 changed files and needs conflict/provenance review; virtual #34 fails the configured Scorecard threshold for agent-base and proxy-from-env; git #11 has no exact-head workflow runs returned. Keep each unmerged until its evidence gates are met.
