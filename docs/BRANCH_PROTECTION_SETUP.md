# Protecting the main branch

**Prepared: 3 December 2026**

**Latest verification: 6 December 2026.** The current live audit still reports `main` as unprotected and the repository rulesets collection as empty. This file and `docs/github-main-branch-ruleset.json` remain setup guidance/template only until a ruleset is imported, activated, and verified in GitHub. See the [6 December live audit](live-github-audit-2026-12-06.md).

The live repository audit found that `main` is unprotected, the repository rulesets collection is empty, and detailed classic branch-protection settings are not readable through the connected GitHub integration. The JSON in [github-main-branch-ruleset.json](github-main-branch-ruleset.json) is a prepared, importable repository ruleset for `main`.

## What this ruleset enforces

- Pull requests are required for changes to `main`.
- Branch deletion and non-fast-forward updates (force pushes) are blocked.
- All review conversations must be resolved before merge.
- Strict, up-to-date required checks must pass.
- No bypass actors are configured.
- Merge, squash, and rebase are allowed to match the repository's current settings.
- Required approval count is zero because CODEOWNERS currently identifies only the repository owner. Do not make one approval mandatory until an independent reviewer is available; self-approval is not independent review.

The proposed ruleset contains twelve required contexts: CodeQL analysis, local-only form demo safety, ignore-rule validation, repository invariants, and the eight supported Python/Node matrix combinations. GitHub Actions integration ID `15368` is the expected source. The nested-tree report is intentionally excluded from required checks because it reports differences but does not fail on substantive mismatches. Reconfirm exact check names on the candidate PR head before import.

## Import the ruleset

1. Open [repository Rulesets settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules).
2. Select **New ruleset → Import a ruleset**.
3. Select `github-main-branch-ruleset.json` from this repository (download the file first if necessary).
4. Review the import preview. Confirm its target is exactly `refs/heads/main`, enforcement is **Active**, and the bypass list is empty.
5. Confirm the required status contexts and merge methods shown in the preview, then create the ruleset.

GitHub documents repository ruleset import and management in [Creating rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository) and [Managing rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository).

## Verify after import

- The rulesets page shows this ruleset as Active and targeting only `main`.
- Branch protections show pull requests, required checks, conversation resolution, deletion restriction, and force-push restriction enabled.
- Open a harmless test PR into `main` and confirm every required check appears and passes before merging.
- Confirm direct pushes, force pushes, and branch deletion are blocked by the rule.
- Preserve `Developer` protection and inspect its effective configuration separately.

## Required-check behavior

The root gitignore validation and nested-tree report workflows have been configured to run on every pull request targeting `main` or `Developer`. This avoids a path-filtered workflow being skipped on a documentation-only PR while its check is marked required. Push triggers retain their path filters where appropriate.

The nested-tree workflow produces a comparison report; it does not assert that the canonical and nested trees are identical. It is not included as a required check. Review its artifact when learning-tree changes are proposed.

## Solo-maintainer note

The ruleset intentionally requires zero approvals. It still requires a pull request and passing checks. Where an independent reviewer is available, request a human review before merging. Once a qualified second reviewer is consistently available, increase the required approval count and enable code-owner review only after updating CODEOWNERS to reflect real review ownership.
