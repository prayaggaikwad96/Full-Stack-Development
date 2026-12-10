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


## Final post-PR #105 remote verification — 10 December 2026

This addendum supersedes earlier current-state counts and SHAs above.

### Primary branches and CI

- PR [#105](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/105) merged successfully by squash at `b3363098b104488b9283092b4f0c794a3fd0bf47`.
- `Developer` was advanced from `04f4571a2f5f619436c4ae52410bdf492847636d` to the merge commit with a non-forced, expected-SHA-guarded fast-forward.
- Current `main` and `Developer` both point to `b3363098b104488b9283092b4f0c794a3fd0bf47`; the live compare is **identical, 0 ahead / 0 behind**.
- The exact primary commit has **12/12 check-run records successful**, including CodeQL and the eight Python/Node matrix checks. PR #105's exact head passed **14/14** pull-request checks before merge.
- No open pull requests remain. The closed-PR inventory is **94 total: 68 merged and 26 closed without merging**.

### Current branch and issue inventory

- Current remote branches: `main`, `Developer`, `archive/codepilot-feature-history-before-sync-2026-10-27`, `docs/live-github-audit-2026-12-07`, and `docs/repository-status-2026-12-10`.
- Retain the archive branch: it contains 36 commits not reachable from `main`.
- Retain the 7 December audit branch: it contains two branch-only commits and the historical audit report.
- `docs/repository-status-2026-12-10` remains the only remote cleanup candidate. It has six branch-only commits, and its documentation was superseded by PR #102; nevertheless, first verify it is not checked out, referenced by a worktree, or needed by either local PC, and preserve independent backups. The connected integration has no branch-ref deletion action.
- Five actionable repository issues remain open: #28, #37, #53, #64, and #66. Do not close them until their distinct acceptance criteria are met.

### Protection and security

- Both primary branch objects report `protected=true` and `protection.enabled=true`.
- Both branch summaries report required-status-check enforcement `off` and empty contexts/checks. The repository rulesets endpoint returns no active rulesets; detailed classic branch-protection reads return HTTP 403 to this integration. Effective required-check enforcement and complete rule settings are therefore **not verified** by the connector. An administrator must inspect/activate the intended rules in GitHub Settings and read them back.
- Seven workflow files were reviewed. Every referenced action was pinned to a full 40-character commit SHA; the workflows use read-only `contents: read` permissions at the workflow level, no `pull_request_target` trigger was found, and no `persist-credentials: true` setting was found. CodeQL is configured and passing on the latest primary SHA.
- The root Dependabot configuration covers GitHub Actions weekly. The recursive inventory found no common npm, Python, Cargo, Go, Composer, Maven/Gradle, or Docker dependency manifests, so no extra ecosystem was added.
- The connector does not expose the repository's security-setting or alert endpoints for dependency, code-scanning, or secret-scanning inventories. No zero-alert or complete-security-clearance claim is made. Verify the dependency graph, Dependabot alerts, secret scanning, push protection, and code scanning under [Security and analysis settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/security_analysis), in line with [GitHub's public-repository guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-security-and-analysis-settings-for-your-repository).

### Learning-tree and local recovery

- The PR #105 nested-tree artifact compared 893 paths: 145 identical, 349 line-ending-only, 32 content-different, 0 binary-different, 6 canonical-only, and 361 nested-only. This audit is report-only. Do not bulk-copy, overwrite, or delete either learning tree before reviewing every content-different and one-sided path.
- Neither local Windows worktree was inspected by the remote connector. The two-PC backup helper and checklist have not been executed or independently restore-tested here. Each PC still needs a separate status capture, Git/ref bundle, working-tree archive, nested-repository backups, external encrypted copy, SHA-256 comparison, and restore test.
- Remote branch equality does not establish local equality, clean working trees, or recoverable backups.

This remains a remote-only repository audit. Local backup/restore, effective branch policy readback, complete security-alert inventory, learning-tree semantic reconciliation, and the final deletion decision for the documentation branch remain outstanding.


## Final post-PR #106 remote snapshot — 10 December 2026

This is a point-in-time addendum following PR #106 and before the subsequent README-maintenance PR.

### Synchronization and inventory
- PR #106 merged successfully by squash at `d9bbbcd6bf08370017b7eceb55deb9c37d2cf931`.
- `Developer` was advanced from `b3363098b104488b9283092b4f0c794a3fd0bf47` with a non-forced, expected-SHA-guarded fast-forward.
- `main` and `Developer` both point to `d9bbbcd6bf08370017b7eceb55deb9c37d2cf931`; compare is **identical, 0 ahead / 0 behind**.
- At the time of this snapshot, the PR inventory was **0 open and 95 closed** (69 merged, 26 closed without merging). Five actionable repository issues remained open.
- Five remote branches remained: `main`, `Developer`, the CodePilot archive, the 7 December audit branch, and `docs/repository-status-2026-12-10`. The PR #106 source branch was automatically removed after merge.

