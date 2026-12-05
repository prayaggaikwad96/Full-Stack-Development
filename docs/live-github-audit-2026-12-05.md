# Live GitHub Repository Audit — 5 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Scope and evidence

This is a remote-only point-in-time audit. It does not inspect either Windows PC, prove local worktree cleanliness, verify external backup copies or physical restore tests, or certify every example and security alert.

## Verified remote state

- Default branch: `main`; repository is public and not archived.
- Current `main`: `18dcab8065a0e1662ddad82cb93e7a8705e8c899`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Compare (`Developer` base, `main` head): **120 commits ahead / 0 behind**; merge base equals the Developer tip. This is graph compatibility only.
- PR #35: open, draft, base `Developer`, head `main`; **350 changed files, 40,933 additions, 738 deletions**.
- Exact current `main` head check-run API: **26/26 records completed successfully**. They include push and pull-request events; repeated names are separate event records. The 26 records cover 13 distinct names, including CodeQL, eight Python/Node matrix contexts, repository invariants, ignore validation, local-only form safety, and the nested-tree report.
- Commit-status API returned no legacy statuses; Actions check runs are the relevant evidence here.
- Nested-tree comparison is report-only and is not proof of equality.
- Main branch API: `protected=false`; repository rulesets collection: empty.
- Developer branch API: `protected=true`; effective classic protection details are not readable through this integration (HTTP 403). The committed baseline lists ten required contexts, but review/bypass/force-push/deletion and strictness settings are not independently confirmed.
- Branch inventory: **38 refs** — 2 primary, 20 other non-primary, 16 safety snapshots. Retain all non-primary refs until unique history, PR/workflow references, and independent recovery are reviewed.
- Current open-PR search returned PR #35 only.
- PR #35 reviews are owner-authored `COMMENTED` reviews, not independent `APPROVED` reviews.

## Repository governance

The prepared [main ruleset JSON](github-main-branch-ruleset.json) is a template and is not active. Main remains unprotected until the owner imports and verifies an active ruleset in [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Confirm the target is exactly `refs/heads/main`, PRs are required, checks match current exact context names, conversations are resolved, branch deletion and non-fast-forward updates are blocked, and bypass actors are intentional.

The integration can read rulesets but cannot create or activate them. Classic branch-protection endpoints return 403. Do not claim main is protected until the GitHub settings page confirms effective enforcement.

## PR #35 synchronization gate

**Keep #35 open and draft. Do not merge or fast-forward Developer yet.** All of these remain mandatory:

1. Inspect all 350 changed paths, including learning content, added/deleted/renamed files, assets, projects, scripts, workflows and documentation.
2. Confirm canonical `Prayag Gaikwad/` versus legacy nested `Full-Stack-Development/Prayag Gaikwad/` ownership and review all substantive/unique content. Do not blindly copy one tree over the other.
3. Inspect both Windows worktrees, nested repositories/submodules, staged and unstaged changes, untracked/ignored files, local-only commits and remotes.
4. On both PCs, create encrypted Git/ref and full-working-tree backups, copy them to separate independent storage, verify hashes, and restore-test from the independent copies.
5. Activate and verify main branch protection.
6. Obtain independent human review where available; self-authored comments are not independent approval.
7. Re-fetch refs and exact-head checks immediately before any synchronization.

Remote safety refs preserve committed Git objects only; they do not capture uncommitted, untracked, ignored, or local-only work. The helper and [Windows recovery checklist](WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) are documented, but their execution on both PCs and independent restore tests remain unverified.

## Branch retention

No branch is approved for deletion. Keep the 20 non-safety non-primary branches until their unique commits and purpose, active PR/workflow references, and recovery status are reviewed. Keep the 16 safety snapshots until external recovery is verified. Do not delete or rewrite refs for cosmetic cleanup.

## CI and security coverage

The exact main SHA currently has 26/26 completed successful check-run records. This is point-in-time CI evidence only. The nested-tree report is not equality enforcement, and the check inventory does not certify browser QA, local recovery, or security alert status.

The connected integration did not expose complete code-scanning, Dependabot-alert, secret-scanning, push-protection, or account-level security inventories. No zero-alert or complete-security claim is made. Review the repository Security settings and alert pages directly.

## Documentation integrity

This audit was added on 5 December 2026 and records the remote state before the audit-documentation commits. Those documentation commits advance main but do not change the PR #35 head content already assessed at capture time. Re-fetch the main SHA and checks after every subsequent commit; do not treat the captured SHA as perpetually current.

## Remaining owner-side actions

1. Import and verify the main-only ruleset in GitHub Settings.
2. Run the Windows recovery checklist separately on both PCs and retain independent copy plus restore-test evidence.
3. Complete the semantic review of all 350 PR #35 paths and nested-tree differences.
4. Obtain independent review where available.
5. Only then reconsider PR #35 synchronization.
6. Review branch deletion separately after history and recovery validation.
7. Review complete repository/account security-alert inventories directly in GitHub.

This report is a remote-only audit, not a certification that local PCs are synchronized, independently recoverable, that main is protected, or that every security alert is clear.

## Latest documentation-only head update — 5 December 2026

The audit and README/baseline documentation commits advanced `main` after the original audit capture. The latest remote `main` is now `279d7cecd16b568b9bb408ced10c7cd13a45ba72`; `Developer` remains `50702be32d21c0216a45a2647cd6ebca100a9dda`, so the latest compare is **124 ahead / 0 behind**. PR #35 now reports **351 changed files, 40,975 additions and 740 deletions**. New exact-head checks were still running at the post-write verification. The prior 26/26 success inventory belongs to the previous SHA `18dcab8065a0e1662ddad82cb93e7a8705e8c899` and must not be attributed to this latest head.

These changes were audit/README/governance documentation updates only. They do not close any synchronization gate. Main remains unprotected; rulesets collection remains empty; the 38-ref inventory and non-primary retention policy are unchanged. Keep PR #35 open and draft.


### Final post-documentation verification — 5 December 2026

The latest remote `main` captured after the audit-documentation commits is `0f52f3d32aa71e9d3d8b24fe3f9b86de66bc826f`. `Developer` remains `50702be32d21c0216a45a2647cd6ebca100a9dda`; the current comparison is **127 commits ahead / 0 behind**. PR #35 is still open and draft, and its updated scope is **351 files, 40,992 additions, 739 deletions**. The check-run inventory for this latest SHA contains 23 records: **0 completed successes, 0 completed failures, and 23 queued/in progress** at capture. Earlier green results for prior main commits are stale for this head. Branch inventory remains 38; only `Developer` reports protected; rulesets collection remains empty. Do not merge PR #35 or claim current-head CI is green.
