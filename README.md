# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Last live remote audit:** 6 December 2026
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> Latest remote revalidation after the content-preservation update on 7 December 2026: `main` is `f56827f1964b6512b788082a77563ea4a335f018`; `Developer` is `50702be32d21c0216a45a2647cd6ebca100a9dda`; `main` is 139 commits ahead and zero behind. PR #35 remains open and draft (399 changed files; 43,492 additions; 287 deletions). GitHub reports the PR as mergeable but its merge state is blocked; do not bypass that state. The current branch inventory is 41 refs: 2 primary, 22 non-safety secondary, and 17 recovery snapshots. The latest retention review found branch-only commits on the 21 previously reviewed secondary branches; the additional `docs/live-github-audit-2026-12-07` branch has two unique commits. Keep all secondary and safety refs pending review and independent backup/restore verification. The recorded nested-tree audit compared 822 paths and found 145 identical, 349 line-ending-only differences, 32 content differences, 291 nested-only paths, and 5 canonical-only paths. The 10,551-character CSS Shapes Animation example has been preserved unchanged in the canonical `Prayag Gaikwad/...` learning tree. The latest commit triggered new CI runs; inspect exact-head results before any synchronization. Both Windows worktrees, independent backups, restore tests, and complete security-alert inventories remain unverified. See the [PR #35 live audit](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35), [historical branch-protection baseline](BRANCH_PROTECTION.md), and [operational recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md).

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

Latest branch metadata on 7 December 2026 still shows `main` as unprotected and `Developer` as protected. The last readable rulesets query returned no active rulesets; verify the live policy directly in GitHub. The live audit confirms that no active ruleset was created during this cleanup pass. The prepared [ruleset JSON](docs/github-main-branch-ruleset.json) is a template, not an active policy. Import it through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules), review the preview and exact required check names, target exactly `refs/heads/main`, activate it, and verify the live ruleset. The proposed configuration uses zero mandatory approvals for a solo-maintainer setup; obtain independent review whenever a qualified reviewer is available. Verify `Developer` protection separately.

### Pull requests and synchronization

At the latest 7 December 2026 recheck, PR #35 is a draft `main` → `Developer` synchronization proposal: 399 changed files, 43,492 additions, 287 deletions. `main` is 139 commits ahead and zero behind. GitHub reports the PR as mergeable but its merge state is `blocked`; do not bypass the block. Keep #35 in draft until the blocking protection rule, full diff, canonical/nested tree differences, both Windows backups, main protection, security status, and any independent review requirement are resolved. Re-fetch refs and checks before any synchronization.

## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates backend/browser behavior and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests configured dependency updates.
- [Local-only form safety workflow](.github/workflows/form-demo-safety.yml) checks educational form demonstrations.
- The latest content-preservation commit triggered fresh exact-head CI runs. Do not reuse earlier check results; verify that all required checks have completed successfully for the current `main` SHA before synchronization.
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

See the [PR #35 live audit](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) for current remote evidence, branch-retention decisions, and remaining owner-side tasks.

