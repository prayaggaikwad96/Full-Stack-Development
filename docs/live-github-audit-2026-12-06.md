# Live GitHub Repository Audit — 6 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Executive status

This is a remote-only audit. The default branch is healthy by current CI evidence, but the repository is **not fully synchronized or fully protected**. Do not describe the two learning trees or the two Windows worktrees as synchronized.

| Area | Verified state |
|---|---|
| Default branch | `main` |
| Current `main` SHA | `05df184f77414f7045cce0fc094f7902754ed3d2` |
| Current `Developer` SHA | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Remote branch graph | `main` is 132 commits ahead; `Developer` is 0 commits ahead |
| Exact current-main check runs | 26/26 completed successfully |
| Push-triggered workflows | 5/5 successful |
| PR-triggered workflows for the current main head | 6/6 successful |
| PR #35 | Open, draft, 350 files; GitHub reported its merge state as `blocked` when checked ready-for-review |
| Main protection | `protected=false` |
| Active repository rulesets | 0 returned |
| Developer protection | `protected=true`; 10 required status-check contexts visible |
| Branch inventory | 39 refs: 2 primary, 20 other non-primary, 17 safety snapshots |
| Learning-tree comparison | 822 relative paths compared; 32 content differences and 296 one-sided paths |

CI success is commit-specific. It does not prove semantic correctness of every learning example, local backup safety, or complete security-alert clearance.

## Branch synchronization

Current remote comparison (`Developer` base, `main` head):

- **132 commits ahead / 0 behind**.
- No commits unique to the current `Developer` ref were found by this comparison.
- The comparison shows graph ancestry only; it does not inspect either Windows worktree or local-only files.

