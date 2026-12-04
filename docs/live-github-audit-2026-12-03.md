# Live GitHub Repository Audit — 4 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

This is a remote-only snapshot. It does not verify either Windows PC's local worktree, uncommitted or ignored files, independent backup copy, physical restore test, browser behavior, or security settings that are not exposed through the connected GitHub integration.

## Executive status

- Default branch: `main`; repository is public and not archived.
- Current `main`: `2c39e8ec51ee98ee8b2ab0e7e4be52d3c688d657`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- GitHub compare (`Developer` base, `main` head): `main` is **114 commits ahead, 0 behind**; the merge base is the Developer tip.
- `main` branch API: `protected=false`; the repository rulesets query returned an empty list.
- `Developer` branch API: `protected=true`; required status checks are exposed, but detailed classic protection settings could not be read (HTTP 403).
- Branch listing: **39 refs** — 2 primary refs, 21 other non-primary refs, and 16 `safety/*` refs. Preserve all non-primary refs until their unique content/history and external recovery are reviewed.
- Main exact-head check-run inventory: **26 records; 26 completed successfully, 0 in progress, 0 completed failures** for `2c39e8ec51ee98ee8b2ab0e7e4be52d3c688d657` at the captured audit time. This is a point-in-time result; re-fetch checks for the exact SHA before relying on them.

The remote graph is fast-forward-compatible. This does not mean local PCs are synchronized or safely backed up.

## Open pull requests

