# GitHub repository audit — 4 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

This is a remote-only audit snapshot captured on 4 December 2026. It cannot verify local files, uncommitted changes, external backups, physical restore tests, browser behavior, or security settings not exposed to the connected integration.

## Executive status

- Default branch: `main`; visibility: public; repository is not archived.
- `main`: `ceafe8399d2d5d3ecd800be67d79284abb8a210c` at the time of the initial 4 December check.
- `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- The later live compare returned `main` 114 commits ahead of `Developer`, 0 behind. Re-fetch both refs before acting because commits can arrive at any time.
- `main` is unprotected. The repository rulesets endpoint returned an empty list.
- The classic branch-protection endpoint returned HTTP 403 through this integration. This is an access limitation, not proof that no classic protection exists.
- The `Developer` branch was reported protected, with required checks exposed; its full effective configuration could not be inspected.
- The branch search returned 36 refs in the captured listing: 2 primary refs, 20 other non-primary refs, and 14 `safety/*` refs. Preserve them until purpose, unique history, PR references, and independent backups are reviewed.

## Open pull requests reviewed

| PR | Status | Disposition |
| --- | --- | --- |
| [#35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) | Open, draft; `main` → `Developer` | Do not merge. Large learning-content change set; local recovery and semantic review gates remain open. |
| [#80](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/80) | Open, non-draft; `docs/refresh-live-repository-status-2026-12-04` → `main` | Contains README-only status refresh. Its branch is behind `main`; rebase/update and verify exact-head checks before review. |
| [#81](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/81) | Open, non-draft; `docs/refresh-live-github-audit-2026-12-04` → `main` | Documentation-only refresh, but branch comparison reports 7 commits ahead and 1 behind `main`. Exact-head check snapshot has 14 check runs, 13 completed successfully and 1 still in progress at capture. Reconcile against current refs and verify all checks before merge. |

PR #35 recorded reviews are owner-authored COMMENTED reviews, not an independent APPROVED review. PRs #80 and #81 had no submitted reviews or inline review threads at capture time.

## Synchronization: PR #35

The remote compare is graph-compatible: `Developer` is the merge base and `main` is ahead. This proves commit ancestry only. It does not prove that contents are semantically safe, that the nested learning trees are equivalent, or that either Windows worktree is recoverable.

Keep PR #35 in draft until every gate below has evidence:

1. Review all changed paths and content, including additions, removals, renames, assets, scripts, workflows, exercises, and projects.
2. Decide and document the canonical versus legacy nested learning-tree ownership policy. Review substantive differences and unique paths individually; do not copy one tree wholesale over the other.
3. Inspect both Windows PCs for branch, worktree, staged, unstaged, untracked, ignored, nested-repository/submodule, and local-only commit state.
4. Create encrypted backups from each PC, copy them to independent storage, verify hashes, and restore-test from those independent copies.
5. Activate and verify effective protection for `main`.
6. Obtain a genuine independent human review where available, resolve review threads, and rerun checks against the final exact PR head.
7. Re-fetch both branch refs and review the full diff immediately before any synchronization.

Do not force-push, reset, rewrite history, fast-forward `Developer`, or delete primary/recovery refs until all gates have evidence. A mergeable flag and green CI do not constitute content approval.

## Branch protection

The repository rulesets endpoint returned an empty list. The `main` branch API reports unprotected in the captured audit. The classic protection read was denied to this integration (HTTP 403), so inspect that setting directly in GitHub.

A prepared template exists at [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json). It is not active merely because it is committed. Review current required check names and enforcement preview, then import through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Confirm the target is exactly `refs/heads/main`, enforcement is Active, bypass actors are intentional, and deletion/force-push restrictions and pull-request/check requirements match the intended policy. Re-query effective settings after setup. Preserve and separately inspect `Developer` protection.

## CI and security evidence

For PR #81 head `d45301b98ce122d7b13fbc6fb3757b030d67a0cd`, the check-runs endpoint returned 14 records at capture: 13 completed successfully and one Python 3.15 / Node.js 22 job was still in progress. Re-fetch the check-run inventory before relying on it. The legacy commit-status endpoint returned no statuses; this does not mean the check-runs are absent or that all checks passed.

The repository has CodeQL and project-specific workflows and Dependabot configuration. Their existence does not prove that all code-scanning, dependency, secret-scanning, or push-protection alerts are clear or enabled. This integration did not expose complete alert inventories. No zero-alert claim is made.

## Branch retention and backups

Do not delete non-primary branches as cosmetic cleanup. First determine whether each branch contains unique commits, is referenced by an open PR or workflow, and has an independently verified backup. Remote safety refs preserve Git history only; they do not include uncommitted, untracked, ignored, or local-only data on either PC.

Use [the Windows local recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) and [the backup helper](scripts/New-WindowsRepositoryBackup.ps1) separately on both PCs. Keep generated backups private and encrypted because ignored files may contain secrets or personal data.

## Next actions

1. Update PR #80 and #81 from the current `main` without force-pushing, then re-fetch their diffs and exact-head checks.
2. Import and verify the prepared main ruleset in GitHub Settings.
3. Complete both-PC worktree inspection and independent backup restore tests.
4. Review the full semantic content diff and canonical/nested tree policy for PR #35.
5. Obtain independent review and only then reconsider synchronization.
6. Perform branch cleanup only after unique-history and recovery verification.

This document is an audit record, not a certification that all repository categories are perfect, local machines are synchronized, or backups are restorable.
