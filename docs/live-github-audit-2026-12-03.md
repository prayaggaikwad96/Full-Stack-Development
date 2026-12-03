# Live GitHub Repository Audit — 3 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

This is a remote-only snapshot. It does not verify either Windows PC's local worktree, uncommitted or ignored files, independent backup copy, physical restore test, browser behavior, or security settings that are not exposed through the connected GitHub integration.

## Executive status

- Default branch: `main`; repository is public and not archived.
- Current `main`: `eeeb459e0f1fbf5033b4de00fb59ba31875ee165`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- GitHub compare (`Developer` base, `main` head): `main` is **109 commits ahead, 0 behind**; the merge base is the Developer tip.
- `main` branch API: `protected=false`; no repository rulesets are returned.
- `Developer` branch API: `protected=true`; the protection summary exposes 10 required status-check contexts with enforcement level `everyone`, but detailed classic protection settings were denied (HTTP 403).
- Branch search after preservation snapshots: **34 refs** (2 primary branches, 20 other unique-history branches including the current documentation branch, and 12 `safety/*` remote recovery snapshots).
- PR #76 merged on 3 December 2026 as squash commit `eeeb459e0f1fbf5033b4de00fb59ba31875ee165`.

The remote graph is fast-forward-compatible. This does not mean the local PCs are synchronized or safely backed up.

## Open pull requests

