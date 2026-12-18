# Live GitHub repository audit — 18 December 2026 (post-PR #119)

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Default branch:** `main`  
**Verification date:** 18 December 2026  
**Scope:** Current remote repository metadata, branch heads, pull requests, issues, selected commit checks, rulesets, and repository documentation. This is not an account-wide or local-workstation audit.

## Executive status

- PR #119 merged on 18 December 2026 at commit `f01b5cc25939648e0225d9c26248f97a83371808`. The merge commit is a direct child of `3ddc16c05addc646af74473cd5e8865dec7322aa` and changes documentation only.
- `main` is now 1 commit ahead of lowercase `developer`; `developer` is 0 commits ahead. Do not fast-forward `developer` until issue #28's independent backup, SHA-256, and restore-test gates are satisfied.
- Uppercase `Developer` is absent.
- The live branch list contains eight refs. PR #119's audit branch was automatically deleted after its merge because `delete_branch_on_merge=true`.
- There are zero open PRs and five open issues: #28, #37, #53, #64, and #66.
- The exact PR #119 head passed 14/14 check-run records before merge. On the new main commit, 12 check-run records were returned: 11 succeeded and CodeQL was still in progress at the latest read.
- The rulesets endpoint returns zero active rulesets. Both primary branch summaries show `protected=true`, but direct classic-protection reads return HTTP 403; effective branch policy remains unverified.
- The current branch-health snapshot is committed as a documentation-only update on all six retained secondary branch heads. The update to protected `main` is proposed separately through this PR. The protected `developer` branch remains unchanged pending the backup/synchronization gate.

## Primary refs and synchronization

| Ref | SHA | Protected summary | Relationship |
|---|---|---|---|
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | true | Default/published source |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | true | One commit behind main |

The only difference currently recorded is the documentation-only merge of PR #119. This remote comparison does not prove either Windows worktree is clean, backed up, or restorable. Keep issue #28 open; do not reset, force-push, or fast-forward local or remote development state until both PCs meet the recovery requirements.

## Branch inventory and retention

The live branch-list endpoint returns eight refs. Ahead/behind values compare each secondary ref with current main.

| Branch | Ahead | Behind | Disposition |
|---|---:|---:|---|
| `main` | 0 | 0 | Keep; default |
| `developer` | 0 | 1 | Keep; primary development ref; sync gated by issue #28 |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 37 | 465 | Preserve unique CodePilot and recovery history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | 2 | 10 | Superseded update; preserve pending backup and content review |
| `docs/live-github-audit-2026-12-07` | 3 | 39 | Preserve dated audit history |
| `docs/live-github-audit-2026-12-12` | 3 | 13 | Preserve dated audit history |
| `docs/repository-status-2026-12-10` | 7 | 27 | Preserve governance history |
| `fix/form-demo-safety-script-path-2026-12-12` | 4 | 14 | Superseded implementation; preserve pending backup and content review |

All six secondary branches contain `docs/GITHUB_BRANCH_HEALTH_2026-12-18.md`. Their ahead counts include the documentation-only maintenance commits. Every secondary branch still has commits not reachable from main. Therefore, no branch is proven safe to delete by ancestry.

The Dependabot update is superseded by the merged CodeQL v4.39.7 update, and the old form-demo path fix is superseded by the current main implementation. These are retirement candidates only; unique commits must not be discarded until the content is reviewed and independent backups are verified. Preserve the CodePilot archive and dated audit history.

GitHub reports `delete_branch_on_merge=true`. The former PR #119 head was removed automatically after merge. This setting does not remove unrelated historical branches or closed-unmerged PR heads.

## Pull requests and issues

- Open PRs: **0**.
- PR #119: merged on 18 December 2026; documentation-only changes; exact head checks passed 14/14 before merge.
- Five open issues remain:
  - #28 — two-PC backup, hash verification, restore tests, and branch-retention prerequisites.
  - #37 and #66 — account-wide repository health and audit work.
  - #53 — branch governance and effective ruleset/protection verification.
  - #64 — security settings and full alert inventory.

Keep each issue open until its separate acceptance criteria are evidenced. Do not close issue trackers merely because a remote audit or documentation update completed.

## CI and security

- PR #117 merged on 17 December and pins both CodeQL Action steps to upstream v4.39.7 at immutable commit `536ab0cf61cdc964bbc218ac93b5274e7c297b2c`, addressing GHSA-r4rr-x8p7-qv2x.
- PR #119's exact final head passed 14/14 check-run records.
- The merged main commit returned 12 check-run records at the latest check: 11 successful and CodeQL analysis still in progress. Check the current exact SHA again before declaring the whole post-merge suite complete.
- The CI workflows cover CodeQL, CodePilot tests, repository consistency, nested-tree reporting, form-demo safety, PowerShell syntax, and ignore-rule validation.
- Rulesets endpoint: zero active rulesets. Branch summaries mark main/developer protected, but detailed classic-protection reads are inaccessible (HTTP 403). Effective required checks, review policy, conversation resolution, bypass, force-push, and deletion enforcement remain unverified.
- Complete Dependabot alerts, code-scanning alerts, secret-scanning alerts, dependency-graph, and push-protection settings could not be independently inventoried. No zero-alert or complete security-clearance claim is made.

The importable `docs/github-main-branch-ruleset.json` is a proposed template, not an active rule. Apply and verify the main ruleset and separate developer policy in GitHub Settings → Rules / Rulesets. Keep issue #53 open until effective settings are tested.

## Learning-tree and local-worktree integrity

The latest documented path-level learning-tree comparison remains the 10 December baseline (893 paths, including 32 content-different, 6 canonical-only, and 361 nested-only). No fresh path-level comparison was performed during this audit. Do not overwrite or delete either canonical/legacy learning tree based on the older comparison.

Neither local Windows worktree was inspected. Local-only commits, staged/unstaged/untracked/ignored files, nested repositories, independent external backups, SHA-256 verification, and restore tests remain unverified. Do not upload backup archives to this public repository.

## Owner-side completion gates

1. On both Windows PCs, inspect repository root, remotes, active branch, local commits, staged/unstaged/untracked/ignored content, and nested repositories.
2. Create private independent Git/ref and full-working-tree backups on each PC, copy each to independent storage, verify SHA-256, and restore-test into a separate location.
3. After the backup gate, review and fast-forward lowercase `developer` to current main only if the exact local state is safe; confirm the final remote comparison.
4. Apply and verify the main ruleset and separate developer protection policy in GitHub Settings.
5. Review Security and analysis settings and complete alert inventories; remediate findings and rotate exposed credentials as needed.
6. After backups and content-level review, reconsider the superseded Dependabot and form-safety branch refs. Delete only if every unique commit has been safely retained elsewhere.

This audit is remote-only. It does not certify local recovery, effective protection enforcement, or zero security alerts.
