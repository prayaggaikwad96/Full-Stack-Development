# Live GitHub repository audit — 18 December 2026 (post-PR #119, PR #120 review)

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Default branch:** `main`  
**Verification date:** 18 December 2026  
**Scope:** Current remote repository metadata, branch heads, pull requests, issues, selected commit checks, rulesets, and repository documentation. Not an account-wide or local-workstation audit.

## Executive status

- PR #119 merged on 18 December 2026 at `f01b5cc25939648e0225d9c26248f97a83371808`. Its parent is `3ddc16c05addc646af74473cd5e8865dec7322aa`; the merge changed documentation only.
- `main` is 1 commit ahead of lowercase `developer`; `developer` is 0 ahead. Do not fast-forward `developer` until issue #28's independent backup, SHA-256, and restore-test gates are satisfied.
- Uppercase `Developer` is absent.
- Live branch inventory: **11 refs** after creation of the documentation-only developer proposal branch. The temporary PR #120 branch is retained for review; the former PR #121 branch remains after PR #121 closed unmerged and carries unique post-merge documentation history. No secondary branch is proven safe to delete by ancestry.
- PR #119 merged; PR #120 and PR #122 are the **two open PRs**, both draft documentation proposals. PR #121 is closed without merging; its head branch is retained pending documentation consolidation.
- Five issues remain open: #28, #37, #53, #64, and #66.
- The exact PR #119 head passed 14/14 checks before merge. The resulting main commit `f01b5cc25939648e0225d9c26248f97a83371808` passed all 12 returned check-run records.
- The refreshed PR #120 head `9f4721e70982f13f36eb9bc2b25ebdbd58300819` had 4 of 13 check runs completed successfully and 9 in progress at capture. PR #122 head `c636f67d900929e3a73729c9496cdd75dd4ef299` had 12 of 13 completed successfully and CodeQL in progress. Keep both drafts until exact-head checks finish.
- Rulesets endpoint: zero active rulesets. Detailed classic protection reads return HTTP 403; effective enforcement remains unverified.

## Primary refs and synchronization

| Ref | SHA | Protected summary | Relationship |
|---|---|---|---|
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | true | Default/published source |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | true | One commit behind main |

The only difference is the documentation-only PR #119 merge. Remote equality or divergence does not prove either Windows worktree is safe. Keep issue #28 open and do not reset, force-push, or fast-forward until both PCs have separate verified backups and restore tests.

## Branch inventory and retention

Ahead/behind values compare each branch with current `main`.

| Branch | Ahead | Behind | Decision |
|---|---:|---:|---|
| `main` | 0 | 0 | Retain |
| `developer` | 0 | 1 | Retain; sync gated by issue #28 |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 42 | 465 | Preserve unique history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | 7 | 10 | Preserve unique commits; pending review |
| `docs/branch-health-refresh-2026-12-18` | 20 | 0 | PR #120 review branch |
| `docs/branch-health-developer-2026-12-18` | 1 | 1 | PR #122 documentation proposal to protected developer |
| `docs/live-github-audit-2026-12-07` | 8 | 39 | Preserve historical audit |
| `docs/live-github-audit-2026-12-12` | 8 | 13 | Preserve historical audit |
| `docs/post-merge-audit-2026-12-18` | 8 | 0 | Preserve; unique post-merge documentation history, PR #121 closed unmerged |
| `docs/repository-status-2026-12-10` | 12 | 27 | Preserve unique governance history |
| `fix/form-demo-safety-script-path-2026-12-12` | 9 | 14 | Superseded purpose; preserve unique commits pending review |

All eight pre-existing secondary branches now contain the refreshed `docs/GITHUB_BRANCH_HEALTH_2026-12-18.md`. The same snapshot is proposed for `main` through PR #120 and for protected `developer` through PR #122.

### Cleanup decision

