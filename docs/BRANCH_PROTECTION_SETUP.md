# Protecting main and developer

**Prepared: 3 December 2026**  
**Latest remote verification: 12 December 2026 (post-PR #111 merge).**

The latest live branch inventory contains the two primary refs `main` and lowercase `developer`. Their observed heads are `main=e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` and `developer=3a92bad28e966fb72609b68e2fec593d20003bd4`. A comparison by exact commit SHA reports `main` one commit ahead / 0 behind `developer`; the one-commit change affects the README, local-only form-safety workflow, and form-safety validator. The separate uppercase `Developer` ref is not present in the latest branch inventory and its direct ref lookup returned no commit. Do not recreate it.

The repository rulesets endpoint returned an empty list. Detailed classic branch-protection reads remain unavailable to the connected integration (HTTP 403). Therefore, the effective required-review/check, bypass, force-push, and deletion rules for `main` and `developer` remain **unverified**; a branch's protected summary flag is not enough to certify them. Configure and verify the two intended branches by their exact lowercase names in GitHub Settings.

PR #111 merged to `main` on 12 December 2026. Its exact head passed all 14 reported pull-request checks, including CodeQL and the eight Python/Node combinations. The resulting `main` push checks passed for form-demo safety, CodePilot tests, repository consistency, and ignore validation; CodeQL subsequently completed successfully on the merged `main` commit; all five push-triggered workflows passed. This successful PR merge does not establish that all branch policies are configured as intended.

This file and `docs/github-main-branch-ruleset.json` are setup guidance/template material, not proof that the proposed ruleset is active. The JSON targets only `refs/heads/main`; inspect and configure `developer` separately according to the intended development workflow. For `main`, verify the active policy requires pull requests, strict current checks, resolved review conversations, blocks deletion and non-fast-forward updates, and has a minimal bypass policy. For `developer`, the intended Option A configuration is direct owner pushes with force pushes and deletions disabled. Re-check the saved rule in GitHub Settings after future policy changes; do not infer the complete rule from the branch `protected` flag alone.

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
- Protect `developer` against deletion and non-fast-forward updates; configure its pull-request/direct-push policy to match your intended workflow and verify the result.

## Required-check behavior

The root gitignore validation and nested-tree report workflows have been configured to run on every pull request targeting `main` or `developer`. This avoids a path-filtered workflow being skipped on a documentation-only PR while its check is marked required. Push triggers retain their path filters where appropriate.

The nested-tree workflow produces a comparison report; it does not assert that the canonical and nested trees are identical. It is not included as a required check. Review its artifact when learning-tree changes are proposed.

## Security and dependency settings

GitHub's guidance for public repositories recommends enabling the dependency graph, Dependabot alerts, secret scanning, push protection, and code scanning. See [GitHub's repository security settings guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-security-and-analysis-settings-for-your-repository).

The connected GitHub integration cannot read this repository's complete Dependabot, code-scanning, or secret-scanning alert inventories, and it cannot change the repository's Security and analysis settings. Do not interpret an inaccessible alert endpoint as zero alerts.

1. Open [Security and analysis settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/security_analysis).
2. Verify that the dependency graph and Dependabot alerts are enabled. Dependabot alerts rely on the dependency graph.
3. Verify Secret Protection / secret scanning and push protection are enabled where available.
4. Confirm that CodeQL results appear under the repository's Security → Code scanning view. The CodeQL workflow is already configured and passed on the latest primary commit.
5. Review every alert. Revoke and rotate any exposed credential first; deleting a secret from the current tree alone does not invalidate it.

The current `.github/dependabot.yml` checks GitHub Actions weekly. The recursive tracked-tree inventory found no common npm, Python, Cargo, Go, Composer, Maven/Gradle, or Docker dependency manifests, so no additional ecosystem entry should be invented. Add an ecosystem only when its real manifest/lockfile exists. Keep the security remediation issue open until settings and alert inventories are directly verified.

## Solo-maintainer note

The ruleset intentionally requires zero approvals. It still requires a pull request and passing checks. Where an independent reviewer is available, request a human review before merging. Once a qualified second reviewer is consistently available, increase the required approval count and enable code-owner review only after updating CODEOWNERS to reflect real review ownership.
