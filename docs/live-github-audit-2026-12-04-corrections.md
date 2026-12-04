# GitHub repository audit — 4 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

This is a remote-only snapshot. It cannot verify local files, uncommitted changes, external backups, physical restore tests, browser behavior, or settings not exposed to the connected integration.

## Executive status

- Default branch: `main`; visibility: public; repository is not archived.
- Current `main`: `5b7184b9cd2c73df16415832a484baa9bd2979ef`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Live compare (`Developer` base, `main` head): `main` is **115 commits ahead, 0 behind**.
- PR #35: **330 changed files, 40,011 additions, 738 deletions**; open and draft.
- `main` reports `protected=false`; the rulesets endpoint returned an empty list. The classic protection read was denied to this integration with HTTP 403.
- `Developer` reports `protected=true` and exposes 10 required check contexts; its complete effective review, bypass, force-push, deletion and up-to-date settings remain unverified.
- Branch search returned **39 refs**: 2 primary refs, 16 `safety/*` refs, and 21 other non-primary refs. Do not delete branches based on naming or age alone.
- The exact main SHA above had 24 check-run records at audit time: **22 successful, 2 CodeQL analyses in progress, 0 completed failures**. Re-fetch this inventory before relying on it because results are commit-specific.

## Open pull requests

| PR | Status | Current comparison / checks | Disposition |
| --- | --- | --- | --- |
| [#35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) | Open, draft; `main` → `Developer` | 115 commits; 330 changed files | Keep draft. Semantic content, nested-tree, local recovery, branch protection and independent-review gates remain open. |
| [#83](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/83) | Open, draft; documentation refresh → `main` | 3 documentation files; 3 commits ahead, 0 behind | Exact-head CI has started; review the final diff and verify checks before merge. |

## Closed or merged documentation PRs

- [#80](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/80): closed unmerged as superseded. Source branch preserved.
- [#81](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/81): closed unmerged because its branch was 12 commits ahead / 1 behind `main`. Its captured checks passed 14/14; the divergent history and stale audit state remained unresolved. Source branch preserved.
- [#82](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/82): merged on 4 December 2026 as `5b7184b9cd2c73df16415832a484baa9bd2979ef`. It publishes this remote-only audit correction.
- [#83](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/83): open draft documentation refresh at the time this snapshot was updated; it updates the README, branch protection baseline and this audit with the post-#82 state.
- No force-push, reset, or deletion of safety snapshots was performed during this pass.

## Synchronization: PR #35

The remote graph is fast-forward-compatible: `Developer` is the merge base and `main` is ahead. This proves commit ancestry only; it does not prove semantic safety, local worktree synchronization, or recoverability.

Keep PR #35 in draft until every gate below has evidence:

1. Review all 330 changed paths and contents, including additions, removals, renames, assets, scripts, workflows, exercises and projects.
2. Decide and document canonical versus legacy nested learning-tree ownership. Review unique paths and substantive differences individually; do not copy one tree wholesale over the other.
3. Inspect both Windows PCs for branch, worktree, staged, unstaged, untracked, ignored, nested-repository/submodule, and local-only commit state.
4. Create private encrypted backups from each PC, copy to independent storage, verify hashes, and restore-test from those independent copies.
5. Activate and verify effective protection for `main`.
6. Obtain independent human review where available, resolve review threads, and rerun checks on the final exact PR head.
7. Re-fetch both branch refs and review the full diff immediately before synchronization.

Do not force-push, reset, rewrite history, fast-forward `Developer`, or delete primary/recovery refs until all gates have evidence. A mergeable flag or green CI is not content approval.

## Branch protection

The rulesets endpoint returned an empty list. The `main` branch API reports `protected=false`. The classic protection read was denied to this integration (HTTP 403); inspect branch settings directly in GitHub.

A prepared template exists at [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json). It is not active merely because it is committed. Review current required check names and enforcement preview, then import through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Confirm the target is exactly `refs/heads/main`, enforcement is Active, bypass actors are intentional, and deletion/force-push restrictions and pull-request/check requirements match the intended policy. Re-query effective settings afterward. Preserve and separately verify `Developer` protection.

## CI and security evidence

- For `main` SHA `5b7184b9cd2c73df16415832a484baa9bd2979ef`, 24 check-run records were returned: 22 completed successfully and 2 CodeQL analyses were still in progress at capture.
- CodeQL, repository-specific CI and Dependabot configuration are present. Their presence does not prove that code-scanning, dependency, secret-scanning, or push-protection alerts are clear or enabled.
- Complete security-alert inventories were not exposed through this connection. No zero-alert claim is made.
- Re-fetch check runs for the exact current SHA before relying on a CI result.

## Branch retention and backups

Do not delete non-primary branches as cosmetic cleanup. The 21 non-primary, non-safety branches require unique-history and PR/workflow reference review; the 16 safety refs preserve remote Git history only. They do not include uncommitted, untracked, ignored, or local-only data on either PC.

Use [the Windows local recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) and [the backup helper](scripts/New-WindowsRepositoryBackup.ps1) separately on both PCs. Keep generated backups private and encrypted because ignored files may contain secrets or personal data.

## Remaining actions

1. Import and verify the prepared main ruleset in GitHub Settings.
2. Complete both-PC worktree inspection and independent backup restore tests.
3. Review all 330 semantic content changes and settle the canonical/nested tree policy for PR #35.
4. Obtain independent review before considering synchronization.
5. Revisit branch cleanup only after unique-history, open-PR/workflow references and independent recovery have been checked.

This report is a point-in-time remote audit, not a certification that every repository category is perfect, local machines are synchronized, or backups are restorable.
