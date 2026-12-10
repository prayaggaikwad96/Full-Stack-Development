# Live GitHub Repository Audit — 10 December 2026

## Scope and evidence limits

This is a point-in-time remote audit of `prayaggaikwad96/Full-Stack-Development`, refreshed on 10 December 2026 after the owner synchronized `Developer` with the latest `main`. Evidence includes repository metadata, PR search/list results, commit comparisons, workflow job records and artifacts, branch search, workflow configuration, and owner-provided GitHub UI/terminal screenshots. The connected integration cannot inspect local Windows worktrees, read every classic branch-protection detail, inspect all repository security alerts, or delete branch refs.

## Repository and primary branch status

- Default branch: `main`; repository is public and active.
- Current `main`: `2c29e346a1f983cd587865b928d8c1ab8aff0425`.
- Current `Developer`: `2c29e346a1f983cd587865b928d8c1ab8aff0425`.
- Compare (`main` base, `Developer` head): **identical; 0 ahead / 0 behind**.
- PR [#99](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/99) first brought the 150-commit `main` history into `Developer`; its merge commit was `5553599ffbcf76d0ebd499be5107c8505dc9f86a`.
- PR [#100](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/100) then merged the latest 22 CSS Grid learning-file changes from `main` into `Developer`. It merged at 05:40:34 UTC on 10 December 2026 and moved `Developer` to `2c29e346a1f983cd587865b928d8c1ab8aff0425`, now identical to `main`.
- The owner’s terminal screenshot showed a successful direct push of commit `5553599` to `origin/Developer`; PR #100 subsequently completed the additional one-commit update.
- The terminal showed a clean working tree before that direct push. This does not establish that the second PC has pulled the latest `2c29e` commit or that either PC has a verified independent backup/restore copy.

## Pull-request inventory and disposition

- Fresh search before the documentation refresh returned **0 open PRs**.
- PR #102 was merged after its exact-head checks passed. The post-merge inventory is **0 open PRs** and **91 closed PRs** (**65 merged**, **26 closed without merging**); PR #101 remains closed without merge.
- PR #99: merged; `main` → `Developer`; 424 changed files, 45,337 additions, 292 deletions, and 150 commits.
- PR #100: merged; `main` → `Developer`; 22 changed HTML learning files, 146 additions and 38 deletions; head/merge SHA `2c29e346a1f983cd587865b928d8c1ab8aff0425`.
- Older synchronization PRs #35 and #31 remain closed without merge. Do not reopen or merge them; they are superseded historical attempts.
- PR [#101](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/101) was the first documentation-only candidate. The owner closed it unmerged in favor of PR [#102](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/102); its source branch `docs/repository-status-2026-12-10` is retained for historical comparison.
- PR #102 was merged into `main` by squash at `a591777c1f9f2da4de9be60241889529c16871ea` on 10 December 2026 at 05:58:40 UTC. It consolidated the README, branch-protection setup guide, `main` ruleset template, and this audit report. Its exact PR head had 14/14 successful check runs and no unresolved review threads.
- No code or synchronization PR is open. Do not reopen old sync PRs #35 or #31.
- Closed PR records are historical project history, not cleanup targets. Reconsider a closed-unmerged PR only if a still-needed unique contribution is independently identified and reviewed.

## CI evidence for synchronized commit

For commit `2c29e346a1f983cd587865b928d8c1ab8aff0425`, retrieved PR-event job records completed successfully:

| Validation | Result |
|---|---:|
| Python 3.12–3.15 × Node.js 22/24 matrix | 8/8 passed |
| CodeQL analysis | Passed |
| Verify repository invariants | Passed |
| Compare canonical and nested learning trees | Passed (report generated; not an equality gate) |
| Validate ignore rules | Passed |
| Local-only form demo safety | Passed |
| **Total PR-event jobs** | **13/13 passed** |

The push-event query for the same SHA returned seven workflow runs; all seven completed successfully. These results apply to `2c29e`, not to later commits. Re-check exact-head required statuses before merging future changes.

## Branch protection evidence

### `main`

- The owner-provided terminal screenshot showed GitHub rejecting a direct push with `GH006` and stating that changes must be made through a pull request.
- The same message reported **10 of 10 required status checks expected**.
- The owner configured `main` protection in GitHub Settings. The connected integration cannot independently read the full classic branch-protection object; detailed settings are therefore UI/behavior evidence, not API-verified.

### `Developer`

- Owner-provided settings screenshots showed the PR requirement, required status checks, and conversation-resolution requirement disabled for the `Developer` rule.
- The same settings screenshot showed `Do not allow bypassing the above settings` checked, and both `Allow force pushes` and `Allow deletions` unchecked.
- The owner’s direct push succeeded after saving the rule. This confirms the direct-push workflow is working.
- Direct pushes can land before CI finishes; CI is not a pre-push gate on `Developer`. Review push-triggered checks and repair any failures.

Do not weaken `main` protection to solve a `Developer` push problem.

## Branch retention and cleanup decision

Branch searches confirmed these remote refs at the time of audit:

| Branch | Comparison to `main` | Decision |
|---|---|---|
| `main` | Primary | Retain |
| `Developer` | Identical to `main` | Retain |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 36 commits ahead / 439 behind; merge base `d55b6b35d2e3f1e0ebf320379b72425bef15caa1` | **Retain**; contains unique history not reachable from `main` |
| `docs/live-github-audit-2026-12-07` | 2 commits ahead / 13 behind; two changed paths in the compare response | **Retain for now**; source of closed/superseded PR #94 and contains historical audit material |
| `docs/repository-status-2026-12-10` | Former PR #101 head; its three documentation paths are superseded by merged PR #102 | Cleanup candidate after checking local use; branch deletion unavailable through this integration |

The archive and 7 December audit branches are not safe deletion candidates because each contains unique history. The 10 December #101 documentation branch is the only current cleanup candidate: its modified README, branch guide, and audit report have been superseded by the consolidated #102 merge. Before deleting it, confirm it is not checked out or needed by either local worktree and retain a local backup if desired. The connected GitHub integration exposes no branch-ref deletion action, so the candidate was not deleted here. The repository's `.github/workflows/cleanup-redundant-branches.yml` is audit-only and never deletes or rewrites refs.

No open feature or synchronization PR remained at the initial cleanup audit. Closed PR records were retained. The five open issue trackers remain actionable and were not closed to reduce counts.

## Learning-tree differences remain unresolved

The latest nested-tree audit artifact for synchronized commit `2c29e346a1f983cd587865b928d8c1ab8aff0425` (run `48481199544`, artifact `16369404053`) compares 893 paths:

| Result | Paths |
|---|---:|
| Identical | 145 |
| Line-ending-only differences | 349 |
| Content differences | 32 |
| Binary differences | 0 |
| Canonical-only | 6 |
| Nested-only | 361 |
| **Total** | **893** |

This workflow is report-only. Do not bulk-copy, overwrite, or delete either learning tree. Review the 32 content-different and 367 one-sided paths individually before any cleanup.

## Security, dependency and recovery status

- The repository contains CodeQL, CodePilot test, Dependabot, root ignore validation, local-only form safety, and branch-reachability audit workflows/configuration.
- The connector did not provide a complete Dependabot alert, code-scanning alert, secret-scanning alert, push-protection, or account-level security inventory. No zero-alert claim is made.
- The backup helper and two-PC recovery checklist are documented, but independent encrypted backups, SHA-256 verification, and restore tests on both PCs remain unverified.
- Remote branch equality does not prove both local worktrees are synchronized or recoverable. PC 2 still needs to fetch and pull `Developer` and have its working tree checked.

## Remaining repository issues

Five issues were returned as open and remain actionable:

- [#28 — two-PC Git backup and synchronization prerequisites](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28)
- [#37 — account-wide GitHub health remediation](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/37)
- [#53 — required-check governance on primary branches](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/53)
- [#64 — account-wide security remediation register](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/64)
- [#66 — account-wide audit snapshot](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/66)

This repository-specific refresh does not re-audit the other repositories covered by account-wide issues. Keep those issues open until their full scope and acceptance criteria have been checked.

## Final disposition

- Remote `main` and `Developer` are synchronized at `2c29e346a1f983cd587865b928d8c1ab8aff0425`.
- PRs #99 and #100 completed the branch synchronization through normal PR merges.
- PR #102 merged the consolidated documentation update; PR #101 remains closed unmerged. Its source branch is a cleanup candidate because its documentation changes have been superseded.
- No branch or closed PR record was deleted because no safe deletion target was established and the connected tool has no branch-delete action.
- Local two-PC backup/restore, second-PC pull, full security-alert inventory, effective classic rule readback, and semantic learning-tree reconciliation remain outstanding or unverified.

## Post-merge synchronization revalidation — 10 December 2026

- PR #102 merged to `main` as squash commit `a591777c1f9f2da4de9be60241889529c16871ea`.
- Commit `a591777c1f9f2da4de9be60241889529c16871ea` is a direct child of the former synchronized tip `2c29e346a1f983cd587865b928d8c1ab8aff0425`.
- The checked PR head and squash merge commit have the same tree. `Developer` was advanced to the squash merge using a non-forced, expected-SHA-guarded fast-forward.
- Final comparison after that update: `main` and `Developer` are identical at `a591777c1f9f2da4de9be60241889529c16871ea` (0 ahead / 0 behind).
- The post-merge `main` SHA returned 13/13 successful check runs, including CodeQL.
- Final remote branch inventory: 5 refs — `main`, `Developer`, the CodePilot archive branch, `docs/live-github-audit-2026-12-07`, and `docs/repository-status-2026-12-10`. GitHub automatically removed the PR #102 head branch after merge.
- PR inventory after PR #102: 0 open and 91 closed (65 merged, 26 closed without merging). The five repository tracking issues remain open.
- Both primary branches still report `protected=true`. Detailed effective branch-rule settings remain unverified through the connected API; use the saved owner UI evidence and verify the live settings in GitHub before changing policy.
- Local two-PC backups and restore tests, full security-alert inventory, and semantic learning-tree reconciliation remain outstanding.


## Final remote snapshot following PR #103 — 10 December 2026

This section supersedes earlier point-in-time counts and branch-distance figures above where they differ. It records the final remote recheck after PR #103 merged and before this documentation correction is merged.

### Primary branches and validation

- PR #103 merged through the normal pull-request path at `d16d38e3a7e04328c6a59246090c7b9f3dfded7e`.
- `main` and `Developer` both point to `d16d38e3a7e04328c6a59246090c7b9f3dfded7e`; compare status is **identical, 0 ahead / 0 behind**. No force update was used.
- The exact current-main SHA returned **13/13 completed successful check runs**, including CodeQL, and **6/6 successful push-triggered workflow runs**.
- Both primary refs report `protected=true` and `protection.enabled=true`. However, the branch summary reports required-status-check enforcement as `off` with empty contexts, detailed classic protection reads return HTTP 403, and the repository rulesets endpoint returns an empty list. Therefore the effective rules are **not independently API-verified**. The owner's earlier UI/terminal evidence is recorded above; manually inspect the live Rulesets and Branches settings before relying on specific enforcement.

### Current pull-request and branch inventory

- Pull requests: **0 open; 92 closed** (**66 merged**, **26 closed without merging**). PR #102 and PR #103 are merged. PR #101 and PR #94 remain closed without merge; their history is retained.
- Remote refs: **5 branches** — `main`, `Developer`, `archive/codepilot-feature-history-before-sync-2026-10-27`, `docs/live-github-audit-2026-12-07`, and `docs/repository-status-2026-12-10`.
- `archive/codepilot-feature-history-before-sync-2026-10-27`: **36 commits ahead / 441 behind** current `main`; it contains unique CodePilot application, workflow, license, and test history. Retain.
- `docs/live-github-audit-2026-12-07`: **2 commits ahead / 15 behind** current `main`; it changes the README and contains the unique 7 December audit report. The report is not present on `main`; PR #94 is its closed-unmerged historical record. Retain.
- `docs/repository-status-2026-12-10`: **6 commits ahead / 3 behind** current `main`; its only changed paths are `README.md`, `docs/BRANCH_PROTECTION_SETUP.md`, and `docs/live-github-audit-2026-12-10.md`. Their useful content is superseded by the merged PR #102 versions. It is the only current remote branch identified as a cleanup candidate, but verify it is not checked out and has no local-only work before deleting it manually. The connected integration has no branch-ref deletion action, so it remains present.
- PR #102 and PR #103 source branches were automatically removed after their merges. Closed PR records are retained as project history.
- Five actionable tracking issues remain open: #28, #37, #53, #64, and #66. They are not cleanup targets.

### Remaining owner-side verification

- Confirm the `docs/repository-status-2026-12-10` branch is not in use on either PC before removing it from GitHub's Branches page.
- Re-check the effective `main` and `Developer` settings in GitHub UI; the API's `protected` flag alone does not prove required-check enforcement.
- Verify both Windows worktrees, independent encrypted backups, SHA-256 hashes, and restore tests. Remote branch equality does not verify local repositories.
- Review all 32 content-different and 367 one-sided paths in the nested learning-tree report before changing either tree.
- Complete the full Dependabot, code-scanning, secret-scanning, push-protection, and account security inventories in GitHub. The connected integration did not expose these alert collections, so no zero-alert claim is made.

This is a remote-only verification snapshot. It does not certify local PC state, backup restorability, complete security clearance, or semantic equality of the canonical and legacy learning trees.
