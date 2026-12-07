# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Last live remote audit:** 7 December 2026
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> Latest remote revalidation on 7 December 2026: `main` is `dc0ce5bac74c97362e5775960c008333f3564229`; `Developer` is `50702be32d21c0216a45a2647cd6ebca100a9dda`; `main` is 138 commits ahead and zero behind. The exact PR-head query returned 29/29 successful check-run records, and all five push-triggered workflows succeeded. `main` remains unprotected; `Developer` reports protected. PR #35 is open and draft (399 changed files; 43,492 additions; 740 deletions), with content, review, protection and two-PC recovery gates outstanding. The branch inventory has 40 refs: 21 non-safety secondary branches and 17 recovery snapshots in addition to the two primary branches. Three safety-ref names point to the same `Developer` commit; retain them until independent backups and restore tests are verified. The nested-tree audit compared 822 paths and found 32 content differences, 291 nested-only paths, and 5 canonical-only paths. No branch was deleted. See the [7 December live audit](docs/live-github-audit-2026-12-07.md), [historical branch-protection baseline](BRANCH_PROTECTION.md), and [operational recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md).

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

Latest live branch metadata rechecked 7 December 2026 still shows `main` as unprotected. The latest successful rulesets query (6 December) returned no active rulesets; the current connection could not re-read the rulesets endpoint, so verify this directly in GitHub. The prepared [ruleset JSON](docs/github-main-branch-ruleset.json) is a template, not an active policy. Import it through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules), review the preview and exact required check names, target exactly `refs/heads/main`, activate it, and verify the live ruleset. The proposed configuration uses zero mandatory approvals for a solo-maintainer setup; obtain independent review whenever a qualified reviewer is available. Verify `Developer` protection separately.

### Pull requests and synchronization

At the latest 7 December 2026 recheck, PR #35 is a draft `main` → `Developer` synchronization proposal: 399 changed files, 43,492 additions, 740 deletions. `main` is 138 commits ahead and zero behind. Keep #35 in draft until the complete diff, canonical/nested tree differences, both Windows backups, main protection, security status, and any independent review requirement are resolved. Re-fetch refs and checks before any synchronization.

## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates backend/browser behavior and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests configured dependency updates.
- [Local-only form safety workflow](.github/workflows/form-demo-safety.yml) checks educational form demonstrations.
- At the latest 7 December recheck, `main` SHA `dc0ce5bac74c97362e5775960c008333f3564229` has 29/29 returned check-run records completed successfully. Results are commit-specific; always re-fetch checks for the exact SHA being reviewed.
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

See [the 7 December live audit](docs/live-github-audit-2026-12-07.md) for current remote evidence, branch-retention decisions, and remaining owner-side tasks.

