# Live GitHub Repository Audit — 3 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

This is a remote-only GitHub snapshot. It does not inspect either Windows PC's local worktree, uncommitted/ignored files, local-only commits, independent backup copies, or physical restore tests. Browser behavior and security alert inventories are not fully exposed through the connected integration.

## Executive status

- Default branch: `main`; repository is public and not archived.
- Current `main`: `96ead770164809b3e72c96631f1f5a28c94305fb`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- GitHub compare (`Developer` base, `main` head): **112 commits ahead, 0 behind**; merge base equals the Developer tip.
- `main`: `protected=false`; rulesets collection returns 0. The prepared main ruleset is not active.
- `Developer`: `protected=true`; the branch object exposes 10 required checks with enforcement level `everyone`. Detailed classic protection GET returned HTTP 403, so its complete review, bypass, force-push, deletion and administrator settings remain unverified.
- Branch inventory: **34 refs** — 2 primary branches, 18 other history branches, and 14 `safety/*` snapshots.
- Main push checks for exact head `96ead770...`: 24 of 25 check runs completed successfully; one CodeQL analysis check was still in progress at this snapshot, and no failed checks were reported.

Remote ancestry is fast-forward-compatible. This does not establish that the Windows PCs are synchronized or safely backed up.

## Pull requests

