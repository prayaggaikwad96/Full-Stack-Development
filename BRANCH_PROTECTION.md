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
| Archive branch | 36 commits ahead / 534 behind `main`; 36 unique commits; currently reports `protected=false` |
| `main` and `developer` flags | Both report `protected=true` |
| Repository rulesets | None returned by the rulesets endpoint |
| Detailed classic protection | HTTP 403 from the connected integration; exact settings unverified |
| PR inventory | 114 total: 2 open, 112 closed (79 merged; 33 closed unmerged) |
| Current `main` CI | 24 check-run records on the exact shared primary SHA; all completed successfully |
| PR #124 | Open and ready for independent review; 2 commits ahead / 0 behind `main` after normal merge commit `93c1908d1a92413b26f2207dec54fb65d1989a35` |
| PR #124 checks | All six workflow groups, including CodeQL, completed successfully on the exact current head |
| PR #125 prior documented head | At `4e34afe4a22b2ee475d2e2666a379dbb10e93f0a`, 4 of 6 workflow groups passed; CodePilot tests and CodeQL were still running. The factual-status correction below creates a new head requiring fresh checks |

The `protected=true` flag confirms GitHub reports a protection rule as enabled. It does **not** prove that required CI checks, reviews, conversation resolution, bypass restrictions, force-push blocking, or branch-deletion blocking are configured as intended. The detailed classic branch-protection endpoint returned HTTP 403 to this integration. Do not infer that required checks are either enabled or disabled. The rulesets endpoint returned no rulesets.

## Branch retention

The archive branch `archive/codepilot-feature-history-before-sync-2026-10-27` is not redundant. Its comparison with current `main` shows 36 commits ahead and 534 behind, including unique CodePilot application, test, licence, README, launcher, and workflow history. Preserve it as recovery/history material. It currently reports `protected=false`; review protection for this recovery ref directly in GitHub Settings.

The two other non-primary refs are active PR heads: #124 contains the DOM-XSS remediation and #125 contains this documentation refresh. Preserve them while their PRs remain open. No branch in the current five-ref inventory is proven redundant or approved for deletion.

The repository has 114 PR records: 79 merged, 33 closed without merging, and 2 still open (#124 and #125). The closed-unmerged records include intentionally superseded documentation and duplicate attempts. Closed PRs are historical records; do not reopen or change them merely to reduce counts.

## Recommended controls to verify directly in GitHub Settings

1. Require pull requests for `main`; choose achievable review requirements for a solo-maintainer workflow and seek independent review when available.
2. Require conversation resolution before merging.
3. Require stable, exact CI/security check contexts only after confirming they run on pull-request events. This integration cannot read the detailed protection settings, so the required-context configuration is **unverified**.
4. Block force pushes and branch deletion on `main` and `developer`; restrict bypass actors to the minimum necessary and review administrator bypass.
5. Keep workflow permissions least-privilege, use immutable full-SHA Action references, and review Dependabot updates before merging.
6. Enable and review the dependency graph, Dependabot alerts, secret scanning, push protection, and code scanning as applicable.
7. Review the Security tab for unresolved dependency, code-scanning, and secret-scanning alerts. The connected integration cannot retrieve complete alert inventories; their current counts are unknown.

## Open security remediation — PR #124

PR #124 changes selectable-grid status rendering from interpolated `innerHTML` to DOM text nodes and `textContent`. The patch is limited to one HTML lesson file and keeps markup-looking labels as text.

The branch was brought up to date with current `main` using a normal two-parent merge commit; no force-push or history rewrite was used. The live compare now reports 2 commits ahead / 0 behind. All six PR workflow groups, including CodeQL, completed successfully on the exact current head. PR #124 is open and ready for independent human review; do not merge before review. A mergeable flag alone is not approval.

## Synchronization and local recovery

The remote `main` and lowercase `developer` refs are identical at the SHA above. This is remote-only evidence. It does not verify local Windows worktrees, untracked/ignored files, nested repositories, local-only commits, or independent backups. Keep [issue #28](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28) open until both PCs have separate, hash-verified backups and a successful restore test.

## Verification boundary

This document records remote GitHub state retrieved on 23 December 2026. It does not change repository settings, enable security features, inspect local PCs, or certify zero security alerts. Recheck GitHub Settings and the Security tab after configuration changes.