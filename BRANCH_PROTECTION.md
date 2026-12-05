# Branch Protection Baseline — 5 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified live state

| Item | Result |
| --- | --- |
| Default branch | `main` |
| Current `main` SHA at audit capture | `18dcab8065a0e1662ddad82cb93e7a8705e8c899` |
| Current `Developer` SHA | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Main ahead / Developer behind | 120 / 0 commits |
| Main protected flag | `false` |
| Developer protected flag | `true` (full effective settings not verified) |
| Repository rulesets | 0 returned |
| Main → Developer PR #35 | Open, draft; 350 files (40,933 additions; 738 deletions) |
| Exact main check runs | 26/26 records completed successfully across push and pull-request events |
| Branch inventory | 38 refs: 2 primary, 20 other non-primary, 16 safety snapshots |
| Open PRs | PR #35 only in the current open-PR search |

Remote graph compatibility proves only commit ancestry, not local worktree synchronization, semantic equivalence, or restorable machine backups.

## Protection status

The live rulesets endpoint returned an empty list and the branch API reports `main protected=false`. Do not describe `main` as protected until an active ruleset targeting exactly `refs/heads/main` is visible in GitHub.

The prepared ruleset is [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json). It remains a template, even though its JSON declares enforcement active. Import it through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules) only after checking the import preview and exact current check names. Confirm the target is exactly `refs/heads/main`, enforcement is Active, and bypass policy is intentional.

The template proposes pull requests, resolved review conversations, strict required checks, blocking deletion and non-fast-forward updates, and no bypass actors. It lists twelve proposed contexts: CodeQL analysis, local-only form demo safety, ignore-rule validation, repository invariants, and eight Python/Node matrix combinations. The nested-tree comparison report is excluded because it does not assert equality.

The connected integration can read rulesets but cannot create/activate them. Classic protection reads return HTTP 403. Import and verify manually, then confirm the resulting effective settings in GitHub. Preserve and separately inspect Developer protection.

## Developer protection

The API reports `Developer protected=true`. The committed prior baseline lists ten required contexts:
- `Verify repository invariants`
- `CodeQL analysis`
- `Python 3.12 / Node.js 22`
- `Python 3.12 / Node.js 24`
- `Python 3.13 / Node.js 22`
- `Python 3.13 / Node.js 24`
- `Python 3.14 / Node.js 22`
- `Python 3.14 / Node.js 24`
- `Python 3.15 / Node.js 22`
- `Python 3.15 / Node.js 24`

The detailed classic protection endpoint returned HTTP 403 through the integration. Independent approval, stale-review dismissal, bypass, force-push, branch deletion, and strict-up-to-date settings therefore remain unverified.

## Checks and security

For exact main SHA `18dcab8065a0e1662ddad82cb93e7a8705e8c899`, the check-runs endpoint returned 26 records, all completed successfully. The records include separate push and pull-request events and repeated check names. This does not prove every branch's checks pass, nor does it certify browser behavior or local recovery.

The nested-tree report is not a required equality check. A successful report does not prove that canonical `Prayag Gaikwad/` and legacy nested `Full-Stack-Development/Prayag Gaikwad/` are identical.

Complete code-scanning, Dependabot-alert, secret-scanning, push-protection, and account-level security inventories were not exposed through the integration. No zero-alert or complete-security claim is made.

## PR #35 — synchronization disposition

[PR #35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) remains open and draft from `main` into `Developer`. It affects 350 files (40,933 additions, 738 deletions). Its remote graph is 120 ahead / 0 behind and its exact main head has successful check-run records, but neither a mergeable flag nor green CI constitutes semantic approval.

Keep it draft until:
- Every changed path, including learning content, renamed/removed files, workflows, scripts and assets, is reviewed.
- Canonical and nested legacy tree differences and unique paths are reviewed deliberately.
- Both Windows worktrees and nested repositories are inspected.
- Independent encrypted backups from both PCs are copied elsewhere, hash-verified, and restore-tested.
- Main protection is active and verified.
- Independent human review is obtained where available.
- Exact final refs, diff, and CI are rechecked immediately before synchronization.

Recorded #35 reviews are owner-authored `COMMENTED` reviews, not independent `APPROVED` reviews.

## Branch retention

The current listing contains 38 refs: 2 primary, 20 other non-primary, and 16 safety snapshots. Preserve all non-primary refs until unique commits, purpose, active PR/workflow references, and independent recovery have been reviewed. Do not delete branches based on age, name, or apparent reachability alone.

GitHub safety refs preserve committed Git history only; they do not contain uncommitted, ignored, untracked, or local-only work from either PC.

## Two-PC recovery

Neither Windows PC's local state, independent backup copy, nor restore test can be verified remotely. Follow [docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) on both machines before synchronization. Create private encrypted backups, include nested repositories as separate bundles, copy to independent storage, verify hashes, and restore-test from that copy. Do not upload backups to GitHub because ignored files may contain secrets or personal data.

## Owner actions

1. Import and verify the prepared main ruleset through GitHub Settings.
2. Review Developer's complete effective protection settings directly in GitHub.
3. Complete local worktree inspection and independent restore tests on both PCs.
4. Review all 350 paths in PR #35 and the canonical/nested tree differences.
5. Obtain independent review where available.
6. Re-fetch refs and exact-head checks before synchronization.
7. Review branch deletion separately only after unique-history and recovery validation.
8. Review full repository/account security-alert inventories directly in GitHub.

This is a remote-only snapshot at 5 December 2026. It does not certify local synchronization, physical recovery, branch protection, or zero security alerts.


## Latest documentation-only head update — 5 December 2026

The audit and README/baseline documentation commits advanced `main` after the original audit capture. The latest remote `main` is now `279d7cecd16b568b9bb408ced10c7cd13a45ba72`; `Developer` remains `50702be32d21c0216a45a2647cd6ebca100a9dda`, so the latest compare is **124 ahead / 0 behind**. PR #35 now reports **351 changed files, 40,975 additions and 740 deletions**. New exact-head checks were still running at the post-write verification. The prior 26/26 success inventory belongs to the previous SHA `18dcab8065a0e1662ddad82cb93e7a8705e8c899` and must not be attributed to this latest head.

These changes were audit/README/governance documentation updates only. They do not close any synchronization gate. Main remains unprotected; rulesets collection remains empty; the 38-ref inventory and non-primary retention policy are unchanged. Keep PR #35 open and draft.


### Final post-documentation verification — 5 December 2026

The latest remote `main` captured after the audit-documentation commits is `0f52f3d32aa71e9d3d8b24fe3f9b86de66bc826f`. `Developer` remains `50702be32d21c0216a45a2647cd6ebca100a9dda`; the current comparison is **127 commits ahead / 0 behind**. PR #35 is still open and draft, and its updated scope is **351 files, 40,992 additions, 739 deletions**. The check-run inventory for this latest SHA contains 23 records: **0 completed successes, 0 completed failures, and 23 queued/in progress** at capture. Earlier green results for prior main commits are stale for this head. Branch inventory remains 38; only `Developer` reports protected; rulesets collection remains empty. Do not merge PR #35 or claim current-head CI is green.
