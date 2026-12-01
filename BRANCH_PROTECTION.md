# Branch Protection Baseline

**Live remote status verified: 1 December 2026 (Asia/Kolkata)**

## Current repository state

| Item | Live result |
| --- | --- |
| Default branch | `main` |
| Main commit | `3c0cfed946979c5f5c81b16d929d76d338c9862f` |
| Developer commit | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Main ahead of Developer | 106 commits |
| Developer ahead of main | 0 commits |
| Remote graph | Fast-forward-compatible |
| Main protected flag | `false` |
| Developer protected flag | `true` |
| Repository rulesets | 0 returned |
| PR #35 | Open, draft; 249 changed paths |

The live branch API reports `main` as unprotected and `Developer` as protected. The rulesets collection is empty. The connected GitHub integration cannot read the detailed classic branch-protection payload (HTTP 403) or create/edit branch rulesets. The `protected` flag on Developer does not prove which reviews, status checks, bypass actors, force-push rules, or deletion rules are effective.

## Recommended protection for main

Apply an active repository ruleset targeting exactly `refs/heads/main`:

1. Require changes through pull requests.
2. Require all review conversations to be resolved.
3. Require current, stable status checks. Validate the exact check names against current PRs before adding them as required contexts.
4. Block force pushes and branch deletion.
5. Use no routine bypass actors; if an emergency bypass is required, document and tightly scope it.
6. Dismiss stale approvals after new commits where an approval policy is used.
7. Keep `Developer` protected and independently inspect its effective settings.
8. Arrange genuine independent review for security-sensitive and high-impact changes.

The repository's `.github/CODEOWNERS` currently names only `@prayaggaikwad96`. Do not treat the author's own review as independent. The prepared ruleset deliberately does not require an approval count that a solo maintainer cannot satisfy; it still requires PRs, checks and conversation resolution. Consider requiring at least one independent approval after a qualified second reviewer is available and CODEOWNERS is updated to reflect real ownership.

## Synchronization status

GitHub compare (`Developer` base, `main` head) reports:

- Main: `3c0cfed946979c5f5c81b16d929d76d338c9862f`.
- Developer: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Main is **106 commits ahead** and **0 commits behind**.
- The merge base is the Developer tip. A non-force fast-forward is graph-compatible.
- PR #35 contains **249 changed paths**. The paginated PR file list and per-file patch inventory both returned 249 records.

This verifies remote commit ancestry only. It does not prove that content is semantically correct, that two local worktrees are clean, or that either Windows PC has a restorable independent backup. Keep PR #35 in draft and do not move Developer until all recovery, review and governance gates have evidence.

## PR and exact-head CI snapshot

