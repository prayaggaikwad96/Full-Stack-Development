# Branch Protection Baseline — 4 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified live state — 4 December 2026

| Item | Result |
| --- | --- |
| Default branch | `main` |
| Current main SHA | `ceafe8399d2d5d3ecd800be67d79284abb8a210c` |
| Current Developer SHA | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Main ahead / Developer behind | 113 / 0 commits |
| Main protected flag | `false` |
| Developer protected flag | `true` (full effective settings not verified) |
| Repository rulesets | 0 returned |
| Main → Developer PR #35 | Open, draft; 299 changed paths |
| Documentation audit PR #79 | Merged on 3 December 2026; 5 documentation/governance paths |

The remote graph is fast-forward-compatible: `Developer` is the merge base and `main` is 113 commits ahead with no commits behind. This proves remote ancestry only, not local worktree synchronization, semantic equivalence, or restorable machine backups.

## Protection status

The live rulesets endpoint returned an empty list and `main` reports `protected=false`. Do not describe `main` as protected until an active ruleset targeting exactly `refs/heads/main` is visible in GitHub.

The prepared ruleset is [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json). Import it through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules) only after checking the import preview and current check names. Recommended controls: require pull requests, resolve conversations, require stable required checks, block force pushes and deletion, and use no routine bypass actors.

The API reports `Developer protected=true` and exposes ten enforced required-check contexts. Detailed classic settings could not be read through the connection (HTTP 403), so its independent approval, stale-review dismissal, bypass, force-push, and deletion configuration remain unverified.

## Required checks

The current proposed template requires 12 contexts: CodeQL, form-demo safety, gitignore validation, repository invariants, and the eight Python/Node matrix jobs. The nested-tree comparison report is deliberately **not** a required check: it produces an audit artifact but does not assert that the two content trees are equal. A green report-generation job must not be mistaken for successful equality validation.

PR #79 check results are commit-specific. The prior PR head `d866c865ab517dfee357447ab78bfe2314f33953` had 14/14 successful check-run records, including CodeQL. This documentation correction creates a new head, so its exact-head checks must pass before merge. PR #79 merged on 3 December 2026 as commit `ceafe8399d2d5d3ecd800be67d79284abb8a210c`.

## PR #35 — synchronization

[PR #35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) remains open and draft from `main` into `Developer`. It changes 298 paths (38,762 additions and 738 deletions according to PR metadata).

Keep it in draft until:
- Every changed path, including learning content, renamed/removed files, workflows, scripts and assets, has been reviewed.
- Canonical ownership between `Prayag Gaikwad/` and `Full-Stack-Development/Prayag Gaikwad/` is decided and documented.
- Both Windows worktrees are inspected, including local-only, ignored, untracked and uncommitted files.
- Independent encrypted backups from both PCs are copied to separate storage, hash-verified and restore-tested.
- Independent human review is obtained where available.
- Required checks pass on the final exact PR head and `main` protection is active.

Graph compatibility and a mergeable flag do not authorize synchronization. Do not merge, force-push, reset, or delete refs until all gates have evidence.

## PR #79 — documentation refresh (merged)

[PR #79](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/79) changed five documentation/governance files and merged on 3 December 2026 as `ceafe8399d2d5d3ecd800be67d79284abb8a210c`. Its merge does not activate branch protection or verify local backups.

## Branch retention

The current complete branch listing contains 36 refs: two primary refs, 20 other non-primary refs, and 14 `safety/*` refs. Preserve all non-primary refs pending unique-history review and independent recovery verification. A remote branch tip does not include uncommitted, ignored, untracked, or local-only files.

## Security and local validation

CodeQL and repository-specific CI are configured. Current `main` (`ceafe8399d2d5d3ecd800be67d79284abb8a210c`) has 26 check-run records, all 26 completed successfully, with no pending or failed records at the time of this audit. The records include matrix, CodeQL, form safety, gitignore validation, repository invariants and nested-tree report generation. A check result proves only the workflow and SHA it covers.

The connected integration did not provide complete code-scanning, Dependabot-alert or secret-scanning alert inventories. No zero-alert claim is made. Review repository Security settings manually.

Neither Windows PC's local state, browser QA of every educational example, physical backup copy, nor restore test can be verified remotely. Follow [the Windows recovery checklist](WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) on both machines before synchronization.

The integration can read repository/branch state and change repository files, but it cannot create or edit rulesets/classic branch protection. An administrator must import and verify the ruleset in GitHub Settings.
