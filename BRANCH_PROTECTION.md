# Branch Protection Baseline

**Live status checked: 30 November 2026**

## Observed repository state

| Branch | Role | GitHub protected flag |
| --- | --- | --- |
| `main` | Default/integration branch | `false` |
| `Developer` | Development branch | `true` |

The branch API reports `main` as unprotected and `Developer` as protected. The detailed classic branch-protection endpoint returns 403 to the connected integration, and no repository rulesets were returned. Therefore, this status does not establish which exact review, status-check, bypass, or force-push settings are active on `Developer`.

## Recommended protection for `main`

Create a branch ruleset or branch-protection rule for `main` with the following safeguards, adapted to actual CI and reviewer availability:

1. Require pull requests for changes and disallow routine direct pushes.
2. Require an independent approval when a qualified reviewer is available; do not count the author's own review.
3. Dismiss stale approvals after relevant new commits and require review conversations to be resolved.
4. Require only stable, exact check contexts observed on the target branch and pull requests.
5. Require the branch to be up to date only after the required check set is stable.
6. Block force pushes and deletion.
7. Apply protections to administrators and keep bypass narrowly scoped and documented.
8. Keep the existing `Developer` protection in place while its full effective settings are independently verified.

The repository has a solo-maintained CODEOWNERS entry; do not configure a review gate that cannot be satisfied by an independent reviewer. Prefer mandatory CI, conversation resolution, and safe bypass rules where a second reviewer is unavailable.

## Synchronization status — 30 November 2026

The live GitHub compare from `Developer` (base) to `main` (head) reports:

- `main`: `ae1d7636479e9fbd44ab1adbd9acc9debf4bfefc`
- `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`
- `main` is **91 commits ahead** and **0 commits behind**.
- The merge base equals the current `Developer` tip. The remote graph is fast-forward-compatible.

The difference contains **190 changed paths**, **22,802 additions**, and **122 deletions**, including learning material, assets, workflows, dependencies, CodePilot files, and repository governance. Do not merge PR #35 until every path has been reviewed and both local Windows worktrees have been inspected and backed up.

Exact-head checks on `main` SHA `ae1d7636479e9fbd44ab1adbd9acc9debf4bfefc` passed:
- CodeQL analysis
- CodePilot Python/Node.js matrix
- Repository consistency audit
- Root gitignore validation
- Nested project tree audit (report generation only; not a policy-based equality gate)

These remote checks do not validate local files, uncommitted changes, nested repositories, local-only commits, independent backups, or restore tests on either PC.

## Validation and limitations

- This file is documentation only; it does not enable or modify branch protection.
- The connected integration cannot administer branch protection or read its complete effective settings.
- Before synchronizing PR #35, inspect both local worktrees, verify remotes/upstreams, create independent backups, restore-test them, review all 190 paths, and obtain independent human review where available.
- Re-run required checks against the exact final merge candidate.

Apply the settings in **Repository Settings → Rules → Rulesets** or **Settings → Branches**, then verify the effective configuration and a test pull request from an independent GitHub session.