- `docs/post-merge-audit-2026-12-18` now has five commits ahead of `main`; it is not identical to `main` and is not proven disposable. PR #121 closed without merging, but its branch contains distinct documentation history and remains preserved.
- `docs/branch-health-refresh-2026-12-18` is the active head of PR #120 and must remain while that review is open.
- All other secondary branches also contain commits not reachable from `main`. The Dependabot and form-safety work is superseded in current behavior, but deleting their unique commits requires content review and independent backup verification.
- **No secondary branch is proven safe to delete.** The connector has no branch-deletion action; no branch was deleted in this audit. Preserve the CodePilot archive and dated audit history.
- PR #119's head branch was automatically deleted after merge because `delete_branch_on_merge=true`.

## Pull requests and issues

- Open pull requests: **2** — draft PR [#120](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/120) to `main` and draft PR [#122](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/122) to `developer`.
- PR #121 is closed unmerged; its source branch is retained because it contains unique documentation history.
- PR #119 merged successfully; its exact head passed 14/14 check-run records.
- Five issues remain open:
  - #28 — two-PC backup, hash verification, restore tests, and branch-retention prerequisites.
  - #37 and #66 — account-wide repository health and audit work.
  - #53 — branch governance and effective ruleset/protection verification.
  - #64 — security settings and full alert inventory.

Keep these issues open until each has separate acceptance evidence.

## CI and security

- PR #117 merged on 17 December and pins both CodeQL Action steps to upstream v4.39.7 at immutable commit `536ab0cf61cdc964bbc218ac93b5274e7c297b2c`.
- PR #119's exact final head passed 14/14 check-run records.
- Main commit `f01b5cc25939648e0225d9c26248f97a83371808` passed all 12 returned check runs.
- At the last exact-head check of PR #120's baseline `b0c4f0c8d3ee658fba51001bde769631eaf87fdb`, 12 of 13 check runs had succeeded, CodeQL analysis was still in progress, and no failures were returned. The subsequent documentation correction triggers a fresh exact-head run.
- Rulesets endpoint: zero active rulesets. Branch summaries mark main/developer protected, but effective required checks, review policy, conversation resolution, bypass, force-push, and deletion enforcement remain unverified because detailed reads are inaccessible (HTTP 403).
- Complete Dependabot, code-scanning, secret-scanning, dependency-graph, and push-protection inventories/settings were unavailable. Do not claim zero alerts or complete security clearance.

The importable `docs/github-main-branch-ruleset.json` is a template, not an active rule. Apply and verify the main ruleset and separate developer policy in GitHub Settings → Rules / Rulesets. Keep issue #53 open until verified.

## Learning-tree and local-worktree integrity

The latest documented path-level learning-tree comparison remains the 10 December baseline (893 paths, including 32 content-different, 6 canonical-only, and 361 nested-only). No fresh path-level comparison was performed during this audit. Do not overwrite or delete either canonical/legacy learning tree based on the older comparison.

Neither Windows worktree was inspected. Local-only commits, staged/unstaged/untracked/ignored files, nested repositories, independent external backups, SHA-256 verification, and restore tests remain unverified. Do not upload backup archives to this public repository.

## Owner-side completion gates

1. On both PCs, inspect repository root, remotes, active branch, local commits, staged/unstaged/untracked/ignored content, and nested repositories.
2. Create private independent Git/ref and full-working-tree backups on each PC, copy each to independent storage, verify SHA-256, and restore-test into a separate location.
3. After the backup gate, review and fast-forward lowercase `developer` to current main only if the exact local state is safe; confirm the final remote comparison.
4. Apply and verify the main ruleset and separate developer protection policy in GitHub Settings.
5. Review Security and analysis settings and complete alert inventories; remediate findings and rotate exposed credentials as needed.
6. After backups and content-level review, reconsider the superseded Dependabot and form-safety refs. Delete only if every unique commit has been safely retained elsewhere.

This audit is remote-only. It does not certify local recovery, effective protection enforcement, or zero security alerts.
