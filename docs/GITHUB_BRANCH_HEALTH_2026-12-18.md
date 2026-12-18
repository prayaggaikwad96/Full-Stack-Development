# GitHub branch health snapshot — 18 December 2026

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Default branch:** `main`  
**Audit timestamp:** 18 December 2026  
**Scope:** This repository only. This is a remote GitHub snapshot; it does not inspect local worktrees or external backups.

> The branch SHAs and ahead/behind counts below are the baseline captured immediately before this documentation-only distribution. Each secondary branch receiving this file gains one new documentation commit afterward. No application source, project learning content, workflow, dependency, or branch history is rewritten.

## Primary branch state

| Ref | Baseline commit | Protected summary | Relationship |
|---|---|---|---|
| `main` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | true | Default branch |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | true | Identical to main |

GitHub's commit comparison reports 0 commits ahead and 0 behind. Uppercase `Developer` is absent; keep the lowercase spelling.

## Complete branch inventory

Ahead/behind values compare each secondary branch with current `main`. A positive ahead count means the branch contains commits not reachable from `main`; it is not a claim that those commits should be merged.

| Branch | Baseline head SHA | Ahead | Behind | Retention decision |
|---|---|---:|---:|---|
| `main` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | 0 | 0 | Retain; default |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | 0 | 0 | Retain; primary development branch |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | `6c68a09756d30a004f2519dab06c9da7494005c8` | 36 | 464 | Preserve unique CodePilot/recovery history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | `fbe59a18279d2f24cdbdd27ce53eb3d47e7ea047` | 1 | 9 | Superseded update, but retain pending backup and content review |
| `docs/live-github-audit-2026-12-07` | `360007b0eeac7aa187a04d2b42ec9328ffb1cdb3` | 2 | 38 | Preserve historical audit commits |
| `docs/live-github-audit-2026-12-12` | `32b24c1c1faead9cd734056cf4f59863b200ee1f` | 2 | 12 | Preserve dated audit history |
| `docs/live-github-audit-2026-12-18` | `3c073107930134b73da58b3fb797554071ecdf13` | 7 | 0 | Active draft PR #119; retain through review |
| `docs/repository-status-2026-12-10` | `fad1061f65ce65d0be728f1d57ebfbc2ab550057` | 6 | 26 | Preserve unique governance documentation |
| `fix/form-demo-safety-script-path-2026-12-12` | `5ffc5945834a2cc02502208da4a1de7ccd291493` | 3 | 13 | Superseded implementation, but retain pending backup and content review |

Every non-primary branch has at least one commit not reachable from `main`. No secondary branch is proven safe to delete by ancestry. The Dependabot and form-safety branches are superseded in purpose, but their unique commits still need a content-level retention decision and a verified independent backup before any deletion.

The archive and dated documentation refs are historical/recovery records. Do not delete them merely because they are behind `main`.

## Pull requests, issues, and CI

- One open pull request was returned: [#119](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/119), a draft documentation audit targeting `main`.
- PR #119's exact baseline head `3c073107930134b73da58b3fb797554071ecdf13` had 14/14 check-run records completed successfully, including CodeQL, CodePilot tests, repository invariants, ignore validation, form-demo safety, and the Python/Node matrix. Any later commit requires fresh exact-head checks.
- The synchronized primary SHA has 24 returned check-run records, all successful.
- Five issues remain open: #28 (two-PC backups), #37 (account-wide health), #53 (branch governance), #64 (security remediation), and #66 (account-wide audit). Keep them open until their separate acceptance criteria are verified.

## Repository settings and governance

Verified repository settings:
- Default branch: `main`.
- Delete eligible PR head branches on merge: enabled.
- Auto-merge: enabled.
- Merge, squash, and rebase methods: enabled.
- Archived: no.

Governance evidence:
- The rulesets endpoint returned zero active repository rulesets.
- Branch-list summaries report `protected=true` for `main` and `developer`.
- Detailed classic branch-protection reads return HTTP 403 to the connected integration. Therefore, required reviews, required-check enforcement, bypass policy, force-push restrictions, and deletion restrictions are not independently verified. A `protected=true` summary is not proof of the intended effective policy.
- The recommended policy is documented in `docs/BRANCH_PROTECTION_SETUP.md` and `docs/github-main-branch-ruleset.json`; an importable template is not an active ruleset.

## Security and local recovery

- PR #117 merged the CodeQL Action v4.39.7 update using immutable upstream commit `536ab0cf61cdc964bbc218ac93b5274e7c297b2c`.
- Green CI is evidence for the exact tested commit, not a zero-alert security certification.
- Complete Dependabot, code-scanning, secret-scanning, dependency-graph, and push-protection inventories/settings were not available through this integration. Do not claim that all alerts are absent.
- Neither Windows PC's current worktree was inspected. Local-only commits, staged/unstaged/untracked/ignored files, nested repositories, independent external backups, SHA-256 verification, and restore tests remain unverified.
- Keep issue #28 open until both PCs have independent private backups stored separately, matching SHA-256 evidence, and successful restore tests from those independent copies. Do not upload backup archives to this public repository.

## Safe maintenance rules

1. Keep `main` and lowercase `developer` as the only primary long-lived refs.
2. Promote changes through pull requests and verify checks on the exact current head.
3. Do not force-push, reset, rewrite history, or delete unique-history refs as a shortcut.
4. Re-review the two superseded branch candidates only after the backup and restore gate is met.
5. Keep the branch-cleanup workflow report-only; it inventories reachability and must not automate deletion.
6. Treat this document as a dated repository snapshot. Re-run the live branch, PR, issue, check-run, ruleset, and protection audit before making later cleanup decisions.

## Distribution status

This snapshot is committed as a documentation-only addition to the six preserved secondary branch heads and to the existing PR #119 head. For the protected `main` and `developer` refs, the change is proposed through PR #119's protected-branch workflow; no direct push or bypass is used. Do not mark either primary branch updated until its approved PR workflow is completed.