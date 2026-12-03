# Branch Protection Baseline — 3 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified live state

| Item | Result |
| --- | --- |
| Default branch | `main` |
| Current main SHA | `96ead770164809b3e72c96631f1f5a28c94305fb` |
| Current Developer SHA | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Main ahead / Developer behind | 112 / 0 commits |
| Main protected flag | `false` |
| Developer protected flag | `true` (full effective settings not verified) |
| Repository rulesets | 0 returned |
| Main → Developer PR #35 | Open, draft; 298 changed paths |
| Documentation audit PR #79 | Open; 3 documentation paths |

The remote commit graph is fast-forward-compatible: `Developer` is the merge base and `main` is 112 commits ahead with no commits behind. This does not prove local Windows worktrees are synchronized, semantically equivalent, or independently backed up.

## Protection status and recommended policy

The live rulesets query returned an empty list and the branch API reports `main protected=false`. Do not describe `main` as protected until an active ruleset targeting exactly `refs/heads/main` is visible in GitHub.

The prepared template is [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json). Before importing through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules), verify the current check contexts and repository merge methods. Recommended controls:

1. Require pull requests for changes to `main`.
2. Require all review conversations to be resolved.
3. Require stable, current status checks that run for every relevant pull request.
4. Block force pushes and branch deletion.
5. Keep bypass actors empty unless a documented emergency policy requires otherwise.
6. Use independent human review for security-sensitive and high-impact changes.
7. Do not count the author's own review as independent approval.

The branch API reports `Developer protected=true` and exposes 10 required status-check contexts. The detailed classic protection endpoint returned HTTP 403 through the connected integration. Therefore independent approval, stale-review dismissal, administrator enforcement, bypass actors, force-push restrictions, and deletion restrictions remain unverified.

## Required check contexts

The prepared template currently lists 13 contexts: CodeQL, canonical/nested tree audit, local-only form demo safety, ignore-rule validation, repository invariants, and eight Python/Node matrix jobs. Reconfirm their exact current names, workflow source, and successful exact-head results immediately before enabling them as required checks.

Important: the nested-tree audit currently generates a comparison report; a successful job does not mean the trees are identical. The workflow must be interpreted as an audit/report, not an equality gate.

## PR #35 — main to Developer synchronization

[PR #35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) is open and draft, with base `Developer` and head `main`. Its current change inventory is 298 paths (38,773 additions and 738 deletions as recorded in PR metadata). Keep it in draft.

Before synchronizing, require all of the following:

- Review the complete 298-path change set, including learning content, renamed/removed files, workflows, scripts, and assets.
- Decide and document canonical ownership between `Prayag Gaikwad/` and the legacy nested `Full-Stack-Development/Prayag Gaikwad/` tree.
- Inspect both Windows worktrees, including untracked, ignored, and local-only work.
- Create independent private backups on both PCs, copy them to separate storage, verify hashes, and restore-test.
- Obtain an independent review and recheck CI on the exact final head.
- Confirm active protection for `main` and inspect the effective settings on `Developer`.

The non-force fast-forward is graph-compatible, but it is not authorized merely by ancestry or GitHub's `mergeable` flag. Do not merge, force-push, reset, or delete refs until these gates have evidence.

## Current pull requests

- [PR #79](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/79): documentation audit refresh; validate its exact-head checks and review findings before merge.
- [PR #35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35): synchronization proposal; keep draft until all safety gates pass.
- PRs #74, #75, #76, and #78 are reported merged in the current live audit; use GitHub's live PR records for authoritative state.

## Branch retention

The complete current branch search returned 34 refs: 2 primary branches, 18 other non-primary refs, and 14 `safety/*` refs. Preserve all non-primary refs until unique history/content has been reviewed and external backups have been verified. A remote safety ref preserves a commit tip; it does not capture local uncommitted, ignored, untracked, or local-only files.

## Verification after enabling protection

1. Confirm the ruleset is Active and targets only `main`.
2. Verify the effective required checks and absence of unintended bypass actors.
3. Confirm force-push and branch deletion are blocked.
4. Open a harmless test PR and verify required checks execute and are enforced.
5. Re-fetch ruleset and branch state before declaring protection complete.

The connected GitHub integration can inspect repository state but cannot create or edit rulesets/classic branch protection. An administrator must perform this setup in GitHub Settings.
