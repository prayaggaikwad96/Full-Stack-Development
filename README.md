# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Last live remote audit:** 8 December 2026
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> Latest live remote audit: [8 December 2026](docs/live-github-audit-2026-12-08.md). Current `main` is `61841989a23ca045199042415fec9c3bb01797d9`; `Developer` is `50702be32d21c0216a45a2647cd6ebca100a9dda` (148 commits ahead / 0 behind by graph comparison only). PRs #93, #95, #96, and #97 are merged. PR #94 remains closed as superseded, and PR #30 remains closed; its missing successful GitHub-import test was restored by PR #96. PR #35 is the only open PR in this repository: it remains draft and GitHub reports its merge state as blocked. Its current proposed synchronization spans 424 files (+45,251 / -292). PR #97 is the merged documentation-only lifecycle audit; its report keeps the 85-PR pre-#97 snapshot distinct from the current 86-PR inventory. Do not bypass the block or synchronize until full content review, branch-policy verification, and both-PC recovery tests are complete. The archive branch `archive/codepilot-feature-history-before-sync-2026-10-27` contains 36 commits not reachable from `main` and must be retained. The nested-learning-tree report found 32 content differences and 367 one-sided paths; it is report-only, not proof of equivalence. `main` remains unprotected, and no active repository rulesets were returned. Local worktrees, independent backups/restore tests, and complete security-alert inventories remain unverified.
## Learning path

1. HTML and CSS fundamentals
2. JavaScript and browser APIs
3. Git and GitHub
4. React and other frontend frameworks
5. Backend development and APIs
6. SQL and NoSQL databases
7. Testing, debugging, security, and deployment

## Featured project: CodePilot Free

[CodePilot Free](projects/codepilot-free/README.md) is a local-first coding workspace built with Python's standard library, browser JavaScript, and Ollama. It provides a browser-based workspace, live HTML preview, project import/export, and local-model chat.

- [Read the CodePilot README](projects/codepilot-free/README.md)
- [Run the CodePilot test workflow](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/workflows/codepilot-tests.yml)

## Repository layout

- `Prayag Gaikwad/` — canonical learning materials and exercises. Use this path for new work.
- `Full-Stack-Development/` — legacy nested copy from an earlier repository/submodule conversion. Do not use it for new work or copy it over the canonical folder automatically.
- `.github/workflows/` — repository automation.
- `.github/ISSUE_TEMPLATE/` — issue forms and templates.
- `.github/dependabot.yml` — dependency-update configuration.
- `.gitignore` — excludes common generated files, local environments, and secrets.
- `docs/` — maintenance, audit, and operational documentation.
- `scripts/New-WindowsRepositoryBackup.ps1` — local Windows Git/ref and working-tree backup helper; see [the two-PC recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md).
- `scripts/check_local_only_form_demos.py` — static regression checks for local-only registration, inquiry, and newsletter examples.
- `.github/workflows/form-demo-safety.yml` — pull-request and push check for local-only form demo safety.
- `docs/github-main-branch-ruleset.json` — importable protection ruleset for `main`; see [the setup guide](docs/BRANCH_PROTECTION_SETUP.md).

## Branch workflow and synchronization

- `main` is the default branch and the published source of truth.
- `Developer` is the development branch. GitHub reports it protected and the known baseline exposes 10 required status-check contexts; detailed classic settings (independent reviews, bypass actors, force-push and deletion controls) could not be read through the connected integration.
- Preserve recovery and archive branches until their unique commits and content have been reviewed and independently backed up.
- Before synchronizing from either Windows PC, capture local state and verify independent backups using the [Windows recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md). Keep generated backup folders private; they may contain ignored secrets.
- Never force-push, reset, delete, or overwrite a primary or recovery ref as a shortcut to synchronization.
- Review learning-content changes as content, not as routine maintenance. A mergeable pull request is not automatically approved for merge.

### Main branch protection — owner action required

