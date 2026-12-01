# Live GitHub Repository Audit — 1 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

This report records a remote-only audit. It cannot certify local worktrees, independent backups, restore tests, or account-wide security settings.

## Repository and permissions

- Visibility: Public. Default branch: `main`. Repository is not archived.
- Connected account permissions: `admin`, `maintain`, `push`, and `pull`.
- Auto-merge disabled; merge-commit, rebase, and squash strategies enabled.

## Primary branches and synchronization

Audit baseline refs:

| Ref | Commit |
| --- | --- |
| `main` | `b326ad9a03c1bbe2a5ecd33b8ee5c681b079df2f` |
| `Developer` | `50702be32d21c0216a45a2647cd6ebca100a9dda` |

GitHub compare (`Developer` base, `main` head) at this baseline:

- Status: `ahead`; `main` is **97 commits ahead** and **0 commits behind**.
- The merge base equals the `Developer` tip. The remote graph is fast-forward-compatible.
- **224 changed paths**: 188 added, 26 modified, 5 renamed, and 5 removed.
- Aggregate diff: **18,103 additions** and **71 deletions**.

All five removed paths were fetched from `Developer`; each has the empty-blob SHA `e69de29bb2d1d6434b8b29ae775ad8c2e48c5391` and zero bytes. Those five removals contain no file data. This does not prove semantic equivalence of all learning content or local recovery safety.

## Branch protection and rulesets

Live branch API flags:

| Branch | Protected flag |
| --- | --- |
| `main` | `false` |
| `Developer` | `true` |

The repository rulesets endpoint returned an empty list. Both classic branch-protection detail endpoints returned HTTP 403 to the connected integration. Exact required reviews, required checks, bypass actors, force-push restrictions, and deletion restrictions therefore remain unverified. `main` is confirmed unprotected and needs owner-side configuration.

## Pull requests

The live open-PR search returned one open pull request:

- [#35 — chore(sync): bring Developer up to date with main](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35)
- State: open; draft: yes. Head: `main`; base: `Developer`.
- No independent approving review was recorded. The retrieved review submissions were COMMENTED reviews by the repository owner.
- Keep PR #35 in draft until the learning-content and workflow changes are reviewed, local worktrees are inspected, and both PCs' backups are independently restore-tested.

## Branch inventory

The live branch listing returned **27 branches**: `main`, `Developer`, **17 branches with commits not reachable from `main`**, and **8 safety snapshot branches whose tips are already reachable from `main`**.

The following “branch-only” counts are commits reachable from that branch but not from `main`. These unique histories must be reviewed before any deletion.

| Branch | Branch-only commits | Assessment |
| --- | ---: | --- |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 34 | Preserve unique history |
| `audit/fix-stale-readme-status-2026-11-22` | 2 | Review unique commits |
| `audit-remediation-2026-11-30` | 1 | Review unique commit |
| `ci/nested-tree-audit-developer-2026-11-15` | 1 | Review unique commit |
| `docs/account-wide-github-audit-2026-11-22` | 7 | Review unique commits |
| `docs/github-recommendations-2026-10-29` | 3 | Review unique commits |
| `docs/live-state-review-2026-11-25` | 1 | Review unique commit |
| `docs/protect-default-branch-20261126` | 3 | Review unique commits |
| `docs/remote-audit-2026-10-30` | 7 | Review unique commits |
| `hardening/github-actions-security-2026-11-15` | 3 | Review unique commits |
| `prayaggaikwad96-complete-github-account-audit` | 1 | Review unique commit |
| `prayaggaikwad96-patch-1` | 1 | Review unique commit |
| `prayaggaikwad96-repository-synchronization-6a0` | 1 | Review unique commit |
| `security/bound-zip-manifest-decompression-2026-11-22` | 3 | Review unique commits |
| `sync/main-to-developer-2026-11-07` | 2 | Review unique commits |
| `sync/main-to-developer-2026-11-21-audit` | 2 | Review unique commits |
| `test/codepilot-public-github-import` | 1 | Review unique commit |

Eight `safety/*` branches are fully reachable from `main` (zero branch-only commits): `backup-developer-2026-10-30`, `backup-main-2026-10-30`, `backup-main-current-2026-10-30`, `backup-main-pre-merge-candidate-2026-10-30`, `backup-main-pre-pr13-2026-10-30`, `backup-main-pre-reconcile-2026-10-30`, `recovery-snapshot-developer-2026-10-31`, and `recovery-snapshot-main-2026-10-31`.

Although these eight snapshots are commit-graph redundant with `main`, their named refs are recovery markers. Keep them until independent local backups and successful restore tests are documented. Do not delete any of the 17 unique-history refs based only on their age or names.

## GitHub Actions and workflow security

For the previous PR head `b75f61b7c3f83a1dc29b8ce092305710b40b6f5b`, five PR-triggered jobs completed successfully on 1 December:

| Workflow | Result |
| --- | --- |
| [CodeQL](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238794) | Success |
| [Repository consistency audit](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238747) | Success |
| [Root gitignore validation](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238662) | Success |
| [CodePilot tests](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238660) | Success |
| [Nested-tree audit](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238655) | Success |

The new PR runs triggered by the later audit commit were queued/in progress when the remote snapshot was taken; they must be checked on their exact head SHA.

Workflow configuration review:

- Workflows use top-level `contents: read`; CodeQL scopes `security-events: write` to its analysis job.
- Third-party actions are pinned to full commit SHAs.
- Checkout steps set `persist-credentials: false`.
- The nested-tree workflow generates JSON/CSV difference reports but does not fail when the canonical and nested trees differ. A successful run is not proof of tree equality.
- The repository-consistency workflow reports branch divergence but does not update refs.
- The branch cleanup workflow was updated to enumerate all remote branches and report reachability dynamically. It is read-only and never deletes, rewrites, or force-updates refs.
- Dependabot is configured for weekly GitHub Actions updates. The configuration notes that CodePilot currently uses Python's standard library and browser JavaScript, without separate pip/npm dependency manifests.

## Remaining limitations and owner actions

The available integration cannot read the complete classic branch-protection payload or the full code-scanning, Dependabot, and secret-scanning alert inventories. It also cannot inspect either local Windows PC.

Before synchronizing or pruning any recovery branch:

1. Inspect both worktrees for staged, unstaged, untracked, ignored, nested-repository, and local-only commit state.
2. Verify remotes and upstreams, then create independent Git bundle and working-tree backups on both PCs.
3. Restore-test each backup from a separate location.
4. Review the complete PR diff, including educational material, workflow changes, nested-tree content, and file moves.
5. Configure and verify protection for `main`; independently inspect `Developer` rules.
6. Re-run all exact-head CI after the final reviewed changes.
7. Obtain an independent human review where available.

## Audit disposition

- Preserve `main` and `Developer`.
- Keep PR #35 open and in draft.
- Preserve all 17 branches with unique history.
- Retain all 8 named safety snapshots until local backup and restore evidence is available.
- Do not force-push, reset, merge, or delete refs as part of this remote-only audit.