| PR | State | Base ← head | Current scope | Disposition |
| --- | --- | --- | --- | --- |
| [#35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) | Open, draft | `Developer` ← `main` | 109 commits; 296 files; 38,415 additions; 738 deletions | Do not merge until content, local recovery, and governance gates pass |
| [#74](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/74) | Open, draft | `main` ← registration-demo branch | 3 files; 71 additions; 9 deletions | Focused local-only registration remediation; exact-head CI passed at last audit; browser/manual review still outstanding |
| [#75](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/75) | Open, draft | `main` ← inquiry-form branch | 4 files; latest changes clarify that inquiries are not sent or stored | 13/13 current exact-head checks completed successfully; browser/manual validation and independent review remain outstanding |
| [#77](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/77) | Open, ready for review | `main` ← documentation branch | 3 documentation files | Current README, branch-protection guidance, and remote audit snapshot; check runs must complete before merge |

PR #69, covering Practice pages 15–17, was previously merged. PR #76 refreshed audit/protection documentation and was merged with squash; its merge commit is the current `main` head. PR #77 is the documentation-refresh proposal that publishes this 3 December audit and the current branch-protection guidance.

## PR #35 — synchronization safety

The current remote comparison has `main` 109 commits ahead and `Developer` 0 behind. GitHub reports 296 changed paths, 38,415 additions and 738 deletions. GitHub marks the PR mergeable, but it remains a draft.

Do not merge or fast-forward `Developer` yet. The remote review record still identifies these unresolved items:

1. `main` has no active protection ruleset; the repository rulesets collection is empty.
2. The complete 296-path content and workflow diff requires final review.
3. The canonical `Prayag Gaikwad/` versus legacy nested `Full-Stack-Development/Prayag Gaikwad/` policy and differences need review. The last detailed report found substantive differences and paths unique to each tree; the audit workflow is a report, not an equality gate.
4. Neither Windows PC's complete worktree state nor an independent copied and restore-tested backup has been verified.
5. No independent APPROVED review is recorded.

A non-force fast-forward is graph-compatible, but only after the above gates are closed. Do not force-push, reset, or delete either primary branch.

## Security remediation PRs #74 and #75

The focused HTML-form changes remove native POST fallbacks, add local-only disclosures, prevent default submission, clear fields after local validation, and keep the submit control disabled until the local handler is installed.

A further source review found misleading confirmation text in the Van Gogh and Tesla examples. PR #75 now changes those messages to state that local validation occurred and that no inquiry was sent or stored. The current PR #75 head is `88c3ef401e0eacf18b4469f7171bae88d08b2b8c`; GitHub returned **13/13 checks completed successfully** on this exact SHA. Browser/manual validation and independent review remain outstanding.

Static source review is not browser/manual QA. The GitHub Actions workflows do not prove the rendered pages behave correctly across supported browsers. Keep #74 and #75 in draft until a human browser check and independent review can be completed where available.

These examples are demos, not production authentication, contact delivery, or newsletter subscription services. Do not enter real passwords, passphrases, or personal data into them.

## Branch protection and required checks

The branch API currently reports `main protected=false`. The repository rulesets endpoint returned an empty list. The prepared ruleset at [docs/github-main-branch-ruleset.json](github-main-branch-ruleset.json) is a template only; it is **not active**.

The prepared ruleset targets only `refs/heads/main`, requires pull requests, requires resolved review conversations and the currently observed CI job contexts, blocks branch deletion and non-fast-forward updates, and has no bypass actors. It sets required approvals to zero because the repository CODEOWNERS file names only the owner; a maintainer cannot approve their own pull request. Once a qualified second reviewer is consistently available, update CODEOWNERS and require at least one independent approval.

The check-context names in the template should be verified against recent successful runs immediately before import. The current job-level contexts include CodeQL analysis, the canonical/nested comparison report, ignore-rule validation, repository invariants, and the Python 3.12–3.15 × Node.js 22/24 matrix. The nested-tree workflow generates a report; it does not assert that the two trees are equal.

The connected GitHub integration used for this audit exposes read-only ruleset/branch-protection inspection, not ruleset creation or branch-protection writes. Import and verify the template manually in [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Do not describe `main` as protected until GitHub shows the rule as Active and the effective configuration is verified.

## CI, dependency, and security-alert coverage

- CodeQL and repository-specific GitHub Actions workflows are configured and run on recent PR heads.
- Dependabot configuration exists in `.github/dependabot.yml`; configuration alone does not prove there are no outstanding alerts or update PRs.
- The available connection did not expose the code-scanning, Dependabot-alert, or secret-scanning-alert inventories. No claim of zero alerts is made.
- A passing CI run proves only the checks and commit SHA it covers. Recheck the exact head before merging.
- The full security posture (secret scanning, push protection, branch rulesets, alert inventories, token/organization settings) has not been certified by this remote audit.

## Branch inventory and recovery preservation

The latest branch search returned 34 refs: `main`, `Developer`, 20 non-primary branches containing history not reachable from `main` (including `docs/live-github-audit-2026-12-03`), and 12 `safety/*` snapshots. Preserve all unique-history and safety refs until their contents have been reviewed and independent backups are restore-tested. No cleanup/deletion is authorized by this report.

Two additional GitHub-only snapshots were created before further synchronization work:
- `safety/snapshot-main-pre-sync-2026-12-03` → `eeeb459e0f1fbf5033b4de00fb59ba31875ee165`.
- `safety/snapshot-developer-pre-sync-2026-12-03` → `50702be32d21c0216a45a2647cd6ebca100a9dda`.

These refs preserve commit history only. They do not capture either PC's uncommitted, untracked, ignored, or local-only files and are not independent machine backups.

Remote recovery refs preserve Git commit tips only. They do not contain local uncommitted, untracked, ignored or local-only files from either PC.

## Windows recovery — outstanding

The repository contains [scripts/New-WindowsRepositoryBackup.ps1](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/scripts/New-WindowsRepositoryBackup.ps1) and [the Windows local recovery checklist](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md). The helper has not been confirmed as executed on both PCs.

Before synchronization, run the checklist separately on each PC, inspect local status and nested repositories, produce private encrypted backups, copy each to a second independent storage location, verify hashes, and restore-test from that second copy. Do not upload backup archives to GitHub; ignored files may contain secrets or personal data.

## Required next actions

1. Import and verify the prepared main-only ruleset in GitHub Settings.
2. Complete local worktree inspection and independent restore tests on both PCs.
3. Finish browser/manual validation and independent review of #74 and #75; recheck their exact-head CI.
4. Review the complete current #35 diff, including learning content, workflow changes, scripts, and assets.
5. Only then merge #35 as a normal fast-forward-compatible PR, with no force push or history rewrite.
6. Recheck both primary branch SHAs and CI after synchronization; retain unique-history and safety branches until separately approved for cleanup.

PR #76 was merged before this audit snapshot; this report is the documentation baseline proposed through PR #77. This report does not claim the repository is fully protected or locally synchronized.
