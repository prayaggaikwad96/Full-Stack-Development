# Post-merge repository verification — 18 December 2026

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Verification baseline:** after PR #119 merged and PR #121 closed as a duplicate  
**Main SHA:** `f01b5cc25939648e0225d9c26248f97a83371808`  
**Scope:** Remote GitHub refs, branch comparisons, open PRs/issues, CI evidence, and repository governance. No local worktree or external backup is certified.

## Summary

- PR #119 merged by squash at `f01b5cc25939648e0225d9c26248f97a83371808`; the merge contained documentation changes only.
- `main` is 1 documentation-only commit ahead of lowercase `developer` at `3ddc16c05addc646af74473cd5e8865dec7322aa`.
- PR #120 is an open draft documentation PR to `main`; PR #122 is a separate draft documentation PR to protected `developer`. Both carry the refreshed branch-health snapshot.
- PR #121 was closed without merging as a duplicate. Its source branch remains for content comparison; the closed PR record is retained as historical context.
- The branch inventory now contains 11 refs: two primary branches, six historical/feature secondary branches, the PR #120 branch, the closed duplicate PR #121 branch, and the new PR #122 documentation branch.
- Five push workflows on PR #119's main merge commit completed successfully. The latest queried PR #120 head `b0c4f0c8d3ee658fba51001bde769631eaf87fdb` had 12/13 check runs successful, with CodeQL in progress and no failures; later documentation commits require fresh exact-head checks.
- Issues #28, #37, #53, #64, and #66 remain open.

## Primary refs

| Ref | SHA | Protection summary | Relationship |
|---|---|---|---|
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | `protected=true` | Default |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | `protected=true` | 1 commit behind main |
| `docs/branch-health-developer-2026-12-18` | `c636f67d900929e3a73729c9496cdd75dd4ef299` | `protected=false` | PR #122; documentation-only proposal to developer |

The one-commit difference is the documentation-only PR #119 merge. PR #120 proposes another documentation-only commit to `main`. Do not synchronize, fast-forward, reset, rebase, or force-push `developer` until issue #28's two-PC independent backup, SHA-256 verification, and successful restore-test requirements are evidenced.

## Branch inventory

Ahead/behind compares each secondary branch with `main` at this report's snapshot.

| Branch | Current head SHA | Ahead | Behind | Decision |
|---|---|---:|---:|---|
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | 0 | 0 | Keep; default |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | 0 | 1 | Keep; protected primary |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | `1c70b7ebae60195a42aca2bead0a941782c41cb4` | 42 | 465 | Preserve unique CodePilot/recovery commits |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | `a8d9885e5635fc9752cbe758ebdf5af040f1168b` | 7 | 10 | Superseded purpose; preserve unique commits pending backup/content review |
| `docs/branch-health-refresh-2026-12-18` | `9f4721e70982f13f36eb9bc2b25ebdbd58300819` | 20 | 0 | Open draft PR #120; retain through review |
| `docs/live-github-audit-2026-12-07` | `cd5050c62e64cee040706e1b5602602ca1e17599` | 8 | 39 | Preserve historical audit |
| `docs/live-github-audit-2026-12-12` | `4f3cf8acbefba0b62bfa910f11747532ab365d2d` | 8 | 13 | Preserve dated audit |
| `docs/post-merge-audit-2026-12-18` | `9e2511d132f309abe99af4fcf55e7558904d2848` | 8 | 0 | Closed duplicate PR #121 branch; retain pending content comparison |
| `docs/repository-status-2026-12-10` | `6092cb7317d77c9ef43be0ad86f57449c2b573b9` | 12 | 27 | Preserve governance history |
| `fix/form-demo-safety-script-path-2026-12-12` | `441425cacb5e9ea0270bd2edd020da1baa598607` | 9 | 14 | Superseded purpose; preserve unique commits pending backup/content review |

All eight pre-existing secondary branches now contain the refreshed branch-health snapshot. PR #120 proposes the update to `main`; PR #122 proposes it to protected `developer`. Every history-bearing branch still has commits not reachable from `main`.

The archive, dated audit, and governance refs preserve unique history. The Dependabot and form-safety refs are superseded in purpose but still contain unique branch-only commits. Do not delete them until independent backups for both PCs are verified and their unique commits have received content-level review.

PR #121's source branch has five documentation-only commits and is not identical to `main`. Its README/protection/audit material is duplicated in purpose by PR #120. After PR #120 merges, compare the closed PR's exact diff with the merged documentation; only then consider deleting the branch manually if every useful change is preserved and no external automation uses it. The PR record itself remains closed history.

The repository's branch-cleanup workflow is report-only. The connected GitHub integration does not expose branch deletion; no unique-history branch was deleted in this audit.

## Pull requests, checks, and issues

- PR #119 merged successfully; its exact head passed 14/14 check-run records before merge.
- PR #120 and PR #122 are the two open draft documentation PRs; #120 targets `main`, and #122 targets protected `developer`.
- PR #121 is closed as a duplicate; no source code or learning content was discarded.
- The five push workflows on PR #119's main merge SHA all completed successfully, including CodeQL, CodePilot tests, repository consistency, local-only form-demo safety, and root gitignore validation.
- At the last check capture for PR #120 head `b0c4f0c8d3ee658fba51001bde769631eaf87fdb`, 12/13 returned check runs had succeeded; CodeQL was in progress and no failures were reported. The final docs commit will trigger another check cycle.
- Open issues: #28 (two-PC backup/restore), #37 (account-wide health), #53 (branch governance), #64 (security alerts), and #66 (account-wide audit). Keep them open until their separate acceptance evidence exists.

## Protection and security

- Branch summaries report `protected=true` for `main` and `developer`.
- The repository rulesets endpoint returned zero active rulesets.
- Detailed classic branch-protection reads returned HTTP 403 to the connected integration. Effective review requirements, required contexts, bypass rules, force-push restrictions, deletion restrictions, and administrator enforcement remain unverified.
- The full Dependabot, code-scanning, secret-scanning, dependency-graph, and push-protection inventories/settings were not available through this integration. No zero-alert or complete-security-clearance claim is made.
- The CodeQL Action is pinned to immutable upstream v4.39.7. Green CI proves the tested commit passed the observed workflows, not the absence of every possible security alert.

## Local recovery and remaining owner actions

Neither Windows PC's worktree was inspected. Staged, unstaged, untracked, ignored, nested-repository, and local-only commit states remain unknown. Independent external backups, SHA-256 verification, and restore tests have not been evidenced. Keep issue #28 open; do not upload private backup archives to this public repository.

Remaining actions:
1. Verify effective `main` and `developer` rules in GitHub Settings → Rules / Rulesets.
2. Review the Security tab and Security and analysis settings for dependency, code, and secret alerts.
3. Complete independent backups and restore tests on both Windows PCs before synchronizing `developer` or deleting branches with unique commits.
4. After PR #120 merges, compare PR #121's closed branch diff with the merged docs; remove that branch manually only if every useful change is preserved and no external automation depends on it.
5. Retain the archive and dated history branches; revisit the superseded Dependabot/form-safety refs only after the backup and content-review gates.

This is a remote-only audit. It does not certify local worktrees, external backups, effective protection enforcement, or a zero-alert security posture.
