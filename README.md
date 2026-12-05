# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Last live remote audit:** 5 December 2026
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> Verified 5 December 2026: `main` is `18dcab8065a0e1662ddad82cb93e7a8705e8c899` and is 120 commits ahead of `Developer` (zero behind). This is remote graph compatibility only, not proof that either Windows worktree is synchronized or independently recoverable. `main` is unprotected and the live repository rulesets collection is empty. The current branch listing contains 38 refs (2 primary, 20 other non-primary, 16 safety snapshots); preserve non-primary refs until unique history and independent recovery are reviewed. `Developer` reports protected and exposes 10 known required check contexts, but its full effective settings remain unverified. PR #35 is the only open PR found; it remains draft and affects 350 files (40,933 additions and 738 deletions). The exact current `main` head returned 26/26 completed successful check-run records, including separate push and pull-request events. The nested-tree job is report-only, not proof of content equality. Local recovery tests and complete security-alert inventories have not been verified remotely. See the [5 December live audit](docs/live-github-audit-2026-12-05.md), [branch-protection baseline](BRANCH_PROTECTION.md), and [operational recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md).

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

The current rulesets endpoint returned an empty list and GitHub reports `main protected=false`. The prepared [ruleset JSON](docs/github-main-branch-ruleset.json) is a template, not an active policy. Import it through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules), review the preview and exact required check names, activate it for exactly `refs/heads/main`, then verify it is active. Until verified, `main` must be described as unprotected.

### Pull requests and synchronization

At the latest 5 December 2026 live audit, PR #35 is the only open PR: a draft `main` → `Developer` synchronization proposal affecting 350 files (40,933 additions, 738 deletions). The remote graph is 120 commits ahead / 0 behind, and exact-head check runs are green. Neither fact proves semantic correctness or local recovery safety. Keep #35 in draft until all gates in the [5 December live audit](docs/live-github-audit-2026-12-05.md) pass.

## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates backend/browser behavior and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests configured dependency updates.
- [Local-only form safety workflow](.github/workflows/form-demo-safety.yml) checks educational form demonstrations.
- The exact `main` commit `18dcab8065a0e1662ddad82cb93e7a8705e8c899` returned 26/26 completed successful check-run records at the audit time. Re-fetch checks for the exact SHA being reviewed; results are commit-specific.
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

See [the 5 December live audit](docs/live-github-audit-2026-12-05.md) for complete remote evidence and remaining owner-side tasks.


### Documentation update after the audit capture — 5 December 2026

The audit documentation commits advanced `main` to `279d7cecd16b568b9bb408ced10c7cd13a45ba72`; the graph is now 124 commits ahead of `Developer` and zero behind. PR #35 consequently reports 351 files (40,975 additions, 740 deletions). Exact-head checks for this new SHA were still running at the post-write verification. The earlier 26/26 CI result applies to the previous commit only. Keep #35 in draft and follow the remaining gates in the live audit.


### Final post-documentation verification — 5 December 2026

The latest remote `main` captured after the audit-documentation commits is `0f52f3d32aa71e9d3d8b24fe3f9b86de66bc826f`. `Developer` remains `50702be32d21c0216a45a2647cd6ebca100a9dda`; the current comparison is **127 commits ahead / 0 behind**. PR #35 is still open and draft, and its updated scope is **351 files, 40,992 additions, 739 deletions**. The check-run inventory for this latest SHA contains 23 records: **0 completed successes, 0 completed failures, and 23 queued/in progress** at capture. Earlier green results for prior main commits are stale for this head. Branch inventory remains 38; only `Developer` reports protected; rulesets collection remains empty. Do not merge PR #35 or claim current-head CI is green.
