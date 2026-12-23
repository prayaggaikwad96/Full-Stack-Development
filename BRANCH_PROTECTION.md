# Branch Protection and Security Baseline — live recheck 23 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified remote state

| Item | Current observation |
| --- | --- |
| Default branch | `main` |
| `main` SHA | `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` |
| `developer` SHA | `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` |
| Primary branch synchronization | 0 ahead / 0 behind |
| Live branch refs | `main`, `developer`, `archive/codepilot-feature-history-before-sync-2026-10-27`, `chore/live-github-health-2026-12-23`, `fix/codeql-dom-xss-selection-status` |
| `main` branch flag | `protected=true` |
| `developer` branch flag | `protected=true` |
| Archive branch | Restored at `6c68a09756d30a004f2519dab06c9da7494005c8`; 36 commits ahead / 534 behind `main`; `protected=false` |
| Required status checks | Enforcement `off`; no required contexts returned for the two primary branches |
| Repository rulesets | None returned |
| Open PRs | [#124 — DOM XSS fix](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/124) and [#125 — live health/governance refresh](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/125); both draft |
| PR #125 exact-head checks | Repository consistency audit, CodePilot tests, CodeQL, local-only form safety, root gitignore validation, and nested-tree audit all passed after restoring the archive ref |

The `protected=true` flag confirms GitHub reports a protection rule as enabled. It does **not** establish that required checks, required reviews, conversation resolution, administrator bypass, force-push restrictions, or deletion restrictions are configured as intended. Detailed branch-protection reads returned HTTP 403 to this integration.

## Archive preservation

The archive ref was absent from the live branch inventory but was explicitly documented as containing unique CodePilot application, test, licence, README, launcher, and workflow history. The documented tip was independently retrieved and compared with current `main`: it contains 36 commits not reachable from `main`. The branch has now been restored at that exact SHA. Do not merge it into `main` or delete it as cleanup; it is a historical recovery ref. Configure protection against force-push and deletion in GitHub Settings if appropriate.

## Recommended repository controls

1. Require pull requests for `main`; choose achievable review requirements for a solo-maintainer workflow and seek independent review when available.
2. Require conversation resolution before merging.
3. Require only exact, stable CI/security check names after confirming those checks run on pull requests. The current API snapshot reports no required contexts; do not guess check names.
4. Block force pushes and branch deletion on `main` and `developer`; keep bypass actors to the minimum necessary.
5. Keep workflow permissions least-privilege, use immutable full-SHA Action references, and review Dependabot updates before merging.
6. Enable and review dependency graph, Dependabot alerts/security updates, code scanning, secret scanning, and push protection as applicable.
7. Review the Security tab for outstanding dependency, code-scanning, and secret-scanning alerts. The connected integration could not retrieve their complete inventories; their counts are unknown.

## Open security remediation

PR #124 changes the selectable-grid lesson's selection-status rendering from interpolated `innerHTML` to DOM text nodes and `textContent`. The fix is security-relevant, but the branch is 1 commit ahead and 4 behind current `main`. It has been returned to draft because exact-head workflow results were not successful. Reconcile it with current `main`, then require fresh tests and CodeQL on the updated head before merge.

## Recovery and verification boundary

The remote `main` and `developer` refs are identical at the SHA above. This does not verify local Windows worktrees, untracked/ignored files, nested repositories, local-only commits, or independent backups. Keep [issue #28](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28) open until both PCs have separate, hash-verified backups and a successful restore test.

This document describes remote state retrieved on 23 December 2026. It does not itself modify GitHub settings, enable security features, inspect local PCs, or certify zero security alerts. Recheck GitHub Settings and the Security tab after configuration changes.
