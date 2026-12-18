# Live GitHub repository audit — 18 December 2026 (post-PR #119, PR #120 review)

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Default branch:** `main`  
**Verification date:** 18 December 2026  
**Scope:** Current remote repository metadata, branch heads, pull requests, issues, selected commit checks, rulesets, and repository documentation. Not an account-wide or local-workstation audit.

## Executive status

- PR #119 merged on 18 December 2026 at `f01b5cc25939648e0225d9c26248f97a83371808`. Its parent is `3ddc16c05addc646af74473cd5e8865dec7322aa`; the merge changed documentation only.
- `main` is 1 commit ahead of lowercase `developer`; `developer` is 0 ahead. Do not fast-forward `developer` until issue #28's independent backup, SHA-256, and restore-test gates are satisfied.
- Uppercase `Developer` is absent.
- Live branch inventory: **10 refs**, including the temporary PR #120 branch and one redundant branch identical to `main`.
- PR #119 merged; PR #120 is the **only open PR** and remains draft.
- Five issues remain open: #28, #37, #53, #64, and #66.
- The exact PR #119 head passed 14/14 checks before merge. The resulting main commit `f01b5cc25939648e0225d9c26248f97a83371808` passed all 12 returned check-run records.
- The latest observed PR #120 head `7aaf85ef63fbc06780f0d4184e27ba965d33c664` had 2 of 12 returned check runs successful, 10 queued/in progress, and no failures. The later README/audit/guide commits in this PR trigger a fresh exact-head run.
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
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 39 | 465 | Preserve unique history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | 4 | 10 | Preserve unique commits; pending review |
| `docs/branch-health-refresh-2026-12-18` | 6 | 0 | PR #120 review branch |
| `docs/live-github-audit-2026-12-07` | 5 | 39 | Preserve historical audit |
| `docs/live-github-audit-2026-12-12` | 5 | 13 | Preserve historical audit |
| `docs/post-merge-audit-2026-12-18` | 0 | 0 | Identical to main; safe-by-ancestry deletion candidate |
| `docs/repository-status-2026-12-10` | 9 | 27 | Preserve unique governance history |
| `fix/form-demo-safety-script-path-2026-12-12` | 6 | 14 | Superseded purpose; preserve unique commits pending review |

Six retained secondary branches contain `docs/GITHUB_BRANCH_HEALTH_2026-12-18.md`. The same snapshot is included in the PR #120 branch for `main`. `developer` remains unchanged until the local recovery gate is satisfied.

### Cleanup decision

- `docs/post-merge-audit-2026-12-18` points to the exact same commit as `main`, has zero unique commits, and is not the head of an open PR. It can be deleted without losing Git commits after confirming no external automation relies on it. The connected GitHub integration exposes no branch-deletion action, so it was not removed.
- All other secondary branches contain commits not reachable from `main`. The Dependabot and form-safety work is superseded in current behavior, but deleting their unique commits requires content review and independent backup verification.
- Preserve the CodePilot archive and dated audit history.
- PR #119's head branch was automatically deleted after merge because `delete_branch_on_merge=true`.

## Pull requests and issues

- Open pull requests: **1** — draft PR [#120](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/120).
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
- PR #120's last queried head had 2/12 checks complete successfully, 10 queued/in progress, and no failures. Fresh checks are required after the remaining documentation updates.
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
