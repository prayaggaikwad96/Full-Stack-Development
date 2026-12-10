# Protecting the main branch

**Prepared: 3 December 2026**  
**Latest remote verification: 10 December 2026.**

Current branch metadata reports both `main` and `Developer` as `protected=true`, with `protection.enabled=true`. However, the branch-summary response reports required-status-check enforcement as `off` with empty `contexts/checks`; detailed classic protection reads returned HTTP 403 to the connected integration. The repository rulesets collection returned no active rulesets. A VS Code direct-push attempt to `main` was rejected with GH006 and told to use a pull request. Separately, the owner's Developer settings screenshot showed the PR requirement and required status checks disabled, force pushes and deletions disabled, and no-bypass enabled; the subsequent push from local `Developer` to `origin/Developer` succeeded. This confirms the intended direct-push workflow at audit time, but does not expose every effective setting through the API.

This file and `docs/github-main-branch-ruleset.json` are setup guidance/template material, not proof that the proposed ruleset is active. The JSON targets only `refs/heads/main`; inspect and configure `Developer` separately according to the intended development workflow. For `main`, verify the active policy requires pull requests, strict current checks, resolved review conversations, blocks deletion and non-fast-forward updates, and has a minimal bypass policy. For `Developer`, the intended Option A configuration is direct owner pushes with force pushes and deletions disabled. The successful push confirms the workflow. Re-check the saved rule in GitHub Settings after future policy changes; do not infer the complete rule from the branch `protected` flag alone.

At the 10 December 2026 recheck, `main` and `Developer` both pointed to `04f4571a2f5f619436c4ae52410bdf492847636d` (0 ahead / 0 behind). The exact `main` commit returned 13 check runs: 12 completed successfully and `CodeQL analysis` was still in progress at capture. The 10 candidate required contexts in the template are `CodeQL analysis`, `Verify repository invariants`, and the eight Python/Node matrix combinations; the same core contexts are present on the current documentation PR. The template is still inactive: live metadata for both primary branches reports required-status-check enforcement `off` with empty contexts/checks, and the repository rulesets endpoint returns no active rulesets. Detailed classic-protection reads are unavailable to this integration (HTTP 403). Reconfirm every selected context on a current pull-request run and verify the effective rules in GitHub Settings after an administrator activates the ruleset. The other observed checks (local-only form safety, ignore-rule validation, and nested-tree comparison) are separate workflows and are not included in this ten-context template.

## What this ruleset enforces

- Pull requests are required for changes to `main`.
- Branch deletion and non-fast-forward updates (force pushes) are blocked.
- All review conversations must be resolved before merge.
- Strict, up-to-date required checks must pass.
- No bypass actors are configured.
- Merge, squash, and rebase are allowed to match the repository's current settings.
- Required approval count is zero because CODEOWNERS currently identifies only the repository owner. Do not make one approval mandatory until an independent reviewer is available; self-approval is not independent review.

The proposed ruleset contains ten required contexts: `CodeQL analysis`, `Verify repository invariants`, and the eight supported Python/Node matrix combinations. GitHub Actions integration ID `15368` is the expected source. The nested-tree report, local-only form safety, and root ignore-rule validation are separate workflows and are not part of the ten required contexts shown in the owner's `main` protection flow. Reconfirm exact check names on the latest candidate PR head and in GitHub's ruleset preview before import. Do not make a required check optional merely to get a merge through.

## Import the ruleset

1. Open [repository Rulesets settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules).
2. Select **New ruleset → Import a ruleset**.
3. Select `github-main-branch-ruleset.json` from this repository (download the file first if necessary).
4. Review the import preview. Confirm its target is exactly `refs/heads/main`, enforcement is **Active**, and the bypass list is empty.
5. Confirm the required status contexts and merge methods shown in the preview, then create the ruleset.

GitHub documents repository ruleset import and management in [Creating rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository) and [Managing rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository).

## Verify after import

- The rulesets page shows this ruleset as Active and targeting only `main` (`refs/heads/main`).
- Branch protections show pull requests, required checks, conversation resolution, deletion restriction, and force-push restriction enabled.
- Open a harmless test PR into `main` and confirm every required check appears and passes before merging.
- Confirm direct pushes, force pushes, and branch deletion are blocked by the rule.
- Preserve `Developer` protection and inspect its effective configuration separately.

## Required-check behavior

The root gitignore validation and nested-tree report workflows have been configured to run on every pull request targeting `main` or `Developer`. This avoids a path-filtered workflow being skipped on a documentation-only PR while its check is marked required. Push triggers retain their path filters where appropriate.

The nested-tree workflow produces a comparison report; it does not assert that the canonical and nested trees are identical. It is not included as a required check. Review its artifact when learning-tree changes are proposed.

## Solo-maintainer note

The ruleset intentionally requires zero approvals. It still requires a pull request and passing checks. Where an independent reviewer is available, request a human review before merging. Once a qualified second reviewer is consistently available, increase the required approval count and enable code-owner review only after updating CODEOWNERS to reflect real review ownership.