- [PR #35 — main to Developer](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35): open/draft, 249 changed paths; no independent APPROVED review is recorded.
- [PR #74 — local-only registration demos](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/74): open/draft; 13/13 check runs completed successfully for head `e9c5bd308de8f50cc834f598430f76cdf8c00852`.
- [PR #75 — local-only inquiry forms](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/75): open/draft; 13/13 check runs completed successfully for head `7b9a82ba221d06bd65c08119a5d3457d262ccea7`.
- PR #69, covering Practice pages 15–17, was merged on 30 November 2026.
- The exact current `main` head `3c0cfed946979c5f5c81b16d929d76d338c9862f` has 24/24 completed successful check-run records.

A green CI result is necessary but not sufficient approval. The nested-tree workflow writes a JSON/CSV comparison report but does not fail on substantive content differences. Its success means the report was generated; it does not prove that the trees match. The repository-consistency workflow reports branch divergence but does not synchronize refs.

## Branch inventory and retention

The latest complete branch search returned 32 refs after creating this documentation-refresh branch:

- 2 primary refs: `main` and `Developer`.
- 20 branches with commits not reachable from `main`.
- 10 historical/current `safety/*` snapshots.
- The documentation-refresh branch is included in the 20 unique-history branches; see [PR #76](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/76) for its live head and change count.

The 19 unique-history branches must be preserved for content and ownership review. The 10 safety refs must be retained until independent local backup copies and restore tests are verified. None is approved for deletion by this audit. The branch cleanup workflow is read-only and reports candidates; it does not delete, rewrite or force-update refs.

The unique-history branch set from the last complete comparison was:

| Branch | Commits ahead of main |
| --- | ---: |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 34 |
| `audit/fix-stale-readme-status-2026-11-22` | 2 |
| `audit-remediation-2026-11-30` | 1 |
| `ci/nested-tree-audit-developer-2026-11-15` | 1 |
| `docs/account-wide-github-audit-2026-11-22` | 7 |
| `docs/github-recommendations-2026-10-29` | 3 |
| `docs/live-state-review-2026-11-25` | 1 |
| `docs/protect-default-branch-20261126` | 3 |
| `docs/remote-audit-2026-10-30` | 7 |
| `hardening/github-actions-security-2026-11-15` | 3 |
| `prayaggaikwad96-complete-github-account-audit` | 1 |
| `prayaggaikwad96-patch-1` | 1 |
| `prayaggaikwad96-repository-synchronization-6a0` | 1 |
| `security/bound-zip-manifest-decompression-2026-11-22` | 3 |
| `security/local-only-inquiry-forms-2026-12-01` | 4 |
| `security/local-only-registration-demos-2026-12-01` | 3 |
| `sync/main-to-developer-2026-11-07` | 2 |
| `sync/main-to-developer-2026-11-21-audit` | 2 |
| `test/codepilot-public-github-import` | 1 |

Safety snapshot refs:
- `safety/backup-developer-2026-10-30`
- `safety/backup-developer-pre-sync-2026-12-01`
- `safety/backup-main-2026-10-30`
- `safety/backup-main-current-2026-10-30`
- `safety/backup-main-pre-merge-candidate-2026-10-30`
- `safety/backup-main-pre-pr13-2026-10-30`
- `safety/backup-main-pre-reconcile-2026-10-30`
- `safety/backup-main-pre-sync-2026-12-01`
- `safety/recovery-snapshot-developer-2026-10-31`
- `safety/recovery-snapshot-main-2026-10-31`

## Two-PC recovery verification

The remote refs `safety/backup-main-pre-sync-2026-12-01` and `safety/backup-developer-pre-sync-2026-12-01` preserve the pre-sync commit tips. They are not independent backups of the two Windows worktrees and do not include local uncommitted, ignored, untracked or local-only files.

The backup helper at [scripts/New-WindowsRepositoryBackup.ps1](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/scripts/New-WindowsRepositoryBackup.ps1) records worktree/ref state, creates and verifies bundles (bundle verify, mirror clone and fsck), captures the full worktree into a ZIP including ignored files, verifies extraction, and computes SHA-256 hashes. It has **not** been run on either PC.

Run the procedure in [docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) on each PC before synchronization. Copy each completed backup to a second independent storage location, compare hashes to the manifest, and restore-test from that second copy. Keep backup folders encrypted/private: ignored files may contain .env files, tokens, credentials or personal data. Do not upload backups to GitHub.

## 249-path content and code-review status

The refreshed PR #35 inventory contains 249 changed paths and 249 patch records. Key categories include 185 nested learning pages, 16 practice pages, 19 project paths, four image assets, workflow/Dependabot configuration, documentation, the CodePilot app/tests and the Windows backup helper.

The full path inventory and static patch scan were refreshed remotely. Static review found:
- Form markup with native action/method patterns in nine added/changed locations; registration forms are addressed by PR #74 and Practice 15–17 by merged PR #69.
- Two additional inquiry forms with native POST fallback and one disconnected newsletter POST form; these are addressed separately by PR #75.
- Inline event handlers, scripts and external resources are present in educational samples. These are review targets, not automatic vulnerability findings.
- Seven added `innerHTML` assignment patterns were inspected in affected sample logic; those examined usages use static SVG or hard-coded slider strings, not user-provided values.
- No added `fetch()`, `XMLHttpRequest`, `/api/auth`, `eval()` or obvious embedded secret assignment pattern was found by the targeted added-line scan. This is not a complete secret scan or browser security test.

The nested-tree audit compares **740 relative paths**:
- 156 byte-identical.
- 349 line-ending-only differences.
- 21 substantive text-content differences.
- 5 canonical-only paths.
- 209 nested-only paths.
- 0 binary-different paths.

The 21 substantive differences and 209 nested-only paths require an explicit canonical-versus-nested ownership policy and content review. Do not overwrite one tree with the other or delete educational examples based on the report alone.

## Governance and tooling limitations

The connected GitHub integration cannot configure rulesets/classic branch protection or read the full classic protection payload. Import the prepared [main branch ruleset](docs/github-main-branch-ruleset.json) through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules), then verify it is Active and targets only `refs/heads/main`, with the intended checks and no bypass actors. The prepared instructions are in [docs/BRANCH_PROTECTION_SETUP.md](docs/BRANCH_PROTECTION_SETUP.md).

Remote GitHub access cannot verify:
- Local status, nested repos, local-only commits or uncommitted/ignored files on either PC.
- Independent copied backups and physical restore tests.
- Browser behavior for every educational HTML page.
- The complete alert inventory for code scanning, Dependabot and secret scanning.
- Independent human approval.

## Disposition

Keep PR #35 open and in draft. Preserve both primary branch refs, every unique-history branch, and all recovery refs. Do not merge, fast-forward, force-push, reset, or delete refs until:
1. The main branch ruleset is active and verified.
2. Both PCs have cleanly inspected worktrees and private, independently copied and restore-tested backups.
3. The canonical/nested content ownership policy and substantive differences have been reviewed.
4. PR #74 and PR #75 have exact-head checks, browser/manual validation and independent review.
5. PR #35 receives a fresh full review and required exact-head checks.

A fast-forward-compatible graph and successful CI do not prove local recovery safety or semantic correctness.
