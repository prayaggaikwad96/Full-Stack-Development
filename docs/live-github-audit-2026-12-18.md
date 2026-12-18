# Live GitHub repository audit — 18 December 2026

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Default branch:** `main`  
**Verification date:** 18 December 2026  
**Scope:** remote repository metadata, branches, pull requests, open issues, commit check runs, rulesets, and selected maintenance files.

## Executive status

- Remote `main` and lowercase `developer` are synchronized at `3ddc16c05addc646af74473cd5e8865dec7322aa` (0 ahead / 0 behind).
- Uppercase `Developer` is absent.
- The live branch list contains nine refs, including the temporary source branch for this audit's draft PR #119.
- The live pull-request listing contains one open draft PR: #119, which carries this audit update.
- Five repository issues remain open: #28, #37, #53, #64, and #66. Their recovery, governance, security, and account-wide audit criteria are not yet complete.
- GitHub returned 24 check-run records for exact SHA `3ddc16c05addc646af74473cd5e8865dec7322aa`; all returned records were completed successfully.
- Both primary branch-list entries report `protected=true`. The rulesets endpoint returns zero active rulesets; detailed protection and required-status-check reads return HTTP 403 to the connected integration. Effective protections are therefore unverified.
- This update changes the README and this audit report on the existing draft PR #119 branch only. No existing branch ref, PR record, issue, workflow, learning-tree content, or security setting was deleted or rewritten.

## Primary refs and synchronization

| Ref | SHA | Protected summary | Relationship |
|---|---|---|---|
| `main` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | true | Default/published source |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | true | Equal to main |

The remote comparison is 0 ahead / 0 behind. The 17 December CodeQL v4.39.7 security update is already part of `main` and `developer`. Do not interpret remote synchronization as proof of local synchronization. Issue #28 remains open until both Windows PCs have independent backups, SHA-256 verification, and successful restore tests.

## Branch inventory and cleanup decision

The live branch-list response returned the following nine branches. Ahead/behind values are comparisons with current `main`; dashes for the active audit branch avoid a self-referential count that changes as this report is updated.

| Branch | Ahead | Behind | Disposition |
|---|---:|---:|---|
| `main` | — | — | Keep; default branch |
| `developer` | 0 | 0 | Keep; daily development branch |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 36 | 464 | Preserve; contains unique CodePilot history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | 1 | 9 | Cleanup candidate; PR #115's CodeQL v4.39.6 update is superseded by merged PR #117's v4.39.7 fix |
| `docs/live-github-audit-2026-12-07` | 2 | 38 | Preserve; unique historical audit commits for closed PR #94 |
| `docs/live-github-audit-2026-12-12` | 2 | 12 | Preserve; unique dated audit history |
| `docs/repository-status-2026-12-10` | 6 | 26 | Preserve; unique governance and status documentation |
| `docs/live-github-audit-2026-12-18` | — | — | Keep through draft PR #119 review; auto-delete on merge is enabled |
| `fix/form-demo-safety-script-path-2026-12-12` | 3 | 13 | Cleanup candidate; its earlier workflow/script implementation is superseded by the corrected version on main |

### Cleanup policy

The Dependabot and form-demo refs are the only identified retirement candidates. The 18 December audit branch is temporary review work for draft PR #119 and is expected to be removed by GitHub automatically when that PR is merged, because `delete_branch_on_merge=true`. Their branch-only commits are no longer needed for current behavior because the corresponding security and form-safety changes are superseded on `main`. However, the repository's still-open issue #28 requires independent backup, SHA-256, and restore-test evidence before destructive cleanup. No direct branch deletion was performed: the connected GitHub action set has no branch-deletion operation. Once issue #28's backup gate is met, review these two refs again and delete them through GitHub's Branches UI. Preserve the archive and all dated documentation refs unless a separate content-level retention review proves their unique commits are safely archived.

GitHub's `delete_branch_on_merge=true` setting is enabled. It automatically removes eligible merged PR head branches; it does not remove branches from closed-unmerged PRs. The only open PR is draft #119, whose head is this audit branch.

## Pull requests and issue trackers

- Current open PR count: **1** — draft PR [#119](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/119), which carries this audit update.
- Historical PRs #35 and #94 remain closed without merging. Do not reopen or delete closed PR records merely to reduce counts.
- Current open issues: **#28, #37, #53, #64, and #66**.
- #28 tracks two-PC backup, hash verification, restore tests, and branch-retention prerequisites.
- #37 and #66 track account-wide health/audit work.
- #53 tracks branch governance and effective rule enforcement.
- #64 tracks security configuration and alert inventories.

These issues are not duplicates of a verified completed task; keep them open until their acceptance evidence exists.

## CI and security

PR #117 merged on 17 December and pins both CodeQL Action steps to upstream v4.39.7 at immutable commit `536ab0cf61cdc964bbc218ac93b5274e7c297b2c`, addressing GHSA-r4rr-x8p7-qv2x. The current synchronized SHA returned 24 check-run records; every returned record was completed successfully. This is point-in-time CI evidence, not proof of zero security alerts.

The CodeQL workflow continues to scan GitHub Actions, JavaScript/TypeScript, and Python. Dependabot is configured for weekly GitHub Actions updates (Monday at 04:00 Asia/Kolkata). No additional package ecosystem was added because the repository's current documented project setup does not show a matching package manifest/lockfile.

### Protection and security limits

- Repository rulesets endpoint: zero active rulesets.
- Branch metadata: `main` and `developer` report `protected=true`.
- Detailed classic branch protection and required status checks: HTTP 403 from the connected integration.
- Effective required reviews, mandatory checks, stale-review dismissal, bypass policy, conversation resolution, deletion restrictions, force-push restrictions, and administrator enforcement are not independently verified.
- Complete Dependabot-alert, code-scanning-alert, secret-scanning-alert, dependency-graph, and push-protection inventories/settings were not accessible through this integration. No zero-alert or complete-security-clearance claim is made.

The repository contains an importable `docs/github-main-branch-ruleset.json` template with 12 check contexts. A template file is not an active ruleset. Apply and verify it in [Repository Settings → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules), and configure the lowercase `developer` policy separately as documented in [BRANCH_PROTECTION_SETUP.md](BRANCH_PROTECTION_SETUP.md).

## Learning-tree and local-worktree integrity

The most recent documented path-level comparison remains the 10 December baseline (893 paths, including 32 content-different, 6 canonical-only, and 361 nested-only). No fresh path-level comparison was performed for the 18 December commit. Do not delete or overwrite canonical/legacy learning trees on the basis of that older report.

Neither local Windows worktree was inspected in this remote audit. Untracked and ignored files, nested repositories, local-only commits, independent backups, hash checks, and restore tests remain unverified.

## Owner-side completion gates

1. On each Windows PC, inspect repository root, remotes, active branch, staged/unstaged/untracked/ignored content, nested repositories, and local-only commits.
2. Create independent Git/ref and complete working-tree backups on both PCs; store them separately from the source machine, calculate SHA-256, and restore-test into separate locations.
3. In GitHub Settings, activate and independently verify the intended `main` ruleset and the separate `developer` protection policy. Confirm all required check contexts are correctly associated with GitHub Actions.
4. Review the Security tab and Security and analysis settings for dependency alerts, code scanning, secret scanning, and push protection; remediate findings and rotate exposed credentials.
5. After issue #28's backup gates are met, re-review the two cleanup candidates and delete only after a fresh comparison and backup verification.

This audit is remote-only. It does not certify local recovery, active protection-rule enforcement, or zero security alerts.
