# Live GitHub Repository Audit — 1 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

This is a remote-only GitHub audit. It does not certify either Windows PC's local worktree, independent backup copy, physical restore test, browser behavior, or settings unavailable through the connected GitHub integration.

## Repository and primary refs

- Visibility: public. Default branch: `main`. Repository is not archived.
- Connected account permissions previously verified: admin, maintain, push and pull.
- Current `main`: `3c0cfed946979c5f5c81b16d929d76d338c9862f`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- GitHub compare (`Developer...main`): main is **106 commits ahead and 0 behind**; the merge base is the Developer tip. The remote graph is fast-forward-compatible.
- Branch API: `main protected=false`; `Developer protected=true`.
- Rulesets collection: empty. The classic branch-protection details endpoint is not readable through the connected integration (HTTP 403).
- Exact current main SHA has **24/24 completed successful check-run records**.

Do not infer local synchronization or backup safety from remote ancestry.

## PR #35 — synchronization candidate

[PR #35 — chore(sync): bring Developer up to date with main](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35)

- State: open; draft: yes; head: `main`; base: `Developer`.
- GitHub reports 249 changed files. The paginated changed-file list and per-file patch inventory both returned 249.
- Main is 106 commits ahead; Developer is 0 ahead.
- No independent APPROVED review is recorded. Existing review submissions are owner-authored COMMENTED reviews.
- The 249-path diff is not approved for merge or fast-forward until content, governance and both-PC recovery gates are complete.

### 249-path inventory

The changed paths include:
- 185 nested CSS learning pages.
- 16 practice pages.
- 19 project paths.
- 4 image assets.
- 7 root workflow/Dependabot configuration files.
- 1 nested workflow.
- 14 documentation/governance files.
- 3 other application/script/config paths.

The file-type inventory contains 209 HTML, 8 YAML, 13 Markdown, 5 text, 5 CSS, 1 JavaScript, 1 JSON, 2 Python, 1 PowerShell and 4 image files.

A static scan of added patch lines identified HTML form action/method patterns, inline event handlers, scripts, external resource references and some `innerHTML` assignments. These are review targets, not automatically vulnerabilities. The inspected SVG toggle and slide-tagline examples use fixed static markup rather than user-controlled content. The targeted scan did not find added `fetch()`, `XMLHttpRequest`, `/api/auth`, `eval()` or an obvious embedded secret assignment; this is not a complete secret scan.

### Specific educational form findings

- Practice pages 12–14: draft PR #74 removes native POST behavior and makes registration demonstrations explicitly local-only.
- Practice pages 15–17: PR #69 was merged on 30 November 2026; the pages use local-only validation rather than claiming real authentication.
- Learning page 443 (Van Gogh inquiry): native POST fallback could submit contact data if JavaScript failed. PR #75 removes the native action, adds a local-only warning, disables submit until the handler is registered, prevents default and resets the form.
- Learning page 452 (Tesla laboratory inquiry): native POST fallback included a “Lab Access Passphrase” field; the local handler originally retained the value. PR #75 removes native submission, warns not to enter real passwords, disables submit until handler registration, prevents default, resets and refreshes the strength indicator.
- Intermediate Email Newsletter example: it had an unconnected native POST form and no newsletter handler, plus a machine-specific Windows stylesheet path. PR #75 makes subscription inert/disabled, adds an offline-demo notice, fixes the relative stylesheet path and normalizes the form document head.

These PR #75 edits passed static source checks. They are not production authentication, inquiry delivery or newsletter subscription implementations.

### Exact-head PR checks

- PR #74 head `e9c5bd308de8f50cc834f598430f76cdf8c00852`: 13/13 checks completed successfully.
- PR #75 head `7b9a82ba221d06bd65c08119a5d3457d262ccea7`: 13/13 checks completed successfully.
- PR #35 remains draft. CI success does not replace independent review or local restore evidence.

### Nested learning-tree comparison

The nested-tree workflow compares canonical `Prayag Gaikwad/` and nested `Full-Stack-Development/Prayag Gaikwad/` paths and generates JSON/CSV artifacts.

The last retrieved comparison contained **740 relative paths**:

| Result | Files |
| --- | ---: |
| Byte-identical | 156 |
| Line-ending-only differences | 349 |
| Substantive text differences | 21 |
| Canonical-only | 5 |
| Nested-only | 209 |
| Binary-different | 0 |

The 21 substantive differences and 209 nested-only paths require an explicit source-of-truth/ownership policy and content review. The workflow does not fail merely because substantive differences exist. A green result proves report generation, not tree equivalence. Do not overwrite either directory or delete example files based only on this artifact.

## Branch inventory and preservation

The complete branch search returned **32 refs** after creation of the documentation-refresh branch:

- 2 primary branches: `main`, `Developer`.
- 20 branches with commits not reachable from `main` (including this documentation-refresh branch).
- 10 safety/recovery snapshot refs.
- This documentation-refresh branch is included in the 20 unique-history branches and currently has two commits not reachable from `main`.

### Branches with unique history relative to main

| Branch | Ahead commits | Status / disposition |
| --- | ---: | --- |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 34 | Preserve; archived CodePilot history |
| `audit/fix-stale-readme-status-2026-11-22` | 2 | Preserve pending review |
| `audit-remediation-2026-11-30` | 1 | Preserve pending review |
| `ci/nested-tree-audit-developer-2026-11-15` | 1 | Preserve pending workflow review |
| `docs/account-wide-github-audit-2026-11-22` | 7 | Preserve audit work |
| `docs/github-recommendations-2026-10-29` | 3 | Preserve documentation |
| `docs/live-state-review-2026-11-25` | 1 | Preserve pending review |
| `docs/protect-default-branch-20261126` | 3 | Preserve pending governance review |
| `docs/remote-audit-2026-10-30` | 7 | Preserve audit work |
| `docs/refresh-live-audit-2026-12-01` | 2 | PR #76; documentation refresh pending review |
| `hardening/github-actions-security-2026-11-15` | 3 | Preserve pending workflow review |
| `prayaggaikwad96-complete-github-account-audit` | 1 | Preserve pending review |
| `prayaggaikwad96-patch-1` | 1 | Preserve distinct tree state |
| `prayaggaikwad96-repository-synchronization-6a0` | 1 | Preserve pending review |
| `security/bound-zip-manifest-decompression-2026-11-22` | 3 | Preserve pending security review |
| `security/local-only-inquiry-forms-2026-12-01` | 4 | PR #75; preserve pending review |
| `security/local-only-registration-demos-2026-12-01` | 3 | PR #74; preserve pending review |
| `sync/main-to-developer-2026-11-07` | 2 | Preserve pending content review |
| `sync/main-to-developer-2026-11-21-audit` | 2 | Preserve pending content review |
| `test/codepilot-public-github-import` | 1 | Preserve pending test review |

### Safety and recovery refs

The 10 snapshot branches are:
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

Relative to current main, all ten have zero branch-only commits; the current main pre-sync snapshot is identical to main, while the other snapshots are historical ancestors. Retain them until independent local backup copies and restore tests are proven. This audit does not authorize deleting any of the 19 unique-history refs or the 10 snapshots.

## Remote recovery refs and two-PC backup procedure

Fresh remote refs created earlier preserve:
- `safety/backup-main-pre-sync-2026-12-01` -> `3c0cfed946979c5f5c81b16d929d76d338c9862f`.
- `safety/backup-developer-pre-sync-2026-12-01` -> `50702be32d21c0216a45a2647cd6ebca100a9dda`.

These are GitHub refs only; they do not capture either PC's uncommitted, ignored, untracked, nested-repository or local-only data.

The reviewed helper is [scripts/New-WindowsRepositoryBackup.ps1](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/scripts/New-WindowsRepositoryBackup.ps1). It records Git state, creates Git bundles and verifies them with `git bundle verify`, mirror clone and `git fsck`; it copies working-tree files (including ignored files) to ZIP and tests extraction; it hashes backup outputs. It has not been run on either PC.

Follow [docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md](WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) separately on each PC, before pulling/syncing. Copy each output folder to second independent storage, validate hashes against its manifest, and perform a restore test from that second copy. Backup contents may include secrets or personal data; keep them encrypted/private and never commit or upload them.

## Workflow, application and security review

- Root workflow permissions default to read-only; CodeQL scopes `security-events: write` to its analysis job. Third-party Actions are pinned to full commit SHAs; checkout uses `persist-credentials: false`.
- The branch cleanup workflow is read-only and does not delete or rewrite refs.
- The repository-consistency workflow reports main/Developer divergence but does not synchronize them.
- The nested-tree audit generates reports but does not enforce equality or fail on substantive differences.
- CodePilot includes ZIP entry-count preflight, ZIP64/multidisk rejection, bounded decompression/CRC checks, path validation, file limits and tests. Exact-head CI passed; an independent fuzz/penetration test campaign was not performed.
- The backup helper is statically reviewed but unexecuted on the two local machines.
- The connected integration cannot inspect complete code-scanning, Dependabot or secret-scanning alert inventories.

## Protection and governance

- Main is unprotected; Developer has only a true protected flag observed. Effective detailed settings remain unverified.
- No repository rulesets currently exist.
- `.github/CODEOWNERS` names only the repository owner. Owner-authored COMMENTED reviews are not independent approvals.
- A main-only ruleset template exists at [docs/github-main-branch-ruleset.json](github-main-branch-ruleset.json); setup steps are in [docs/BRANCH_PROTECTION_SETUP.md](BRANCH_PROTECTION_SETUP.md). The connected integration has no branch-protection/ruleset write capability. Import and verify through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Do not describe main as protected until GitHub visibly reports an active ruleset.

## Disposition

Keep PR #35 open and in draft. Preserve all branches and remote recovery refs. Do not merge, fast-forward Developer, force-push, reset, or delete branches until:
1. Main protection/ruleset is active and verified.
2. Both PCs have inspected worktrees and independent encrypted copies with successful restore tests.
3. The canonical/nested source-of-truth policy and 21 substantive tree differences are reviewed.
4. PRs #74 and #75 pass final checks, browser/manual checks and independent review.
5. PR #35 receives independent review and exact-head CI is rechecked.

The remote graph is fast-forward-compatible, but synchronization safety has not been established.
