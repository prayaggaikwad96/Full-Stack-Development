# Branch Protection and Security Baseline — live recheck 24 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified remote state

| Item | Current observation |
| --- | --- |
| Default branch | `main` |
| `main` SHA | `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` |
| `developer` SHA | `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` |
| Primary branch synchronization | 0 ahead / 0 behind |
| Live branch refs | 7 refs: `main`, `developer`, `archive/codepilot-feature-history-before-sync-2026-10-27`, `chore/live-github-health-2026-12-23`, `fix/codeql-dom-xss-selection-status`, `fix/dom-xss-focused-2026-12-24`, `fix/rps-portable-paths-2026-12-24` |
| Archive branch | 36 commits ahead / 534 behind `main`; 36 unique commits; currently reports `protected=false` |
| `main` and `developer` flags | Both report `protected=true` |
| Repository rulesets | None returned by the rulesets endpoint |
| Detailed classic protection | HTTP 403 from the connected integration; exact settings unverified |
| PR inventory | 116 total: 3 open, 113 closed (79 merged; 34 closed unmerged) |
| Current `main` CI | 24 check-run records on the exact shared primary SHA; all completed successfully |
| PR #126 | Open draft; two files correct RPS relative asset paths and remove malformed external background URL; all 14 reported exact-head checks, including CodeQL, passed; marked ready for review |
| Branch auto-delete | Repository setting `delete_branch_on_merge=true`; GitHub deletes merged PR heads automatically |
| PR #124 | Closed unmerged as superseded by focused PR #127; old head branch retained temporarily |
| PR #127 | Open draft; one modified HTML lesson file; exact-head CI/CodeQL checks pending or queued |
| PR #125 | Open draft; documentation-only audit correction; previous head passed 14/14 checks, but this update creates a new head that requires fresh exact-head checks |

The `protected=true` flag confirms GitHub reports a protection rule as enabled. It does **not** prove that required CI checks, reviews, conversation resolution, bypass restrictions, force-push blocking, or branch-deletion blocking are configured as intended. The detailed classic branch-protection endpoint returned HTTP 403 to this integration. Do not infer that required checks are either enabled or disabled. The rulesets endpoint returned no rulesets.

## Branch retention

The archive branch `archive/codepilot-feature-history-before-sync-2026-10-27` is not redundant. Its comparison with current `main` shows 36 commits ahead and 534 behind, including unique CodePilot application, test, licence, README, launcher, and workflow history. Preserve it as recovery/history material. It currently reports `protected=false`; review protection for this recovery ref directly in GitHub Settings.

The non-primary refs are the CodePilot archive, PR #125's documentation head, the superseded PR #124 head, and active PR heads #126 and #127. Preserve the archive because it contains 36 unique commits. Keep active PR heads while their PRs are open. The closed #124 branch is a superseded historical head; it is not needed for future work, but it remains temporarily because the connected GitHub actions do not provide branch deletion. After #127 is accepted, the owner can review and manually delete only that old head ref. The repository's `delete_branch_on_merge=true` setting handles merged PR head cleanup automatically.

The repository has **116 PR records**: 79 merged, 34 closed without merging, and 3 open (#125, #126, and #127). PR #124 is closed as superseded by #127. The other closed-unmerged records remain historical discussion and are not reopened or deleted just to change the counts.

## Recommended controls to verify directly in GitHub Settings

1. Require pull requests for `main`; choose achievable review requirements for a solo-maintainer workflow and seek independent review when available.
2. Require conversation resolution before merging.
3. Require stable, exact CI/security check contexts only after confirming they run on pull-request events. This integration cannot read the detailed protection settings, so the required-context configuration is **unverified**.
4. Block force pushes and branch deletion on `main` and `developer`; restrict bypass actors to the minimum necessary and review administrator bypass.
5. Keep workflow permissions least-privilege, use immutable full-SHA Action references, and review Dependabot updates before merging.
6. Enable and review the dependency graph, Dependabot alerts, secret scanning, push protection, and code scanning as applicable.
7. Review the Security tab for unresolved dependency, code-scanning, and secret-scanning alerts. The connected integration cannot retrieve complete alert inventories; their current counts are unknown.

## Open remediation PRs — security and learning content

- **PR #127 — DOM-XSS remediation:** a new draft created directly from current `main`. Its diff contains exactly one modified HTML lesson file: the status is built from DOM text nodes and `textContent`, not interpolated `innerHTML`. Exact-head CI/CodeQL checks are still pending or queued. Do not merge until all required checks complete and the diff is reviewed.
- **PR #126 — RPS portability:** a separate two-file draft. The HTML now uses repository-relative sibling paths for CSS and JavaScript. The malformed external background URL was removed while preserving the existing gradient fallback. Standard checks passed at the current audit snapshot; CodeQL was still running.
- **PR #124:** closed as superseded after the old PR file listing continued to show the pre-sync 12-file scope despite a newer branch compare. Its old branch is retained temporarily; no force-push or deletion was performed.

The old RPS/Tip & Bill Splitter learning changes are already reachable from current `main`; they are not being merged again. The RPS asset defect found in that existing main-branch content is isolated in #126.

## Synchronization and local recovery

The remote `main` and lowercase `developer` refs are identical at the SHA above. This is remote-only evidence. It does not verify local Windows worktrees, untracked/ignored files, nested repositories, local-only commits, or independent backups. Keep [issue #28](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28) open until both PCs have separate, hash-verified backups and a successful restore test.

## Verification boundary

This document records remote GitHub state retrieved on 24 December 2026. It does not change repository settings, enable security features, inspect local PCs, or certify zero security alerts. Recheck GitHub Settings and the Security tab after configuration changes.