# Protecting the main branch

**Prepared: 3 December 2026**

**Latest verification: 7 December 2026.** Live branch metadata still reports `main` as unprotected and `Developer` as protected. The last readable repository-rulesets query returned no active rulesets. Detailed classic protection settings were not readable through the connected integration (HTTP 403). This file and `docs/github-main-branch-ruleset.json` remain setup guidance/template only until a ruleset is imported, activated, and verified in GitHub. See the [PR #35 live audit](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35).

The 7 December repository audit found that `main` is unprotected and no active ruleset was returned by the last readable rulesets query. Detailed classic branch-protection settings could not be read through the connected integration. The JSON in [github-main-branch-ruleset.json](github-main-branch-ruleset.json) is a prepared, importable repository ruleset for `main`; it is not active until imported, reviewed, and enabled in GitHub.

## What this ruleset enforces

- Pull requests are required for changes to `main`.
- Branch deletion and non-fast-forward updates (force pushes) are blocked.
- All review conversations must be resolved before merge.
- Strict, up-to-date required checks must pass.
- No bypass actors are configured.
- Merge, squash, and rebase are allowed to match the repository's current settings.
- Required approval count is zero because CODEOWNERS currently identifies only the repository owner. Do not make one approval mandatory until an independent reviewer is available; self-approval is not independent review.

The proposed ruleset contains twelve required contexts: CodeQL analysis, local-only form demo safety, ignore-rule validation, repository invariants, and the eight supported Python/Node matrix combinations. GitHub Actions integration ID `15368` is the expected source. The nested-tree report is intentionally excluded from required checks because it reports differences but does not fail on substantive mismatches. Reconfirm exact check names on the latest candidate PR head before import. Require all eight Python/Node matrix contexts as well as CodeQL, local-only form safety, ignore-rule validation, and repository-invariant checks. Do not make a required check optional merely to get a merge through.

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
