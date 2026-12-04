# GitHub repository audit — 4 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

This is a remote-only audit snapshot refreshed on 4 December 2026. It cannot verify local files, uncommitted changes, external backups, physical restore tests, browser behavior, or security settings not exposed to the connected integration.

## Executive status

- Default branch: `main`; visibility: public; repository is not archived.
- Current `main`: `2c39e8ec51ee98ee8b2ab0e7e4be52d3c688d657`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Live compare (`Developer` base, `main` head): `main` is **114 commits ahead, 0 behind**.
- PR #35 metadata: **329 changed files, 39,935 additions, 738 deletions**.
- The exact current `main` SHA has **26/26 check-run records completed successfully** at the time of this refresh. These results apply only to that SHA.
- `main` is unprotected (`protected=false`); the repository rulesets endpoint returned an empty list.
- The classic branch-protection endpoint returned HTTP 403 through this integration. This is an access limitation, not proof that no classic protection exists.
- `Developer` reports `protected=true` and exposes 10 required check contexts. Its full effective review, bypass, force-push and deletion settings were not fully inspected.
- Current branch inventory: **39 refs** — 2 primary refs, 16 `safety/*` snapshots, and 21 other non-primary refs.
- Each of the 21 non-primary, non-safety branches was compared with `main`: every one has at least one commit ahead of `main`. These refs contain work not reachable from current `main`; do not delete them based on age or naming alone.

## Open pull requests reviewed

| PR | Status | Current head comparison / checks | Disposition |
| --- | --- | --- | --- |
| [#35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) | Open, draft; `main` → `Developer` | 114 commits ahead; 329 changed files | Do not merge. Local recovery, semantic content review, protection and independent-review gates remain open. |
| [#80](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/80) | Closed, unmerged | README-only status update | Superseded by the broader README and governance refresh in PR #81; source branch is preserved pending cleanup review. |
| [#81](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/81) | Open, draft; documentation refresh → `main` | Head is 10 ahead / 1 behind; 12/13 check runs successful, CodeQL still in progress at capture | Reconcile and recheck after CI completes; keep draft for review. |
| [#82](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/82) | Open, draft; this audit correction → `main` | Head is 3 ahead / 0 behind; 14/14 exact-head check runs successful at capture | Keep draft pending review; re-fetch checks before any merge. |

Do not delete the head branches of open PRs. PR #80 is closed but its branch is still retained because its README change is represented in draft PR #81; delete it only after PR #81 is reviewed and merged. Check-run results are point-in-time snapshots and must be fetched again before merge decisions.

## Synchronization: PR #35

The remote compare is graph-compatible: `Developer` is the merge base and `main` is ahead. This proves commit ancestry only. It does not prove that contents are semantically safe, that the nested learning trees are equivalent, or that either Windows worktree is recoverable.

Keep PR #35 in draft until every gate below has evidence:

1. Review all 329 changed paths and content, including additions, removals, renames, assets, scripts, workflows, exercises, and projects.
2. Decide and document the canonical versus legacy nested learning-tree ownership policy. Review substantive differences and unique paths individually; do not copy one tree wholesale over the other.
3. Inspect both Windows PCs for branch, worktree, staged, unstaged, untracked, ignored, nested-repository/submodule, and local-only commit state.
4. Create encrypted backups from each PC, copy them to independent storage, verify hashes, and restore-test from those independent copies.
5. Activate and verify effective protection for `main`.
6. Obtain a genuine independent human review where available, resolve review threads, and rerun checks against the final exact PR head.
7. Re-fetch both branch refs and review the full diff immediately before any synchronization.

Do not force-push, reset, rewrite history, fast-forward `Developer`, or delete primary/recovery refs until all gates have evidence. A mergeable flag and green CI do not constitute content approval.

## Branch protection

The repository rulesets endpoint returned an empty list. The `main` branch API reports `protected=false`. The classic protection read was denied to this integration (HTTP 403), so inspect that setting directly in GitHub.

A prepared template exists at [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json). It is not active merely because it is committed. Review current required check names and enforcement preview, then import through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Confirm the target is exactly `refs/heads/main`, enforcement is Active, bypass actors are intentional, and deletion/force-push restrictions and pull-request/check requirements match the intended policy. Re-query effective settings after setup. Preserve and separately inspect `Developer` protection.

## CI and security evidence

For current `main` SHA `2c39e8ec51ee98ee8b2ab0e7e4be52d3c688d657`, 26/26 check-run records were completed successfully at capture. A check result proves only the workflow and commit SHA it covers.

The repository has CodeQL and project-specific GitHub Actions workflows and Dependabot configuration. Their existence does not prove that all code-scanning, dependency, secret-scanning, or push-protection alerts are clear or enabled. This integration did not expose complete alert inventories. No zero-alert claim is made.

## Branch retention and backups

Do not delete non-primary branches as cosmetic cleanup. All 21 non-primary, non-safety branches have commits ahead of current `main`, and the 14 safety snapshots are recovery references. Before any future cleanup, identify each branch's purpose, unique commits, open-PR/workflow references, and independent recovery status. Remote safety refs preserve Git history only; they do not include uncommitted, untracked, ignored, or local-only data on either PC.

Use [the Windows local recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) and [the backup helper](scripts/New-WindowsRepositoryBackup.ps1) separately on both PCs. Keep generated backups private and encrypted because ignored files may contain secrets or personal data.

## Next actions

1. Refresh PR #80 and #81's documentation against the live repository state; do not force-push.
2. Import and verify the prepared main ruleset in GitHub Settings.
3. Complete both-PC worktree inspection and independent backup restore tests.
4. Review the full semantic content diff and canonical/nested tree policy for PR #35.
5. Obtain independent review and only then reconsider synchronization.
6. Revisit branch cleanup only after unique-history and recovery verification; no branch is currently proven safe to delete.

This document is an audit record, not a certification that all repository categories are perfect, local machines are synchronized, or backups are restorable.
