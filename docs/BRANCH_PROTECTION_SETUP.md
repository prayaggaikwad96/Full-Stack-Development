# Protecting main and developer

**Prepared:** 18 December 2026  
**Live verification:** 18 December 2026

## Current remote evidence

The repository is `prayaggaikwad96/Full-Stack-Development`. The default branch is `main`; the intended daily development branch is lowercase `developer`. The uppercase `Developer` ref is absent.

| Ref | Current SHA | Branch summary | Required status checks |
| --- | --- | --- | --- |
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | `protected=true` | Detailed read blocked (HTTP 403) |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | `protected=true` | Detailed read blocked (HTTP 403) |

The remote comparison now shows `main` 1 commit ahead of `developer`; `developer` is 0 ahead. The one-commit difference is the documentation-only PR #119 merge. Do not fast-forward `developer` until issue #28's two-PC independent backup, SHA-256, and restore-test requirements are complete. This is not proof that either Windows worktree is clean or restorable. Keep issue #28 open.

The repository rulesets API returned **zero active rulesets**. Direct reads of classic branch-protection details return HTTP 403 to the connected GitHub integration. The connector also has no action for creating or updating branch protections/rulesets. Therefore, the boolean `protected=true` flag does not prove that pull requests, exact required checks, review conversations, bypass limits, deletion restrictions, or non-fast-forward restrictions are configured as intended.

## Recommended policy for `main`

Use an active repository ruleset targeting exactly `refs/heads/main` with an empty bypass list:

- Require pull requests for changes to `main`.
- Require all review conversations to be resolved.
- Dismiss stale approvals when new commits are pushed.
- Require strict, up-to-date status checks.
- Block branch deletion and non-fast-forward updates (force pushes).
- Allow the repository's configured merge methods (merge, squash, and rebase).
- Use zero required approvals while the repository has only the owner as an available CODEOWNER/reviewer. Do not represent the owner's own comments as independent approval. Increase the count once an independent reviewer is available.

The importable template at [`github-main-branch-ruleset.json`](github-main-branch-ruleset.json) contains the 12 contexts listed below. Confirm the names and source app in GitHub's ruleset import preview before activating it.

### Required status contexts

| Check context | Purpose |
| --- | --- |
| `CodeQL analysis` | Security analysis |
| `Verify repository invariants` | Repository consistency assertions |
| `Local-only form demo safety` | Form-demo regression/safety checks |
| `Validate ignore rules` | Root ignore-rule validation |
| `Python 3.12 / Node.js 22` | CodePilot compatibility matrix |
| `Python 3.12 / Node.js 24` | CodePilot compatibility matrix |
| `Python 3.13 / Node.js 22` | CodePilot compatibility matrix |
| `Python 3.13 / Node.js 24` | CodePilot compatibility matrix |
| `Python 3.14 / Node.js 22` | CodePilot compatibility matrix |
| `Python 3.14 / Node.js 24` | CodePilot compatibility matrix |
| `Python 3.15 / Node.js 22` | CodePilot compatibility matrix |
| `Python 3.15 / Node.js 24` | CodePilot compatibility matrix |

The `Compare canonical and nested learning trees` check is informational/report-only. It must not be a required equality gate because the two trees intentionally contain different content and need a deliberate content review.

## Recommended policy for `developer`

The repository workflow describes lowercase `developer` as the owner's day-to-day working branch. To keep that workflow usable while protecting the branch's history:

- Block deletion.
- Block non-fast-forward updates (force pushes).
- Keep direct pushes available for the owner if this is still the intended daily-work process.
- Promote stable work to `main` only through a pull request that must pass the `main` ruleset above.
- If the development workflow changes to require PRs into `developer`, add that rule deliberately and validate it before activation.

This policy distinction is intentional: do not blindly apply the `main` pull-request-only ruleset to `developer` if the latter is the active daily push branch.

## Apply and verify in GitHub

1. Open [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules).
2. Choose **New ruleset → Import a ruleset** and select `docs/github-main-branch-ruleset.json`.
3. Confirm target `refs/heads/main`, enforcement **Active**, empty bypass list, the 12 exact required checks, and the intended merge methods.
4. Save the ruleset. Then add a separate ruleset for `refs/heads/developer` with deletion and non-fast-forward rules; keep direct pushes allowed only if that remains the intended workflow.
5. Reopen the Rulesets page and confirm both rulesets are active and target the exact case-sensitive refs.
6. Test a harmless PR into `main`: verify that all 12 required contexts appear and must pass. Confirm direct push, force push, and branch deletion are blocked on `main`; confirm deletion and force push are blocked on `developer`.
7. Keep issue #53 open until the owner has verified the effective settings in GitHub and captured the resulting evidence.

GitHub's official guidance: [protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), [creating repository rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository), and [available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets).

## Security and dependency controls

For a public repository, verify the dependency graph, Dependabot alerts, secret scanning, push protection, and code scanning under [Security and analysis settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/security_analysis). The CodeQL workflow is enabled and the patched v4.39.7 action is present on `main`. PR #119's exact head passed 14/14 checks, and all 12 returned check runs on the resulting main commit passed. PR #120 and PR #122 are the two open documentation drafts; #120 targets `main` and #122 targets protected `developer`. Check its live Checks tab and require all applicable contexts to pass on the exact current head before changing its draft state or merging. Check results on older heads do not validate subsequent commits. PR #121 was closed as a duplicate; its five-commit source branch remains for comparison and manual cleanup review after PR #120 lands. The connected integration cannot retrieve the complete Dependabot, code-scanning, or secret-scanning alert inventories and cannot change Security and analysis settings. An inaccessible alert endpoint is not evidence of zero alerts.

The repository's `.github/dependabot.yml` currently checks GitHub Actions weekly. Add other ecosystems only when their actual manifest/lockfile exists. Review every alert; revoke and rotate any exposed credential rather than merely deleting it from the current tree. Keep issue #64 open until alert inventories and settings have been verified.

## Solo-maintainer note

The zero-approval setting is a deliberate solo-maintainer accommodation, not a claim that independent review occurred. Request an independent human review whenever one is available. When a qualified second reviewer becomes available consistently, update CODEOWNERS and increase the required approval count.


## Branch health snapshot

The current eleven-ref inventory, post-PR #119 primary-branch relationship, CI evidence, and retention decisions are recorded in [GITHUB_BRANCH_HEALTH_2026-12-18.md](GITHUB_BRANCH_HEALTH_2026-12-18.md). This repository-specific snapshot must not be treated as an account-wide audit.

## Current branch-cleanup evidence

The 18 December live inventory now contains eleven refs after the documentation-only PR #122 source branch was created. PR #120 and PR #122 are open draft documentation PRs; #120 targets `main` and #122 targets protected `developer`. PR #121 was closed as a duplicate; its `docs/post-merge-audit-2026-12-18` branch contains five documentation-only commits (5 ahead / 0 behind), not an empty or identical-to-main ref. Its post-merge report and overlapping README/protection updates are being consolidated into PR #120. After the content has landed, compare the entire branch-only diff and retain a restorable backup of its unique commits before considering manual cleanup. A copied file alone does not preserve commit history; the connected GitHub integration does not expose branch deletion.

## Duplicate documentation branch

PR #121 was closed without merging to keep one review/merge path. Its source branch `docs/post-merge-audit-2026-12-18` is retained until PR #120's merged files are compared with the closed PR's documentation-only diff. The connected integration does not expose branch deletion; any later removal must be done through GitHub's Branches UI after content review.
