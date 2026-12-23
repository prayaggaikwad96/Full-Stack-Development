# Branch Protection and Security Baseline — live recheck 23 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified remote state

| Item | Current observation |
| --- | --- |
| Default branch | `main` |
| `main` SHA | `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` |
| `developer` SHA | `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` |
| Remote synchronization | 0 ahead / 0 behind |
| Branches returned | `main`, `developer`, `fix/codeql-dom-xss-selection-status` |
| `main` branch flag | `protected=true`; protection enabled |
| `developer` branch flag | `protected=true`; protection enabled |
| Required status checks | Enforcement `off`; no required contexts returned for either primary branch |
| Repository rulesets | None returned |
| Open PR | [#124 — DOM XSS fix](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/124) |
| Recent CI | Latest 10 returned workflow runs completed successfully on the synchronized primary SHA |

The `protected=true` flag confirms GitHub reports a protection rule as enabled. It does **not** prove that required CI checks, reviews, conversation resolution, bypass restrictions, force-push blocking, or branch-deletion blocking are configured as intended. A branch-protection read for the detailed configuration was denied to this integration (HTTP 403).

## Recommended controls to verify in GitHub Settings

1. Require pull requests for `main`; configure review expectations that are achievable for a solo maintainer and request independent review when available.
2. Require conversation resolution before merging.
3. Require stable, exact CI/security check contexts only after confirming they run on pull-request events. At this snapshot no required contexts are configured; do not guess check names.
4. Block force pushes and branch deletion on `main`; restrict bypass actors to the minimum necessary and review administrator bypass.
5. Keep workflow permissions least-privilege and continue pinning third-party Actions to full commit SHAs. Existing workflows use explicit permissions and immutable Action references.
6. Enable and review the dependency graph, Dependabot alerts, secret scanning, push protection, and code scanning as applicable to this public repository.
7. Review the Security tab for unresolved Dependabot, code-scanning, and secret-scanning alerts. The connected integration could not retrieve those alert inventories, so their current counts are unknown.

## Open security remediation

PR #124 changes the selectable-grid lesson's selection-status rendering from interpolated `innerHTML` to DOM text nodes and `textContent`. The vulnerable code is still present on current `main`. The existing PR is one commit ahead and four commits behind `main`; reconcile it against the current base and require fresh exact-head checks before merge. Do not merge based on checks from an older commit.

## Synchronization and recovery

The remote `main` and lowercase `developer` refs are identical at the SHA above. This is remote-only evidence. It does not verify local Windows worktrees, untracked/ignored files, nested repositories, local-only commits, or independent backups. Keep [issue #28](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28) open until both PCs have independent backups, SHA-256 verification, and a restore test from separate storage.

## Verification boundary

This document records the remote state retrieved on 23 December 2026. It does not itself modify repository settings, enable security features, inspect local PCs, or certify that the repository has zero security alerts. Recheck the live GitHub Settings and Security pages after every configuration change.