| PR | State | Base ← head | Scope / disposition |
| --- | --- | --- | --- |
| [#35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) | Open, draft | `Developer` ← `main` | 114 commits; 329 changed files; 39,935 additions; 738 deletions. Do not merge until all synchronization gates pass. |
| [#80](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/80) | Closed, unmerged | README status branch | Superseded by the broader README and governance refresh in PR #81; branch ref preserved pending cleanup review. |
| [#81](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/81) | Open, draft | `main` ← documentation branch | 10 ahead / 1 behind; 12/13 check-run records successful and CodeQL still in progress at capture. Reconcile and recheck after CI completes. |
| [#82](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/82) | Open, draft | `main` ← audit-correction branch | 3 ahead / 0 behind; 14/14 exact-head check-run records successful at capture. Keep draft pending review. |
| [#79](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/79) | Merged | `main` ← documentation branch | Five documentation/governance files; merged 3 December 2026. |

PR #74 (registration form remediation), #75 (inquiry/newsletter remediation), and #78 (local-only form safety regression tests) are merged. PR #76 (the prior audit documentation refresh) is also merged. Confirm merged PRs and commit details from GitHub before relying on their effects; this audit does not replace review of their code.

## PR #35 — synchronization safety

The live compare has `main` 114 commits ahead of `Developer`, with `Developer` 0 commits ahead. The PR is open and draft, and GitHub reports 329 changed files, 39,935 additions, and 738 deletions. A mergeable flag does not mean the complete changeset is approved or safe.

Do not merge or fast-forward `Developer` yet. These gates remain:

1. `main` has no active protection ruleset; the live rulesets query is empty.
2. The complete 329-file content and workflow diff requires final review.
3. The canonical `Prayag Gaikwad/` versus legacy nested `Full-Stack-Development/Prayag Gaikwad/` content policy and differences require an owner decision and content review.
4. Neither Windows PC's complete worktree state nor an independent copied and restore-tested backup has been verified.
5. No independent APPROVED review is recorded.

A non-force fast-forward is graph-compatible, but only after every gate above is closed. Do not force-push, reset, or delete either primary branch.

## Security remediation and regression coverage

- PR #74 is merged and addressed local-only registration practice forms.
- PR #75 is merged and addressed local-only inquiry/newsletter demonstrations.
- PR #78 is merged and adds automated regression coverage for form submission safety.

The examples must remain clearly described as demonstrations, not production authentication, contact delivery, or newsletter subscription services. Do not enter real passwords, passphrases, or personal data in local-only examples. Automated checks do not replace browser/manual QA across supported browsers.

## Branch protection and required checks

The branch API reports `main protected=false`; the rulesets query returned no rulesets. The prepared [main-only ruleset JSON](github-main-branch-ruleset.json) is a template and is **not active**.

It targets only `refs/heads/main`, requires pull requests and resolved review conversations, requires twelve CI contexts (CodeQL, form-demo safety, ignore-rule validation, repository invariants and eight Python/Node matrix jobs), blocks branch deletion and non-fast-forward updates, and has no bypass actors. The nested-tree comparison report is excluded as a required check because it does not assert equality. Required approvals are zero because CODEOWNERS currently names only the owner, who cannot approve their own PR. Request independent review for important changes and revise the policy when a qualified second reviewer is available.

Reconfirm all check names against recent runs immediately before importing. The nested-tree workflow generates a comparison report; it does not prove tree equality.

The connected GitHub integration exposes read-only ruleset and branch-protection inspection, not ruleset creation or branch-protection writes. Import and verify the template manually in [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Do not describe `main` as protected until GitHub reports an active ruleset and the effective configuration is verified.

## CI, dependency, and alert coverage

- CodeQL and repository-specific GitHub Actions workflows are configured.
- On current main `ceafe8399d2d5d3ecd800be67d79284abb8a210c`, the captured inventory above showed 26/26 check-run records completed successfully. This does not prove zero security alerts or validate local/browser behavior.
- Dependabot configuration exists, but that does not prove there are no outstanding dependency alerts or update PRs.
- The connection did not expose complete code-scanning, Dependabot-alert, or secret-scanning-alert inventories. No claim of zero alerts is made.
- A passing check proves only the workflow and commit SHA it covers.
- The repository's full security posture, including secret scanning, push protection, alert inventories, tokens, and organization-level settings, has not been certified by this remote audit.

## Branch inventory and recovery preservation

The live branch listing contained 39 refs: `main`, `Developer`, 21 other non-primary refs, and 16 `safety/*` snapshots. Do not delete or rewrite any non-primary branch as part of this documentation update. Review unique commits, branch purpose, open PR references, and independent external backups before separately approving cleanup.

GitHub safety refs preserve Git commit history only. They do not capture either PC's uncommitted, untracked, ignored, or local-only files and do not count as independent machine backups.

## Windows recovery — outstanding

The repository contains [scripts/New-WindowsRepositoryBackup.ps1](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/scripts/New-WindowsRepositoryBackup.ps1) and [the Windows local recovery checklist](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md). Execution on both PCs has not been verified.

Before synchronization, run the checklist separately on each PC, inspect local status and nested repositories, produce private encrypted backups, copy each to a second independent storage location, verify hashes, and restore-test from that second copy. Do not upload backup archives to GitHub; ignored files may contain secrets or personal data.

## PR #79 documentation corrections — merged

PR #79 changed five documentation/governance files and merged on 3 December 2026 as commit `ceafe8399d2d5d3ecd800be67d79284abb8a210c`. Its merge did not activate branch protection or verify local backups. PR #77 was closed unmerged and superseded by PR #79. PR #80 was subsequently closed unmerged as superseded by the broader README and governance refresh in PR #81; its source branch remains preserved until eligible for safe deletion.

## Required next actions

1. Import and verify the prepared main-only ruleset in GitHub Settings.
2. Complete local worktree inspection and independent restore tests on both PCs.
3. Recheck current CodeQL and other exact-head check results before merging any PR.
4. Review the complete current #35 diff, including learning content, workflows, scripts, and assets.
5. Obtain independent review where available; resolve all review threads.
6. Only then merge #35 as a normal fast-forward-compatible PR, without force-pushing or rewriting history.
7. Recheck both primary branch SHAs and CI after synchronization; retain unique-history and safety branches until separately approved for cleanup.

This audit documents a remote point-in-time view only. It does not claim that all Markdown documents are current, that main is protected, or that either local PC is fully synchronized and restore-safe.
