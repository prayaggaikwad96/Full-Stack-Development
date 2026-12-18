# GitHub branch health and documentation distribution — 18 December 2026 (live recheck)

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Default branch:** `main`  
**Audit date:** 18 December 2026  
**Scope:** Live remote refs, pull requests, selected CI results, branch metadata, and documented local-recovery requirements. This is not a local-workstation or account-wide certification.

## Current primary refs

- `main`: `f01b5cc25939648e0225d9c26248f97a83371808`
- `developer`: `f01b5cc25939648e0225d9c26248f97a83371808`
- Live GitHub comparison: **0 ahead / 0 behind**. The remote primary refs are identical.
- Both primary branch summaries report `protected=true`. Detailed classic-protection reads return HTTP 403 to the connected integration; the rulesets endpoint returns zero active rulesets. Effective enforcement is therefore unverified.
- Uppercase `Developer` is absent. Use lowercase `developer`.

Remote ref equality does not establish that either Windows worktree is clean, backed up, or restorable. Keep issue [#28](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28) open until both PCs have independent private backups, SHA-256 verification, and successful restore tests.

## Live branch inventory

Ahead/behind values compare each branch with current `main`. They describe Git ancestry only and are not deletion recommendations.

| Branch | Current head SHA | Ahead | Behind | Disposition |
|---|---|---:|---:|---|
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | 0 | 0 | Keep; default branch |
| `developer` | `f01b5cc25939648e0225d9c26248f97a83371808` | 0 | 0 | Keep; primary development branch |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | `1c70b7ebae60195a42aca2bead0a941782c41cb4` | 42 | 465 | Preserve unique CodePilot/recovery history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | `a8d9885e5635fc9752cbe758ebdf5af040f1168b` | 7 | 10 | Preserve unique commits pending backup/content review |
| `docs/branch-health-developer-2026-12-18` | `c636f67d900929e3a73729c9496cdd75dd4ef299` | 1 | 1 | Open draft PR #122; based on the previous developer head |
| `docs/branch-health-refresh-2026-12-18` | `fa71866a51463810deccc3f3b47fd990277d9b8a` | 29 | 0 | Open draft PR #120; documentation-only proposal to main |
| `docs/live-github-audit-2026-12-07` | `cd5050c62e64cee040706e1b5602602ca1e17599` | 8 | 39 | Preserve historical audit history |
| `docs/live-github-audit-2026-12-12` | `4f3cf8acbefba0b62bfa910f11747532ab365d2d` | 8 | 13 | Preserve dated audit history |
| `docs/post-merge-audit-2026-12-18` | `9e2511d132f309abe99af4fcf55e7558904d2848` | 8 | 0 | Preserve closed PR #121's unique documentation history |
| `docs/repository-status-2026-12-10` | `6092cb7317d77c9ef43be0ad86f57449c2b573b9` | 12 | 27 | Preserve governance history |
| `fix/form-demo-safety-script-path-2026-12-12` | `441425cacb5e9ea0270bd2edd020da1baa598607` | 9 | 14 | Preserve unique commits pending backup/content review |

**Total: 11 remote branch refs.** Every secondary ref has at least one commit not reachable from `main`. Some branches have superseded purposes, but no branch is proven disposable solely by ancestry. Do not delete or rewrite them until the unique commits have been reviewed and independently backed up.

## Pull requests and exact-head checks

- **PR #120** — open, draft, targets `main`; source head `fa71866a51463810deccc3f3b47fd990277d9b8a`; five documentation files changed (282 additions, 90 deletions). Current exact-head checks: **12/13 succeeded; CodeQL analysis is still in progress; no failed check was returned**. Keep the PR draft until CodeQL completes and its complete diff is reviewed.
- **PR #122** — open, draft, targets `developer`; source head `c636f67d900929e3a73729c9496cdd75dd4ef299`; one documentation file changed (88 additions). Current exact-head checks: **14/14 succeeded**. The source branch compares 1 ahead / 1 behind the current primary refs because it was created from the previous developer head. Refresh/review its base relationship before any merge decision.
- **PR #119** merged successfully. **PR #121** is closed without merging; its source branch remains because it has unique documentation commits.
- Current `main` commit checks: **24/24 succeeded**.
- Open repository issues: #28 (two-PC recovery), #37 (account-wide health), #53 (branch governance), #64 (security remediation), and #66 (account-wide audit). Keep each open until its separate acceptance criteria are evidenced.

Check results apply only to the exact commit SHA tested. A later commit requires fresh checks.

## Branch protection and security evidence

- Branch summaries report `protected=true` for `main` and `developer`.
- The repository rulesets endpoint returned **zero active rulesets**.
- Detailed classic-protection reads returned **HTTP 403** to the connected integration. Required status contexts, review requirements, conversation resolution, bypass permissions, force-push restrictions, and deletion restrictions remain unverified.
- Complete Dependabot, code-scanning, secret-scanning, dependency-graph, and push-protection inventories/settings were not available through this integration. An inaccessible alert endpoint is not evidence of zero alerts.
- The CodeQL Action update to immutable upstream v4.39.7 is present on `main`; green CI is evidence for tested commits, not a complete security-clearance claim.

## Local recovery and owner-side gates

Neither Windows PC's current worktree was inspected. Staged, unstaged, untracked, ignored, nested-repository, and local-only commit states remain unknown. Independent external backups, SHA-256 verification, and restore tests have not been evidenced.

1. On each PC, record the repository root, remotes, current branch/upstream, local-only commits, staged/unstaged/untracked/ignored files, and nested repositories.
2. Create a private Git bundle of all refs and a complete working-tree backup on each PC. Store each backup separately from its source PC.
3. Hash the backup files with SHA-256 and restore each backup into a separate test location. Keep the hashes and restore results private; do not upload backups to this public repository.
4. Only after both PCs pass these checks, decide whether any local working tree needs reconciliation. Never use reset, force-push, or history rewriting as a shortcut.
5. Apply and verify the intended `main` ruleset and separate `developer` protection policy in GitHub Settings.
6. Review repository Security and analysis settings and alert inventories. Keep historical branches until their contents and unique commits are independently reviewed and backed up.

This is a remote-only audit. It does not certify local worktrees, external backups, effective protection enforcement, or a zero-alert security posture.