At the 8 December 2026 audit, branch metadata reports `main` as unprotected and `Developer` as protected; the repository rulesets endpoint returned zero active rulesets. The connected integration cannot write rulesets or read the complete classic branch-protection settings (HTTP 403). The prepared [ruleset JSON](docs/github-main-branch-ruleset.json) is a template, not an active policy. For solo maintenance, configure zero required approving reviews while retaining required pull requests, strict exact status checks, conversation resolution, deletion protection, non-fast-forward protection, and an empty bypass list. Review the import preview and target exactly `refs/heads/main`; inspect existing `Developer` protection before changing it to avoid conflicting policies. Activate and verify policies directly in [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules).
### Pull requests and synchronization

- PR #35 is the only open synchronization/code PR. It is a draft `main` → `Developer` synchronization proposal with 424 changed files (+45,251 / -292). GitHub reports its merge state as `blocked`; do not bypass the block. The latest graph comparison shows `main` 148 commits ahead and 0 behind `Developer`, which proves ancestry only—not safe local synchronization or semantic equivalence.
- PR #93 was squash-merged with the verified `actions/setup-node` v7.2.0 pin.
- PR #95 was merged, publishing the 8 December audit and corrected repository status.
- PR #96 was merged, restoring the successful public GitHub repository import regression test that was missing from the closed PR #30.
- PR #97 was merged as a documentation-only pull-request lifecycle audit. The current inventory is 86 PRs: 61 merged, 24 closed without merge, and only #35 open.
- PR #94 was closed as stale/superseded by #95. PR #30 remains closed as historical work; its missing test is now covered by #96.
- Preserve the archive branch: it has 36 commits not reachable from `main`.
- Re-fetch branch heads, diffs, and exact-head CI immediately before any merge. Never force-push, reset, or delete primary/recovery refs as a shortcut.
## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates backend/browser behavior and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests configured dependency updates.
- [Local-only form safety workflow](.github/workflows/form-demo-safety.yml) checks educational form demonstrations.
- CI results are commit-specific. Always verify that all required checks have completed successfully for the exact current `main` SHA before synchronization.
- The nested-tree workflow reports differences; it is not an equality gate.
- Complete code-scanning, Dependabot-alert, secret-scanning, push-protection, and account-level security inventories were not available through the integration. No zero-alert claim is made; review repository Security settings and alert pages directly.

## Two-PC recovery requirement

The [Windows recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) and [backup helper](scripts/New-WindowsRepositoryBackup.ps1) are documented, but execution on both PCs has not been verified. Run the checklist separately on each machine, inspect nested repositories/submodules and local state, create private encrypted backups, copy each to independent storage, verify hashes, and restore-test from those independent copies. Do not upload backup archives to GitHub; ignored files may contain secrets or personal data.

## Adding examples

- Keep each example focused on one topic.
- Use descriptive filenames and consistent folder organization.
- Include setup, run, and expected-result instructions when dependencies are required.
- Update documentation when project structure or behavior changes.
- Add tests for behavior changes and regressions where practical.
- Do not commit API keys, tokens, passwords, real environment files, private records, or other sensitive data.
- Use `.env.example` for non-secret configuration templates.
- Respect upstream licenses, copyright notices, and attribution requirements.

## Validation

Before submitting a change:

1. Read the affected project's instructions and existing conventions.
2. Run the documented formatter, linter, and tests relevant to the change.
3. Review `git diff --check` and the complete diff.
4. Confirm no secrets, generated artifacts, or unrelated files were introduced.
5. Push a focused branch and open a pull request.
6. Wait for exact-head required checks and review feedback; resolve findings before merging.
7. After merge, verify the target branch SHA and relevant workflow results.

See the [8 December 2026 live repository audit](docs/live-github-audit-2026-12-08.md) for current remote evidence, pull-request disposition, branch-retention decisions, and remaining owner-side tasks.