### Validation and protection
- The latest main commit's check inventory contained 13 checks: 12 successful and CodeQL analysis still in progress at capture; no failed checks were returned. The Developer form-safety push check also completed successfully.
- Both primary branch objects reported `protected=true` and `protection.enabled=true`, but both summaries continued to report required-status-check enforcement `off` with empty contexts/checks. No active rulesets were returned, and detailed classic rule reads remained inaccessible (HTTP 403). Effective required-check enforcement therefore remained unverified.
- PR #106 passed 14/14 exact-head checks before merging. The four-file diff was documentation-only.
- The current security inventory remains inaccessible through this integration. Verify dependency graph, Dependabot alerts, secret scanning, push protection, and code scanning directly in GitHub Settings. No zero-alert claim is made.

### Remaining local and cleanup work
- `docs/repository-status-2026-12-10` is still the only cleanup candidate, but its six unique commits and both local worktrees must be checked first. The connected integration does not expose branch-ref deletion.
- Both local Windows worktrees, independent encrypted backups, SHA-256 verification, and physical restore tests remain unverified.
- The nested learning-tree report still identifies 32 content differences and 367 one-sided paths; do not automatically overwrite or delete either tree.

This snapshot does not close the five outstanding tracking issues and does not claim local recovery, effective ruleset enforcement, or complete security clearance.


## Final live revalidation after PR #107 — 10 December 2026

This addendum is the latest repository-specific remote snapshot and supersedes earlier point-in-time branch/check/inventory figures above where they differ.

### Primary branches and CI

- Default branch: `main`.
- `main` and `Developer` both point to `31fc18a632b8592e9d6edb6386bead232ad729ff`.
- A fresh compare (`Developer` base, `main` head) reports **identical, 0 ahead / 0 behind**.
- Both primary branch objects report `protected=true` and `protection.enabled=true`.
- Both branch summaries still report `required_status_checks.enforcement_level=off` with empty required `contexts/checks`; the rulesets endpoint returned an empty collection. Detailed classic branch-protection reads returned HTTP 403 through the connected integration. Therefore, effective required-check enforcement is **not verified**, notwithstanding the protected flags.
- The current primary commit has **13/13 successful check runs** and **6/6 successful push-triggered workflow runs**, including CodeQL. These are exact-SHA results; they do not establish that the check contexts are configured as required branch rules.
- PR #107 merged successfully at `31fc18a632b8592e9d6edb6386bead232ad729ff`. The current open-PR inventory is **zero**. Closed PR records remain historical records and were not modified.

### Branch inventory and retention

Five remote refs are present:

| Branch | Current comparison to `main` | Disposition |
|---|---:|---|
| `main` | Primary | Retain |
| `Developer` | Identical (0/0) | Retain |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 36 ahead / 445 behind | Retain; contains unique CodePilot project, tests, license and workflow files |
| `docs/live-github-audit-2026-12-07` | 2 ahead / 19 behind | Retain; contains the dated 7 December report and two branch-only commits |
| `docs/repository-status-2026-12-10` | Diverged: 6 ahead / 7 behind | Cleanup candidate only; comparison changes README, branch setup guide and dated audit. Do not delete until both local worktrees are checked and an independent backup is verified |

The integration exposes no branch-ref deletion operation. The documentation branch was therefore not deleted. The archive and 7 December audit refs contain unique history and must not be removed merely because they are behind `main`.

### Governance, security and recovery

- The proposed `docs/github-main-branch-ruleset.json` targets only `refs/heads/main`, has an empty bypass list, blocks deletion/non-fast-forward updates, requires PRs with resolved review threads, and defines ten strict CI contexts. It is a **template**, not an active ruleset. The current live API evidence still shows no active ruleset and no required-check enforcement in branch summaries. Import/activate only after checking the GitHub preview and exact status context names.
- The intended `Developer` workflow is direct owner pushes, while force-pushes and branch deletions remain blocked; this policy must be checked in the live settings UI.
- `.github/dependabot.yml` configures weekly GitHub Actions updates. Seven reviewed workflows use full 40-character action SHA pins, workflow-level read-only `contents: read` permissions, and no `pull_request_target` or `persist-credentials: true`.
- The exact commit's CodeQL check passed. However, complete Dependabot, code-scanning, secret-scanning and repository security-setting inventories remain inaccessible through this integration. Do not claim zero alerts.
- The remote compare cannot establish whether either Windows PC has uncommitted work, current local refs, independent Git bundles, encrypted off-device backups, SHA-256 verification or a tested restore. These remain open requirements.
- The canonical and nested learning trees still require deliberate review of 32 content-different paths and 367 one-sided paths. Do not bulk-copy, overwrite or delete either tree.

### Tracker updates

The latest remote evidence was appended as comments to issues #28 (two-PC recovery), #37 (account-wide health), #53 (branch-rule governance), #64 (security remediation), and #66 (account-wide audit). These issues remain open because their remaining acceptance criteria cannot be completed by this remote-only integration.

### Final disposition

Remote branch synchronization and exact-SHA CI are verified. PR housekeeping is clear. Active required-check enforcement, live security-alert review, local two-PC backup/restore, and the final documentation-branch deletion decision remain unverified. Do not report the repository as fully complete until those gates are independently verified.
