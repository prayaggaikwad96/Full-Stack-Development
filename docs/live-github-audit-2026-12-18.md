# Live GitHub repository audit — 18 December 2026

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)
**Default branch:** `main`
**Verification date:** 18 December 2026
**Scope:** Live repository metadata, branch refs, pull requests, selected check runs, rulesets, and current documentation. This is not an account-wide or local-workstation audit.

## Executive status

- `main` and lowercase `developer` were rechecked after synchronization and were identical at synchronization checkpoint `712c77e955b348b3258f700f0752c68329c100ae` (0 ahead / 0 behind).
- The live branch listing contained 13 refs: `main`, `developer`, and eleven secondary refs.
- The open-PR endpoint returned zero at the baseline audit capture. PR #124 is the current draft documentation refresh; PRs #120, #122, and #123 are closed unmerged with their source branches retained.
- PR #119 merged. PR #121 is closed without merging and its source branch remains present.
- The repository rulesets endpoint returned zero active rulesets. Detailed classic protection reads returned HTTP 403 to the connected integration.
- Check results for the exact primary SHA included completed successes plus pending/in-progress runs; CodeQL was still in progress in the latest push-run query. The full current check set is not yet certified green.
- Five issues remain open: #28, #37, #53, #64, and #66.

## Primary refs and remote synchronization

| Ref | SHA at verification | Branch summary | Relationship |
|---|---|---|---|
| `main` | `712c77e955b348b3258f700f0752c68329c100ae` | `protected=true` | Default branch |
| `developer` | `712c77e955b348b3258f700f0752c68329c100ae` | `protected=true` | 0 ahead / 0 behind `main` |

The `developer` update was a non-force fast-forward with an expected-head check against its prior SHA `3ddc16c05addc646af74473cd5e8865dec7322aa`. GitHub confirmed the ref update succeeded, and the subsequent compare returned `status=identical`, `ahead_by=0`, and `behind_by=0`. No history was rewritten.

Remote ref equality does not certify local state. Issue #28 remains open because the two Windows worktrees, external backups, SHA-256 evidence, and restore tests were not verified.

## Current branch inventory

| Branch | Purpose | Disposition |
|---|---|---|
| `main` | Default branch | Keep |
| `developer` | Primary development branch | Keep; maintain safe alignment with `main` |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | CodePilot and recovery history; unique commits remain | Preserve |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | Superseded CodeQL update branch with unique commits | Preserve pending backup/content review |
| `docs/branch-health-developer-2026-12-18` | Closed PR #122 source; report already distributed | Preserve source branch and PR record |
| `docs/branch-health-refresh-2026-12-18` | Closed PR #120 source; docs integrated into primary refs | Preserve source branch and PR record |
| `docs/current-state-audit-2026-12-18` | Six-commit source for draft PR #124 | Preserve through review; automatic head deletion is enabled on merge |
| `docs/live-github-audit-2026-12-07` | Historical audit | Preserve |
| `docs/live-github-audit-2026-12-12` | Historical audit | Preserve |
| `docs/post-merge-audit-2026-12-18` | Closed PR #121 source; distinct documentation history | Preserve pending comparison and backup |
| `docs/remote-sync-audit-2026-12-18` | 10 commits ahead / 13 behind `main`; closed PR #123 source with distinct local recovery checklist changes | Preserve unique history |
| `docs/repository-status-2026-12-10` | Historical governance snapshot | Preserve |
| `fix/form-demo-safety-script-path-2026-12-12` | Superseded form-demo remediation with unique commits | Preserve pending backup/content review |

Ten retained secondary refs contain branch-only commits not reachable from `main` and remain preserved. The current-state branch carries six documentation commits for PR #124; it is temporary and eligible for automatic head deletion on merge. The `docs/remote-sync-audit-2026-12-18` branch contains distinct local recovery checklist content and is preserved.

## Pull requests and issues

- PR #120 — closed as superseded without merging after its documentation was incorporated; source branch retained.
- PR #122 — closed as superseded without merging because the shared snapshot was published; source branch retained.
- PR #123 — closed as superseded without merging after the corrected Windows recovery checklist and associated documentation were incorporated; source branch retained.
- PR #121 — closed unmerged; source branch retained.
- PR #119 — merged.
- Issues #28, #37, #53, #64, and #66 remain open and track distinct recovery, account-wide health, governance, security, and audit evidence. Do not close them merely because a remote ref update succeeded.

Before merging any PR, fetch its current head and require all applicable checks to finish successfully on that exact SHA. A previously successful run on an older commit does not validate a later head.

## CI and security

At checkpoint `712c77e955b348b3258f700f0752c68329c100ae`, the exact check-runs endpoint returned 22 records: 20 successful and 2 in progress. No failing conclusion was returned. Recheck the exact SHA after all later commits.

The CodeQL Action update to immutable upstream v4.39.7 was merged through PR #117. This does not establish that there are no other security alerts.

Complete Dependabot, code-scanning, secret-scanning, dependency-graph, and push-protection inventories/settings could not be retrieved through the connected integration. Inspect the repository Security tab and Security and analysis settings directly. Do not claim zero alerts or complete security clearance.

## Branch governance

Both primary branch summaries report `protected=true`. The repository rulesets endpoint returned `[]`. Reads of the detailed classic branch-protection endpoints returned HTTP 403 to the integration, so effective review requirements, required contexts, bypass settings, deletion controls, and force-push controls remain unverified.

The recommended configuration is documented in [BRANCH_PROTECTION_SETUP.md](BRANCH_PROTECTION_SETUP.md) and the importable [main ruleset template](github-main-branch-ruleset.json). The template is not an active ruleset. Verify effective settings in Repository Settings → Rules / Rulesets.

## Learning-tree and local-worktree integrity

The latest documented path-level comparison is still the historical 10 December baseline. No new full path-level comparison between the canonical and legacy learning trees was performed for this audit. Do not overwrite or delete either tree based on that older comparison.

Neither Windows PC's worktree was inspected. Local-only commits, staged/unstaged/untracked/ignored files, nested repositories, and external backup/restore status remain unknown.

## Cleanup decision

No secondary branch is proven safe to delete. The archive and historical audit branches retain unique history. The Dependabot and form-safety branches are superseded in purpose but retain branch-only commits. The documentation branches are active review sources or historical audit records.

The connected GitHub integration does not expose a branch-deletion action. No branch was deleted, force-pushed, reset, or rewritten. Keep cleanup automation report-only and require content review plus independent recovery evidence before any retirement.

## Required owner-side actions

1. Inspect both Windows worktrees and reconcile staged, unstaged, untracked, ignored, nested-repository, and local-only commit state.
2. Create separate private backups on both PCs, store each on independent storage, verify SHA-256 hashes, and restore-test them.
3. Verify effective `main` and `developer` rules in GitHub Settings; branch summary flags alone are insufficient.
4. Review all Security and analysis features and current alert inventories.
5. Revisit superseded branches only after the backup and content-review gates have passed.

This audit is remote-only. It does not certify local recovery, active branch-policy enforcement, or a zero-alert security posture.