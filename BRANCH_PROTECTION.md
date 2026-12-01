# Branch Protection Baseline

**Live remote status checked: 1 December 2026**

## Observed repository state

| Branch | Role | GitHub protected flag | Effective settings |
| --- | --- | --- | --- |
| `main` | Default/integration branch | `false` | Unprotected |
| `Developer` | Development branch | `true` | Detailed settings not readable through the connected integration |

The repository rulesets endpoint returned an empty list. The classic branch-protection detail endpoints for both branches returned HTTP 403 to the connected integration. The protected flag on `Developer` does not prove the exact required reviews, required status checks, bypass actors, force-push restrictions, or deletion restrictions.

## Recommended protection for `main`

Configure a branch ruleset or branch-protection rule targeting `main`:

1. Require changes through pull requests rather than routine direct pushes.
2. Require an independent approval when an eligible second reviewer is available; do not count the author's own review as independent approval.
3. Dismiss stale approvals after relevant new commits and require review conversations to be resolved.
4. Require only stable check contexts confirmed on current pull requests and the target branch.
5. Require the branch to be up to date only after the required check set is stable.
6. Block force pushes and branch deletion.
7. Apply protections to administrators unless a narrowly scoped, documented bypass is required.
8. Retain `Developer` protection and independently inspect its complete effective configuration.

The repository's CODEOWNERS file assigns the repository owner alone. Do not configure an independent-approval gate that cannot be satisfied by a solo maintainer. Keep CI and conversation-resolution protections active and arrange an independent reviewer when available.

## Synchronization status — 1 December 2026

GitHub compare with `Developer` as base and `main` as head reports:

- `main`: `b326ad9a03c1bbe2a5ecd33b8ee5c681b079df2f`
- `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`
- `main` is **97 commits ahead** and **0 commits behind**.
- The merge base equals the `Developer` tip; the remote graph is fast-forward-compatible.
- The comparison reports **224 changed paths**, **18,103 additions**, and **71 deletions** at the audit baseline (`b326ad9a03c1bbe2a5ecd33b8ee5c681b079df2f`), before this report was committed.
- The five paths removed by the candidate were fetched from `Developer`; each is a zero-byte file with the empty-blob SHA `e69de29bb2d1d6434b8b29ae775ad8c2e48c5391`.

This verifies remote commit ancestry and the contents of those five removed files. It does not prove that all learning materials are semantically equivalent or that local work is backed up. Keep PR #35 in draft until the entire updated diff has been reviewed and both local Windows worktrees have been inspected and independently backed up.

## Exact-head CI snapshot before this documentation refresh

For the previous PR head `b75f61b7c3f83a1dc29b8ce092305710b40b6f5b`, five PR-triggered jobs completed successfully on 1 December 2026. These results are historical for that SHA; reruns for the newer audit head must complete before treating the latest head as green:

- [CodeQL](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238794)
- [Repository consistency audit](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238747)
- [Root gitignore validation](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238662)
- [CodePilot tests](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238660)
- [Nested-tree audit](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46570238655)

A successful workflow run is not proof that the corresponding check is configured as required protection. The nested-tree workflow generates a comparison report and does not fail when content differs. The repository-consistency workflow reports branch divergence but does not synchronize refs.

## Pull request disposition

- PR #35 remains open and in draft.
- No independent approving review is recorded. Retrieved review submissions are COMMENTED reviews by the repository owner.
- Do not merge, force-push, reset, or move either primary branch until local worktree inspection, independent backup/restore testing, full content review, and protection verification are complete.

## Branch inventory and retention

The live listing contains 27 branches: `main`, `Developer`, 17 other branches with commits not reachable from `main`, and 8 historical safety snapshots whose tips are already reachable from `main`.

- Preserve all 17 unique-history branches until their commits and associated work have been reviewed.
- Retain the 8 `safety/*` references until independent local backups and restore tests are verified, even though their commits are already reachable from `main`.
- The branch cleanup workflow is read-only: it reports candidates and never deletes refs.

See [the live GitHub audit](docs/live-github-audit-2026-12-01.md) for branch-by-branch ahead/behind counts.

## Validation and limitations

The connected GitHub integration cannot configure branch protection or read the complete classic protection payload (HTTP 403). It also cannot inspect complete code-scanning, Dependabot, or secret-scanning alert inventories through the available connector actions.

Remote GitHub data cannot verify:
- Local changes, untracked/ignored files, nested repository state, remotes/upstreams, or local-only commits on either Windows PC.
- Independent backup copies and successful restore tests.
- Whether every recovery ref has an external copy.
- The account's full security configuration and alert inventories.

Apply and verify protections in **Repository Settings → Rules → Rulesets** or **Settings → Branches**. Test the policy with a real pull request and an independent session where possible.


## Prepared ruleset for owner-side import

An importable branch ruleset targeting only `main` is prepared at [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json). The import instructions and rationale are in [docs/BRANCH_PROTECTION_SETUP.md](docs/BRANCH_PROTECTION_SETUP.md). The connected GitHub integration does not expose a branch-protection/ruleset write action, so the owner must import and verify this ruleset in repository Settings. Do not claim protection is enabled until the active ruleset is visible in GitHub.
