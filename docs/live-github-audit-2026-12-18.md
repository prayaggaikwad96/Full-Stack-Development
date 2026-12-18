# Live GitHub repository audit — 18 December 2026 (remote recheck)

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Default branch:** `main`  
**Verification date:** 18 December 2026  
**Scope:** Live remote refs, branch comparisons, open pull requests/issues, selected commit checks, rulesets, and repository governance. No local workstation or account-wide audit is certified.

## Executive summary

- The current `main` and lowercase `developer` refs are identical at `f01b5cc25939648e0225d9c26248f97a83371808` (0 ahead / 0 behind).
- The live remote inventory contains **11 branch refs**. All nine secondary branches contain commits not reachable from `main`; preserve them pending content review and independent backup.
- Two pull requests are open: draft documentation PR #120 to `main` and draft documentation PR #122 to `developer`. PR #121 is closed unmerged; its source branch remains.
- The current `main` commit has 24/24 successful check-run records. PR #120's exact current head has 12/13 successful checks, with CodeQL in progress. PR #122's exact current head has 14/14 successful checks.
- Five issues remain open: #28, #37, #53, #64, and #66.
- The rulesets endpoint returned zero active rulesets. Detailed classic-protection reads returned HTTP 403; effective enforcement remains unverified.
- Neither Windows worktree nor either independent backup has been inspected. Keep issue #28 open.

## Primary refs

| Ref | Current SHA | Branch summary | Relationship |
|---|---|---|---|
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | `protected=true` | Default/published source |
| `developer` | `f01b5cc25939648e0225d9c26248f97a83371808` | `protected=true` | Identical to main |

GitHub comparison: 0 commits ahead / 0 commits behind. Uppercase `Developer` is absent. Remote equality does not prove the local worktrees are clean or restorable; do not close issue #28 on this evidence alone.

## Branch inventory and retention

See [GITHUB_BRANCH_HEALTH_2026-12-18.md](GITHUB_BRANCH_HEALTH_2026-12-18.md) for the exact 11-ref inventory, branch heads, ancestry counts, and dispositions.

No secondary ref is proven safe to delete. The CodePilot archive and dated audit/governance branches preserve historical work. The Dependabot and form-safety branches have superseded purposes but still contain unique commits. PR #121's closed source branch also retains unique documentation history. No branch was deleted, force-pushed, reset, or rewritten during this recheck.

## Pull requests and checks

- **PR #120:** open, draft, targets `main`; current head `fa71866a51463810deccc3f3b47fd990277d9b8a`. Five docs files changed. 12/13 checks succeeded; CodeQL analysis remains in progress; no failed check was returned.
- **PR #122:** open, draft, targets `developer`; current head `c636f67d900929e3a73729c9496cdd75dd4ef299`. One branch-health document changed. 14/14 checks succeeded. Its source branch is 1 ahead / 1 behind the current primary refs because the base advanced after PR creation.
- **PR #119:** merged successfully.
- **PR #121:** closed without merging as a duplicate documentation proposal; its source branch remains preserved.
- **Current main SHA:** 24/24 returned check runs succeeded. Check results are commit-specific and must not be reused for newer SHAs.

## Branch protection and security

Both primary branch summaries report `protected=true`. This is only a summary flag. The repository rulesets endpoint returned zero active rulesets, and detailed classic-protection reads returned HTTP 403 to the connected integration. The effective PR requirements, required check contexts, review policy, bypass permissions, conversation resolution, force-push restrictions, and deletion restrictions remain unverified. Verify these directly in GitHub Settings → Rules / Rulesets.

The connected integration could not retrieve complete Dependabot, code-scanning, secret-scanning, dependency-graph, or push-protection inventories/settings. Do not claim zero alerts or complete security clearance. Review the repository Security tab and Security and analysis settings directly.

## Learning-tree and local-worktree integrity

The latest documented path-level learning-tree comparison remains the historical 10 December baseline (893 paths, including 32 content-different, 6 canonical-only, and 361 nested-only). No fresh path-level comparison was performed during this remote recheck. Do not overwrite or delete either canonical/legacy learning tree based on the older report.

Neither Windows worktree was inspected. Local-only commits, staged/unstaged/untracked/ignored files, nested repositories, independent external backups, SHA-256 verification, and restore tests remain unverified. Do not upload backup archives to this public repository.

## Remaining owner-side actions

1. Complete private independent Git/ref and full working-tree backups on both Windows PCs, verify SHA-256, and restore-test each into a separate location.
2. Verify effective `main` and `developer` protection rules in GitHub Settings.
3. Review Security and analysis settings and complete alert inventories; remediate findings and rotate exposed credentials as needed.
4. Keep PR #120 and PR #122 draft until their documentation diffs, exact-head checks, and current base relationships have been reviewed.
5. Reconsider branch retirement only after unique commit content is reviewed and a restorable backup is verified.

This audit is remote-only. It does not certify local recovery, effective protection enforcement, or a zero-alert security posture.
