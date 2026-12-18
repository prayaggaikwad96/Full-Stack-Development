# GitHub branch health snapshot — 18 December 2026

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Default branch:** `main`  
**Verification point:** After PR #119 merged on 18 December 2026  
**Scope:** This repository only. Remote GitHub evidence only; no local worktree or external backup is certified.

> Branch heads and ahead/behind counts below were captured before this snapshot's next documentation-only refresh commit. The documentation commits do not modify application code, learning materials, dependencies, or workflow files. Branch history is not rewritten.

## Primary branch state

| Ref | Baseline head SHA | Protected summary | Relationship |
|---|---|---|---|
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | true | Default branch |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | true | 1 commit behind main |

PR #119 merged into `main` at `f01b5cc25939648e0225d9c26248f97a83371808`. Its parent is the former shared primary commit `3ddc16c05addc646af74473cd5e8865dec7322aa`. The remote comparison now reports `main` 1 commit ahead of `developer` and `developer` 0 ahead. The merge changed documentation only. Do not fast-forward `developer` until issue #28's independent backup, hash, and restore-test gates are evidenced.

Uppercase `Developer` is absent. Keep the lowercase spelling.

## Complete live branch inventory

Ahead/behind values compare each branch with current `main`. A positive ahead count means the branch contains commits not reachable from `main`; these commits are not automatically merge candidates.

| Branch | Baseline head SHA | Ahead | Behind | Retention decision |
|---|---|---:|---:|---|
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | 0 | 0 | Retain; default |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | 0 | 1 | Retain; primary development branch, sync gated by issue #28 |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | `74f9c4ded8f2ce1453f4b7cee686c19358f8aa03` | 37 | 465 | Preserve unique CodePilot/recovery history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | `1040b0cbb2a04a7940e6fc13b534ba66a5cd5058` | 2 | 10 | Superseded update; preserve pending backup/content review |
| `docs/live-github-audit-2026-12-07` | `9a94ceaaa5f54ff5d5fcceca5525983f477b0401` | 3 | 39 | Preserve historical audit commits |
| `docs/live-github-audit-2026-12-12` | `b3d5a996cb04a71c611081c48983e6162eea0e1a` | 3 | 13 | Preserve dated audit history |
| `docs/repository-status-2026-12-10` | `ed91dc6a32628b371a0e5a749d649758aac49596` | 7 | 27 | Preserve unique governance documentation |
| `fix/form-demo-safety-script-path-2026-12-12` | `a539d84c76b5d6511d4136d75172392bdede4ba1` | 4 | 14 | Superseded implementation; preserve pending backup/content review |

There are eight live refs. The former `docs/live-github-audit-2026-12-18` branch was automatically deleted after PR #119 merged because `delete_branch_on_merge=true`.

Every non-primary branch still contains commits not reachable from `main`. No secondary branch is proven safe to delete by ancestry. The Dependabot and form-safety changes are superseded in current behavior, but their unique branch-only commits still require content-level retention review and verified independent backups before deletion. Preserve the CodePilot archive and dated audit refs.

## Pull requests, issues, and CI

- No open pull requests were returned after PR #119 merged.
- PR #119 merged on 18 December 2026 at `f01b5cc25939648e0225d9c26248f97a83371808`. Its exact final head passed 14/14 check runs before merge.
- On the new main commit `f01b5cc25939648e0225d9c26248f97a83371808`, GitHub returned 12 check-run records at this verification point: 11 completed successfully and CodeQL analysis was still in progress. Recheck the exact current SHA before treating the full matrix as complete.
- Five issues remain open: #28 (two-PC backups), #37 (account-wide health), #53 (branch governance), #64 (security remediation), and #66 (account-wide audit).

## Repository settings and governance

Verified repository settings:
- Default branch: `main`.
- Delete eligible PR head branches on merge: enabled.
- Auto-merge: enabled.
- Merge, squash, and rebase methods: enabled.
- Repository archived: no.

Governance evidence:
- Repository rulesets endpoint: zero active rulesets.
- Branch-list summaries report `protected=true` for `main` and `developer`.
- Detailed classic branch-protection reads return HTTP 403 to the connected integration. Effective PR requirements, approvals, required checks, bypass policy, force-push restrictions, and deletion restrictions are not independently verified. A `protected=true` summary is not proof of the intended effective policy.
- The proposed `main` ruleset and separate `developer` policy are documented in `docs/BRANCH_PROTECTION_SETUP.md` and `docs/github-main-branch-ruleset.json`. A template is not an active ruleset.

## Security and local recovery

- PR #117 merged the CodeQL Action v4.39.7 update using immutable upstream commit `536ab0cf61cdc964bbc218ac93b5274e7c297b2c`.
- CI success is evidence for the exact tested commit, not a zero-alert security certification.
- Complete Dependabot, code-scanning, secret-scanning, dependency-graph, and push-protection inventories/settings were not available through this integration. Do not claim that all alerts are absent.
- Neither Windows PC's current worktree was inspected. Local-only commits, staged/unstaged/untracked/ignored files, nested repositories, independent external backups, SHA-256 verification, and restore tests remain unverified.
- Keep issue #28 open until both PCs have independent private backups stored separately, matching SHA-256 evidence, and successful restore tests from those independent copies. Do not upload backup archives to this public repository.

## Safe maintenance rules

1. Keep `main` and lowercase `developer` as the only primary long-lived refs.
2. Promote production changes through pull requests and verify checks on the exact current head.
3. Do not force-push, reset, rewrite history, or delete unique-history refs as a shortcut.
4. Re-review the two superseded branch candidates only after issue #28's backup and restore gate is met.
5. Keep branch cleanup report-only; inventory reachability but do not automate deletion.
6. Re-run the live branch, PR, issue, check-run, ruleset, and protection audit before later cleanup decisions.

## Distribution status

This corrected snapshot is present on the six preserved secondary branch heads. The corresponding update for protected `main` is being proposed through a documentation-only pull request. `developer` remains unchanged and one commit behind until the independent local recovery gate is satisfied; it will receive the same documentation when the approved primary-branch synchronization is safe. No direct push or protection bypass is used.