PR [#35 — main to Developer](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) contains **350 changed files, 40,896 additions, and 739 deletions**. Its exact head is the current `main` SHA. All 26 check-run records on that head passed, and all six PR-triggered workflow runs completed successfully. The protected `Developer` branch exposes ten required contexts; all ten are present on the exact head.

There are no inline review threads. The review history returned six owner-authored `COMMENTED` reviews, not independent `APPROVED` reviews. When PR #35 was temporarily changed to ready-for-review, GitHub returned `mergeable=true` but `mergeable_state=blocked`. The PR was returned to draft and was not merged. The exact blocking protection rule is not exposed through the connected integration. Do not bypass it.

## Branch retention audit

Every non-safety, non-primary branch below has branch-only commits relative to current `main`. Preserve each until its unique commits, purpose, open PR/workflow references, and recoverability are reviewed. Counts are from `main...branch` comparisons (ahead = branch-only commits; behind = commits only on main).

| Branch | Branch-only commits | Main-only commits |
|---|---:|---:|
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 34 | 420 |
| `audit/fix-stale-readme-status-2026-11-22` | 2 | 60 |
| `audit-remediation-2026-11-30` | 1 | 44 |
| `ci/nested-tree-audit-developer-2026-11-15` | 1 | 81 |
| `docs/account-wide-github-audit-2026-11-22` | 7 | 54 |
| `docs/github-recommendations-2026-10-29` | 3 | 489 |
| `docs/live-github-audit-2026-12-03` | 19 | 20 |
| `docs/live-state-review-2026-11-25` | 1 | 50 |
| `docs/protect-default-branch-20261126` | 3 | 44 |
| `docs/refresh-live-github-audit-2026-12-04` | 12 | 19 |
| `docs/refresh-live-repository-status-2026-12-04` | 1 | 19 |
| `docs/remote-audit-2026-10-30` | 7 | 422 |
| `hardening/github-actions-security-2026-11-15` | 3 | 82 |
| `prayaggaikwad96-complete-github-account-audit` | 1 | 137 |
| `prayaggaikwad96-patch-1` | 1 | 132 |
| `prayaggaikwad96-repository-synchronization-6a0` | 1 | 119 |
| `security/bound-zip-manifest-decompression-2026-11-22` | 3 | 60 |
| `sync/main-to-developer-2026-11-07` | 2 | 117 |
| `sync/main-to-developer-2026-11-21-audit` | 2 | 60 |
| `test/codepilot-public-github-import` | 1 | 126 |

The 17 `safety/*` refs have no branch-only commits relative to `main` and are behind it. They are retained as named recovery points until independent backup copies and restore tests are verified:

| Safety ref | Main-only commits |
|---|---:|
| `safety/backup-developer-2026-10-30` | 201 |
| `safety/backup-developer-pre-sync-2026-12-01` | 132 |
| `safety/backup-developer-pre-sync-2026-12-04` | 132 |
| `safety/backup-main-2026-10-30` | 430 |
| `safety/backup-main-2026-12-05-before-remediation` | 2 |
| `safety/backup-main-current-2026-10-30` | 420 |
| `safety/backup-main-pre-merge-candidate-2026-10-30` | 423 |
| `safety/backup-main-pre-pr13-2026-10-30` | 422 |
| `safety/backup-main-pre-reconcile-2026-10-30` | 425 |
| `safety/backup-main-pre-sync-2026-12-01` | 26 |
| `safety/backup-main-pre-sync-2026-12-04` | 18 |
| `safety/recovery-snapshot-developer-2026-10-31` | 200 |
| `safety/recovery-snapshot-main-2026-10-31` | 409 |
| `safety/snapshot-developer-pre-sync-2026-12-03` | 132 |
| `safety/snapshot-main-post-form-security-2026-12-03` | 21 |
| `safety/snapshot-main-pre-sync-2026-12-03` | 23 |
| `safety/snapshot-main-pre-sync-final-2026-12-03` | 20 |

**No branch is approved for deletion by this audit.** A branch being behind `main` does not prove its snapshot is redundant for disaster recovery. Remote safety refs preserve committed Git objects only, not uncommitted, untracked, ignored, or local-only files.

## Canonical versus nested learning trees

The successful nested-tree workflow produced artifact [nested-tree-normalized-comparison](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/47680176579). Its report compared the canonical root `Prayag Gaikwad/` with legacy `Full-Stack-Development/Prayag Gaikwad/`:

| Comparison result | Files |
|---|---:|
| Identical | 145 |
| Line-ending-only differences | 349 |
| Content differs | 32 |
| Binary differs | 0 |
| Canonical-only | 5 |
| Nested-only | 291 |
| **Total relative paths** | **822** |

The workflow normalizes CRLF/CR to LF for UTF-8 text before the line-ending-only classification. The 32 content-different files require deliberate review. The 291 nested-only and 5 canonical-only paths show that the trees have different file inventories. The green check means the report was generated and uploaded; it does **not** mean the trees are equal.

Do not bulk-copy one tree over the other. Review content, path intent, and project dependencies first. Keep `Prayag Gaikwad/` as the documented canonical path for new work unless a deliberate migration plan is approved.

## Branch protection and repository settings

- The live `main` branch API returns `protected=false`.
- The repository rulesets collection returns an empty list.
- `docs/github-main-branch-ruleset.json` is an import template, not an active ruleset. It targets exactly `refs/heads/main` and includes 12 required contexts.
- The `Developer` branch API returns `protected=true` and exposes ten required contexts: `Verify repository invariants`, `CodeQL analysis`, and the eight Python/Node matrix combinations.
- Detailed classic protection settings for both branches could not be retrieved through the connected integration (HTTP 403). Verify the effective review, bypass, force-push, deletion, and strictness settings directly in GitHub.

Import and verify the main ruleset in [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Confirm exact check names, target only `refs/heads/main`, enable enforcement, require pull requests, resolved conversations and strict required checks, and block branch deletion and non-fast-forward updates. The prepared configuration requires zero approvals because the CODEOWNERS file identifies only the repository owner; obtain independent human review where available.

## CI, dependencies, and workflow hygiene

Verified current-main workflow runs at SHA `05df184f77414f7045cce0fc094f7902754ed3d2`:

- Push-triggered: CodePilot tests, root gitignore validation, repository consistency audit, local-only form demo safety, and CodeQL — all succeeded.
- Pull-request-triggered: CodePilot tests, root gitignore validation, local-only form demo safety, nested-tree audit, repository consistency audit, and CodeQL — all succeeded.
- The exact-head check-runs API returned 26/26 completed successes.

The current workflows use read-only `contents` permissions where applicable and pin third-party actions to commit SHAs. The branch cleanup workflow is **audit-only**; it reports candidates and does not delete or rewrite refs. Dependabot currently monitors GitHub Actions weekly; add other ecosystems only when corresponding package manifests/lockfiles exist.

A root `.gitignore` rule used double quotes around a directory path with spaces. A controlled `git check-ignore` test confirmed that the quoted pattern did not match the intended path; a backslash-escaped, root-anchored pattern does match. PR #88 merged the correction to `/Prayag\\ Gaikwad\\ HTML/HTML/HTML\\ Videos/` and added a regression assertion in `.github/workflows/gitignore-check.yml`. The merged main commit is `2ab76eca7d954616dc9dc84f544c0c936817c7c9`.

The repository has a `SECURITY.md`, a CODEOWNERS file, and a local-only form-demo safety workflow. However, complete repository security-alert inventories and account-wide security state were not available through this integration. No zero-alert or fully-secured claim is made. Review CodeQL, Dependabot, secret-scanning, push-protection, and account security pages directly.

## Windows recovery and local synchronization

The backup helper `scripts/New-WindowsRepositoryBackup.ps1` and [Windows recovery checklist](WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) are present. The script records Git state, makes bundles for root/nested repositories, creates a working-tree ZIP including ignored files, and performs local bundle/archive verification. The ZIP may contain credentials or personal data, so store it encrypted and never upload it to GitHub.

The script has **not** been run on either Windows PC in this audit. Independent second copies, SHA-256 verification after copying, and restore tests from those copies are unverified. This audit cannot inspect either local working tree, nested repo state, local-only commits, untracked files, ignored secrets, or actual remotes.

## Required owner-side completion

1. Activate and verify the prepared ruleset for `main`.
2. Inspect Developer's complete effective branch-protection settings and the reason GitHub reports PR #35 as blocked.
3. Review the 32 content-different paths and the 291 nested-only / 5 canonical-only paths; do not bulk-copy.
4. Run the backup checklist separately on both PCs, copy backups to independent encrypted storage, verify hashes, and restore-test from the independent copies.
5. Review complete repository and account security-alert inventories and enable applicable protections.
6. Obtain any required independent approval for PR #35.
7. Re-fetch both branch heads, the complete PR diff, and exact-head checks before considering remote synchronization.
8. After remote approval, synchronize each local worktree only after its own backup and status review.

This report is a point-in-time remote audit, not a certification that the repository is completely synchronized, all learning content is semantically correct, either PC is backed up, or security alerts are absent.


## Post-merge verification — 6 December 2026

After this audit snapshot, PR [#88](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/88) was squash-merged into `main` as `2ab76eca7d954616dc9dc84f544c0c936817c7c9`. Its exact-head checks passed 14/14 before merge. The corrected ignore rule and regression assertion are present on `main`.

At post-merge recheck:

- Current `main`: `2ab76eca7d954616dc9dc84f544c0c936817c7c9`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Compare: `main` **133 ahead / 0 behind**.
- Current-main check-runs: **25 completed successes, 1 CodeQL analysis still in progress**, with no completed failure records at capture.
- PR #35 remains open and draft; its latest scope is 352 files (41,051 additions, 740 deletions). GitHub continues to report its merge state as `blocked` when evaluated.
- Branch inventory remains 39 refs. Main remains unprotected and the repository rulesets collection is empty.

This is a post-merge point-in-time check. Re-fetch exact refs and check runs before relying on these values in a future change.


## Follow-up branch cleanup recheck — 6 December 2026

This recheck was performed after PR #88 and PR #89 were merged.

### Current remote state

- Current `main`: `4f274a451143bf27ee9142cc320934de8ebcb832`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Graph comparison: `main` **134 commits ahead / 0 behind**.
- Exact-main check-run snapshot: **20 of 24 completed successfully; 4 still in progress; 0 completed failures** at capture.
- PR #35 remains open and draft; 352 changed files, 41,067 additions, 740 deletions. GitHub reports `mergeable_state=blocked`.
- Branch inventory: **39 refs** — 2 primary, 20 non-safety secondary, and 17 safety snapshots.
- Main remains `protected=false`; repository rulesets collection remains empty.
- Developer remains `protected=true` with ten visible required contexts.

### Branch deletion decision

**No remaining branch was certified safe for deletion in this pass.** A fresh compare of every non-safety secondary ref found branch-only commits on every branch:

| Secondary branch | Branch-only commits | Main-only commits |
|---|---:|---:|
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 34 | 422 |
| `audit/fix-stale-readme-status-2026-11-22` | 2 | 62 |
| `audit-remediation-2026-11-30` | 1 | 46 |
| `ci/nested-tree-audit-developer-2026-11-15` | 1 | 83 |
| `docs/account-wide-github-audit-2026-11-22` | 7 | 56 |
| `docs/github-recommendations-2026-10-29` | 3 | 491 |
| `docs/live-github-audit-2026-12-03` | 19 | 22 |
| `docs/live-state-review-2026-11-25` | 1 | 52 |
| `docs/protect-default-branch-20261126` | 3 | 46 |
| `docs/refresh-live-github-audit-2026-12-04` | 12 | 21 |
| `docs/refresh-live-repository-status-2026-12-04` | 1 | 21 |
| `docs/remote-audit-2026-10-30` | 7 | 424 |
| `hardening/github-actions-security-2026-11-15` | 3 | 84 |
| `prayaggaikwad96-complete-github-account-audit` | 1 | 139 |
| `prayaggaikwad96-patch-1` | 1 | 134 |
| `prayaggaikwad96-repository-synchronization-6a0` | 1 | 121 |
| `security/bound-zip-manifest-decompression-2026-11-22` | 3 | 62 |
| `sync/main-to-developer-2026-11-07` | 2 | 119 |
| `sync/main-to-developer-2026-11-21-audit` | 2 | 62 |
| `test/codepilot-public-github-import` | 1 | 128 |

The unique diffs include archived CodePilot project history, learning exercises, governance and security documentation, workflow hardening, ZIP-import security changes, and a public GitHub import regression test. Some appear superseded or historical, but their unique content has not been fully reconciled file-by-file, so they are retained. In particular, `prayaggaikwad96-patch-1` contains a large deletion-only canonical learning-tree change and `prayaggaikwad96-repository-synchronization-6a0` contains a large set of canonical learning additions; neither is safe to remove based solely on age or name.

The 17 `safety/*` refs each have zero branch-only commits relative to current main. They are behind current main by the following counts and remain retained as recovery snapshots pending independently verified external backups and restore tests:

| Safety ref | Commits behind main |
|---|---:|
| `safety/backup-developer-2026-10-30` | 203 |
| `safety/backup-developer-pre-sync-2026-12-01` | 134 |
| `safety/backup-developer-pre-sync-2026-12-04` | 134 |
| `safety/backup-main-2026-10-30` | 432 |
| `safety/backup-main-2026-12-05-before-remediation` | 4 |
| `safety/backup-main-current-2026-10-30` | 422 |
| `safety/backup-main-pre-merge-candidate-2026-10-30` | 425 |
| `safety/backup-main-pre-pr13-2026-10-30` | 424 |
| `safety/backup-main-pre-reconcile-2026-10-30` | 427 |
| `safety/backup-main-pre-sync-2026-12-01` | 28 |
| `safety/backup-main-pre-sync-2026-12-04` | 20 |
| `safety/recovery-snapshot-developer-2026-10-31` | 202 |
| `safety/recovery-snapshot-main-2026-10-31` | 411 |
| `safety/snapshot-developer-pre-sync-2026-12-03` | 134 |
| `safety/snapshot-main-post-form-security-2026-12-03` | 23 |
| `safety/snapshot-main-pre-sync-2026-12-03` | 25 |
| `safety/snapshot-main-pre-sync-final-2026-12-03` | 22 |

### Successfully cleaned up

GitHub automatically removed the merged source branches for PR #88 (`docs/live-repository-audit-2026-12-06`) and PR #89 (`docs/post-merge-audit-reconciliation-2026-12-06`). Both refs were verified absent after merge. The repository now has one open PR, #35.

No further branch refs, tags, learning files, workflow files, or backup artifacts were deleted. The connected GitHub integration exposes no branch-ref deletion or artifact-deletion action, and the repository branch-cleanup workflow is deliberately audit-only. Do not replace it with automatic deletion while branches contain unique commits and external recovery remains unverified.

### What remains owner-side

1. Activate and verify the main ruleset in GitHub Settings.
2. Inspect the exact Developer rule that blocks PR #35 and obtain any required independent approval.
3. Complete file-by-file semantic review before classifying unique branches as superseded.
4. Run independent encrypted backup and restore tests on both Windows PCs before considering deletion of safety refs.
5. Review the full repository and account security-alert inventories directly in GitHub.

This cleanup recheck is remote-only. It does not certify either local Windows worktree or backup, and it does not claim that the two learning trees are synchronized.


## Final cleanup recheck — 6 December 2026

### Current verified state

- Current `main`: `e59678daf47dec2d8484ad3a5c9d7fe7eda08968`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Remote comparison: `main` **135 commits ahead / 0 behind**.
- Exact current-main check-runs: **26/26 completed successfully**.
- PR #35: open, draft, 352 changed files, 41,150 additions, 740 deletions. GitHub currently returns `mergeable=true` but `mergeable_state=blocked`.
- PR #35 review history: six submissions from the repository owner, all `COMMENTED` (not `APPROVED`); zero inline review threads. Do not treat these comments as independent approval.
- Main branch API: `protected=false`; active repository rulesets: zero.
- Developer branch API: `protected=true` with ten visible required check contexts.
- Branch inventory: **39 refs** — 2 primary, 20 non-safety secondary branches, 17 safety snapshots.
- Open pull requests: PR #35 only.
- Open tracking issues: #66, #64, #53, #37, #35 and #28. Issues #54 and #56 are closed as duplicates of #53; issue #65 is closed as superseded by #66/#64/#37. These closures preserve their histories and cross-reference active trackers.
- Repository tags: zero. Releases: zero.
- GitHub Actions artifacts endpoint reported 166 artifacts at capture. The connector does not expose an artifact-deletion action; no workflow artifact was deleted.

### Duplicate recovery-ref pointer group

The following three branch names all resolve to the exact same commit as the protected `Developer` branch:

`50702be32d21c0216a45a2647cd6ebca100a9dda`

- `safety/backup-developer-pre-sync-2026-12-01`
- `safety/snapshot-developer-pre-sync-2026-12-03`
- `safety/backup-developer-pre-sync-2026-12-04`

All three refs are unprotected and none is the head of an open or closed pull request. The commit remains reachable through `Developer`; retaining the December 4 label preserves one named recovery pointer. The December 1 and December 3 labels are redundant as commit pointers, but deleting them would discard historical naming/provenance. They are identified as optional manual cleanup candidates, not deleted here, because the connected GitHub toolset has no branch-ref deletion action. The exact branch names can be removed through the GitHub Branches UI if the owner chooses to discard those labels.

### Deletion disposition

- Merged PR source branches for #88, #89 and #90 were automatically deleted by GitHub and verified absent.
- No other non-safety secondary branch was deleted: all 20 still have branch-only commits relative to current main. Their unique commits include learning materials, archived CodePilot history, workflow hardening, security fixes/tests and historical audit evidence.
- No safety branch was deleted. External independent backups and restore tests are still unverified, so timestamped recovery pointers remain valuable.
- No releases or tags existed to remove.
- No workflow artifact was deleted; the integration does not expose artifact deletion.
- The branch-cleanup workflow remains audit-only. It is not safe to introduce automatic ref deletion while unique commits and recovery evidence remain unresolved.

### Remaining blockers

1. Activate and verify the main branch ruleset in GitHub Settings; the current main branch is still unprotected.
2. Inspect Developer's complete effective protection configuration and the exact rule blocking PR #35.
3. Obtain a genuine independent approval if required. The PR's six owner-authored `COMMENTED` reviews are not approvals.
4. Review PR #35's 352-file content diff and the known canonical/nested learning-tree differences.
5. Run independent encrypted backups, hash verification and restore tests on both Windows PCs.
6. Verify complete repository/account security-alert inventories directly in GitHub.

This is the latest remote-only state at the capture time. All current-main checks passing does not establish local working-tree synchronization, semantic equivalence, backup restorability, or zero security alerts.


## Current comparison tables — latest main SHA e59678daf47dec2d8484ad3a5c9d7fe7eda08968

These branch comparisons were re-run against the current main commit on 6 December 2026. `ahead` is commits unique to the named branch; `behind` is commits unique to current main.

### Non-safety secondary refs

| Branch | Ahead | Behind |
|---|---:|---:|
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 34 | 424 |
| `audit/fix-stale-readme-status-2026-11-22` | 2 | 64 |
| `audit-remediation-2026-11-30` | 1 | 48 |
| `ci/nested-tree-audit-developer-2026-11-15` | 1 | 85 |
| `docs/account-wide-github-audit-2026-11-22` | 7 | 58 |
| `docs/github-recommendations-2026-10-29` | 3 | 493 |
| `docs/live-github-audit-2026-12-03` | 19 | 24 |
| `docs/live-state-review-2026-11-25` | 1 | 54 |
| `docs/protect-default-branch-20261126` | 3 | 48 |
| `docs/refresh-live-github-audit-2026-12-04` | 12 | 23 |
| `docs/refresh-live-repository-status-2026-12-04` | 1 | 23 |
| `docs/remote-audit-2026-10-30` | 7 | 426 |
| `hardening/github-actions-security-2026-11-15` | 3 | 86 |
| `prayaggaikwad96-complete-github-account-audit` | 1 | 141 |
| `prayaggaikwad96-patch-1` | 1 | 136 |
| `prayaggaikwad96-repository-synchronization-6a0` | 1 | 123 |
| `security/bound-zip-manifest-decompression-2026-11-22` | 3 | 64 |
| `sync/main-to-developer-2026-11-07` | 2 | 121 |
| `sync/main-to-developer-2026-11-21-audit` | 2 | 64 |
| `test/codepilot-public-github-import` | 1 | 130 |

### Safety snapshots

| Safety ref | Ahead | Behind |
|---|---:|---:|
| `safety/backup-developer-2026-10-30` | 0 | 205 |
| `safety/backup-developer-pre-sync-2026-12-01` | 0 | 136 |
| `safety/backup-developer-pre-sync-2026-12-04` | 0 | 136 |
| `safety/backup-main-2026-10-30` | 0 | 434 |
| `safety/backup-main-2026-12-05-before-remediation` | 0 | 6 |
| `safety/backup-main-current-2026-10-30` | 0 | 424 |
| `safety/backup-main-pre-merge-candidate-2026-10-30` | 0 | 427 |
| `safety/backup-main-pre-pr13-2026-10-30` | 0 | 426 |
| `safety/backup-main-pre-reconcile-2026-10-30` | 0 | 429 |
| `safety/backup-main-pre-sync-2026-12-01` | 0 | 30 |
| `safety/backup-main-pre-sync-2026-12-04` | 0 | 22 |
| `safety/recovery-snapshot-developer-2026-10-31` | 0 | 204 |
| `safety/recovery-snapshot-main-2026-10-31` | 0 | 413 |
| `safety/snapshot-developer-pre-sync-2026-12-03` | 0 | 136 |
| `safety/snapshot-main-post-form-security-2026-12-03` | 0 | 25 |
| `safety/snapshot-main-pre-sync-2026-12-03` | 0 | 27 |
| `safety/snapshot-main-pre-sync-final-2026-12-03` | 0 | 24 |

All branch-only commit counts above were re-queried against the same current main SHA. The three recovery refs sharing Developer's exact head remain duplicate names, not additional commit content. No other branch-tip duplicates were found by the complete branch-head scan.


## Post-PR #91 latest verification — 6 December 2026

- Current `main`: `3fed3963188553ec3bbfe2333730c4cb20656c97` (PR #91 squash merge).
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Graph comparison: `main` **136 commits ahead / 0 behind**.
- Exact-main check-runs: **26/26 completed successfully**, zero pending and zero failures.
- PR #35: open, draft, merge state `blocked`; 352 changed files, 41,255 additions, 740 deletions. Its six submitted reviews remain owner-authored `COMMENTED` reviews, not formal approvals; there are no inline review threads.
- Branch inventory remains 39 refs: 2 primary, 20 non-safety secondary, 17 safety refs. All 20 secondary branches still have branch-only commits; all 17 safety refs have zero branch-only commits. The comparison tables above are refreshed to this current main head.
- The three duplicate safety-ref names remain exactly the same commit as Developer: `safety/backup-developer-pre-sync-2026-12-01`, `safety/snapshot-developer-pre-sync-2026-12-03`, `safety/backup-developer-pre-sync-2026-12-04`. The two earlier names can be manually removed if their historical labels are no longer needed; the integration cannot delete refs.
- PR #91 merged as documentation-only. The repository has `delete_branch_on_merge=true`; its source branch is absent from the current 39-branch inventory.
- No active rulesets, tags, releases or expired Actions artifacts were found. Actions artifact endpoint reported 168 artifacts; keep them until normal retention expiry because no delete operation is exposed.
- Main remains unprotected. Developer reports protected with ten visible required check contexts. Complete effective settings and security-alert inventories remain owner-side verification tasks.
- Both Windows worktrees, external independent backups and restore tests remain unverified. This is a remote-only audit and does not certify local synchronization.

