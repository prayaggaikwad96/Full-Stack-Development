# Branch Protection Baseline — 4 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified live state

| Item | Result |
| --- | --- |
| Default branch | `main` |
| Current `main` SHA | `5b7184b9cd2c73df16415832a484baa9bd2979ef` |
| Current `Developer` SHA | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Main ahead / Developer behind | 115 / 0 commits |
| Main protected flag | `false` |
| Developer protected flag | `true` (full effective settings not verified) |
| Repository rulesets | 0 returned |
| Main → Developer PR #35 | Open, draft; 330 changed files (40,011 additions; 738 deletions) |
| Audit correction PR #82 | Merged 4 December 2026 |
| README/governance refresh PR #83 | Open, draft; documentation-only |

The remote graph is fast-forward-compatible: `Developer` is the merge base and `main` is 115 commits ahead with no commits behind. This proves remote ancestry only, not local worktree synchronization, semantic equivalence, or restorable machine backups.

## Protection status

The live rulesets endpoint returned an empty list and `main` reports `protected=false`. Do not describe `main` as protected until an active ruleset targeting exactly `refs/heads/main` is visible in GitHub.

The prepared ruleset is [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json). Import it through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules) only after checking the import preview and current check names. Recommended controls: require pull requests, resolve conversations, require stable required checks, block force pushes and deletion, and use no routine bypass actors.

The API reports `Developer protected=true` and exposes ten required-check contexts. Detailed classic settings could not be read through the connection (HTTP 403), so its independent approval, stale-review dismissal, bypass, force-push, and deletion configuration remain unverified.

## Required checks

Do not hard-code a required-check list from an old audit. Confirm the exact current check names and that they run reliably on every applicable pull request before requiring them. The nested-tree comparison job generates an audit report; it does not assert that the two content trees are equal. A green report-generation job must not be mistaken for successful equality validation.

The captured main-head check inventory for `5b7184b9cd2c73df16415832a484baa9bd2979ef` had 24 records: 22 successful and 2 CodeQL analyses still in progress. Re-fetch checks for the exact commit before relying on them.

## PR #35 — synchronization

[PR #35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) remains open and draft from `main` into `Developer`. It changes 330 files (40,011 additions and 738 deletions according to live PR metadata).

Keep it in draft until:
- Every changed path, including learning content, renamed/removed files, workflows, scripts and assets, has been reviewed.
- Canonical ownership between `Prayag Gaikwad/` and `Full-Stack-Development/Prayag Gaikwad/` is decided and documented.
- Both Windows worktrees are inspected, including local-only, ignored, untracked and uncommitted files.
- Independent encrypted backups from both PCs are copied to separate storage, hash-verified and restore-tested.
- Independent human review is obtained where available.
- Required checks pass on the final exact PR head and `main` protection is active.

Graph compatibility and a mergeable flag do not authorize synchronization. Do not merge, force-push, reset, or delete refs until all gates have evidence.

## Previous documentation PRs

PRs #80 and #81 were closed unmerged; their source branches remain preserved in the remote branch inventory. PR #82 merged the corrected audit document on 4 December 2026. These outcomes do not resolve the PR #35 synchronization gates.

## Branch retention

The current remote branch listing contains 39 refs: two primary refs, 21 other non-primary refs, and 16 `safety/*` refs. Preserve non-primary refs pending unique-history review, open-PR/workflow reference checks, and independent recovery verification. A remote branch tip does not include uncommitted, ignored, untracked, or local-only files.

## Security and local validation

CodeQL and repository-specific CI are configured. The captured check inventory is commit-specific and does not establish that all repository alerts or all example applications are secure. The connected integration did not provide complete code-scanning, Dependabot-alert or secret-scanning alert inventories. No zero-alert claim is made.

Neither Windows PC's local state, browser QA of every educational example, physical backup copy, nor restore test can be verified remotely. Follow [the Windows recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) on both machines before synchronization.

The connected integration can read repository/branch state and change repository files, but it cannot create or edit rulesets/classic branch protection. An administrator must import and verify the ruleset in GitHub Settings.