| PR | Current state | Change / disposition |
| --- | --- | --- |
| [#35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) | Open, draft | `main` → `Developer`; 298 files, 38,773 additions, 738 deletions. Do not merge before governance, local recovery and content review. |
| [#77](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/77) | Open, ready for review | Refreshes README, branch-protection guidance and this live audit. Its branch still needs to be brought up to current main before merge. |
| [#74](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/74) | Merged | Local-only registration remediation for Practice pages 12–14; squash commit `f329bb77671d71df0b1587ba2ede019da1c177e4`. |
| [#75](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/75) | Merged | Local-only Van Gogh/Tesla inquiry and newsletter remediation; squash commit `f7a2160543825df2cacc5305f25595f2dcdeb19d`. |
| [#78](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/78) | Merged | Static local-only form safety tests and dedicated GitHub Actions job; squash commit `96ead770164809b3e72c96631f1f5a28c94305fb`. |

PRs #74 and #75 each had 13/13 exact-head checks successful before merge. PR #78 had 14/14 exact-head checks successful before merge, including its new `Local-only form demo safety` job and CodeQL.

PR #69 (Practice pages 15–17) and PR #76 (previous audit refresh) were merged earlier.

## Security and form safety

The merged form remediations:
- Remove native POST destinations from the affected educational forms.
- Display explicit local-only disclosures.
- Prevent default native submission.
- Clear entered fields after local validation.
- Avoid claiming that an account, inquiry, or newsletter subscription was created, sent, or stored.
- Keep the newsletter Subscribe control inert/disabled and use `type=email`.

PR #78 adds `scripts/check_local_only_form_demos.py` and `.github/workflows/form-demo-safety.yml`. The workflow uses the Python standard library, has `contents: read`, pins checkout and setup-python to commit SHAs, and checks the registration, inquiry and newsletter examples on pull requests and pushes to `main` / `Developer`. Its required job context, `Local-only form demo safety`, is now included in the prepared main ruleset template.

This is a static source regression test, not browser QA or production authentication/contact delivery. The examples remain demonstrations; do not enter real passwords, passphrases or personal data.

## Main branch protection

The live branch API still reports `main protected=false`, and the repository rulesets endpoint returns no rulesets. The prepared [main ruleset JSON](github-main-branch-ruleset.json) is only a template.

The template targets exactly `refs/heads/main`; requires pull requests, resolved review conversations and strict status checks; blocks branch deletion and non-fast-forward updates; and has no bypass actors. It uses zero required approvals because `.github/CODEOWNERS` names only the repository owner. Authors cannot approve their own PRs. Obtain an independent reviewer and strengthen CODEOWNERS/approval rules when a qualified reviewer is available.

The 13 job-level contexts in the template are:
- `CodeQL analysis`
- `Compare canonical and nested learning trees`
- `Local-only form demo safety`
- `Validate ignore rules`
- `Verify repository invariants`
- The eight Python 3.12–3.15 / Node.js 22/24 matrix contexts.

Import and verify this ruleset through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). The GitHub connector used here can inspect rulesets but has no create/update action for branch protection. Do not call main protected until GitHub visibly reports an Active ruleset and the effective configuration is verified.

## Developer protection

GitHub reports `Developer protected=true` and exposes these 10 required contexts with enforcement level `everyone`: repository invariants, CodeQL analysis, and the eight Python/Node matrix jobs. The detailed classic protection endpoint returned HTTP 403. Consequently, the exact review policy, stale-review dismissal, admin enforcement, bypass actors, force-push and deletion restrictions remain unknown. Inspect those settings in GitHub Settings.

## CI, dependencies and security alerts

- The current main push workflow snapshot has 24/25 check runs successful; CodeQL analysis was still running and no failed runs were returned at the time of the query. Re-fetch the exact main SHA before treating CodeQL as complete.
- The local-only form safety workflow has passed on PR #78's merged candidate.
- Dependabot is configured for weekly GitHub Actions dependency updates. No package-manager manifests were found in the repository search for npm, pip, Cargo, Go, Maven or similar ecosystems, so do not add ungrounded ecosystem entries.
- CodeQL and workflow configuration do not prove zero security alerts. The connected integration did not expose code-scanning, Dependabot-alert or secret-scanning alert inventories. No zero-alert claim is made.
- Workflow YAML inspected in this audit uses read-only token permissions by default, scopes CodeQL's `security-events: write` to its analysis job, pins third-party actions to full commit SHAs, and sets checkout `persist-credentials: false` in the reviewed workflows.

## Branch preservation and remote snapshots

The current branch search returned 34 refs: `main`, `Developer`, 18 other history branches, and 14 safety snapshots. Preserve the other history branches and safety refs until their commits and associated local work have been independently reviewed and backed up. No branch deletion is authorized by this audit.

Remote Git snapshots:
- `safety/snapshot-main-pre-sync-2026-12-03` → `eeeb459e0f1fbf5033b4de00fb59ba31875ee165`.
- `safety/snapshot-developer-pre-sync-2026-12-03` → `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- `safety/snapshot-main-post-form-security-2026-12-03` → `f7a2160543825df2cacc5305f25595f2dcdeb19d`.
- `safety/snapshot-main-pre-sync-final-2026-12-03` → `96ead770164809b3e72c96631f1f5a28c94305fb`.

These refs preserve remote commit tips only. They do not include uncommitted, ignored, untracked, nested repository, or local-only content from either PC.

## Canonical versus legacy nested learning tree

The repository README identifies `Prayag Gaikwad/` as the canonical learning tree and `Full-Stack-Development/Prayag Gaikwad/` as the legacy nested copy. The last detailed comparison identified 21 substantive text differences, five canonical-only paths and 209 nested-only paths. The audit action generates a report but is not an equality gate. Do not copy one tree over the other, delete educational files, or synchronize the primary branches based solely on the report. Review the provenance and intended ownership of these paths first.

## Windows worktree recovery — still outstanding

The repository contains [the Windows backup helper](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/scripts/New-WindowsRepositoryBackup.ps1) and [the two-PC recovery checklist](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md). Neither tool's execution and restore test on both physical PCs has been verified in this remote audit.

Before moving `Developer`:
1. Inspect both local worktrees, including ignored, untracked, uncommitted, nested repository and local-only commit state.
2. Run the backup helper separately on each PC.
3. Copy each backup to a second independent, encrypted storage location.
4. Verify hashes and perform a restore test from that second location.
5. Reconcile the canonical/legacy nested-tree differences and review the full 298-path PR #35 diff.
6. Activate and verify main protection, complete exact-head checks, and obtain independent review.

Do not upload local backup archives to GitHub; they may contain secrets or personal data.

## Disposition

PR #35 remains open and draft. Although remote history is fast-forward-compatible, do not merge it, fast-forward `Developer`, force-push, reset primary refs or delete recovery branches until all governance, content and local recovery gates above are satisfied.

This audit does not claim full local synchronization, full security-alert coverage, active main branch protection, or browser certification.
