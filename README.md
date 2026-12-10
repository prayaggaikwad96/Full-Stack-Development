# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Last live remote audit:** 10 December 2026
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> Latest live remote audit: [10 December 2026](docs/live-github-audit-2026-12-10.md). Remote `main` and `Developer` both point to `2c29e346a1f983cd587865b928d8c1ab8aff0425` (identical; 0 commits ahead/behind). PR #100 (`main` → `Developer`) merged on 10 December 2026 and synchronized 22 CSS Grid learning examples. The exact-commit GitHub Actions query returned 28/28 successful check-run records. PR #102 is the sole open pull request and contains documentation-only changes for this audit. The current closed-PR inventory is 90 records (64 merged, 26 closed without merging); PR #101 was closed unmerged as a duplicate documentation refresh, and its source branch remains preserved. Five tracking issues remain open. Six remote branches remain: `main`, `Developer`, the archive branch, the 7 December audit branch, and the source branches for PRs #101 and #102. Preserve the archive branch: it contains 36 commits not reachable from `main`. Preserve `docs/live-github-audit-2026-12-07`: it contains two unique commits, including a historical audit file, and is 13 commits behind `main`. Both primary branches report `protected=true`, but their effective rule details are not fully verified; the branch metadata summary reports required-check enforcement `off` with no contexts, and the detailed protection API returned HTTP 403. A VS Code push attempt to `main` was rejected with GH006 and instructed that changes go through a pull request; direct-push permission for `Developer` is not verified. Both Windows worktrees/backups and complete security-alert inventories remain unverified. See the current [live repository audit](docs/live-github-audit-2026-12-10.md).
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
- `Developer` is the development branch. Current branch metadata reports both `main` and `Developer` as protected. Effective rules remain only partially verified: the branch summary reports required-check enforcement `off` with no contexts, while the detailed protection endpoint is inaccessible to the current audit connection. Do not assume direct pushes to `Developer` are enabled until its effective rule is checked in GitHub Settings.
- Preserve recovery and archive branches until their unique commits and content have been reviewed and independently backed up.
- Before synchronizing from either Windows PC, capture local state and verify independent backups using the [Windows recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md). Keep generated backup folders private; they may contain ignored secrets.
- Never force-push, reset, delete, or overwrite a primary or recovery ref as a shortcut to synchronization.
- Review learning-content changes as content, not as routine maintenance. A mergeable pull request is not automatically approved for merge.

### Main branch protection — owner action required

Current remote evidence as of 10 December 2026:

- Branch metadata reports `main` and `Developer` as `protected=true`.
- Both branch summaries show `protection.enabled=true`, but the returned required-status-check summary shows `enforcement_level=off` and empty `contexts/checks`.
- The detailed classic branch-protection endpoints returned HTTP 403 to the connected audit integration; the repository rulesets collection returned no rulesets.
- A recorded VS Code push attempt to `main` was rejected with GH006 and the message that changes must be made through a pull request; that terminal output also reported 10 of 10 expected checks. This confirms that attempt was blocked, but it does not expose the complete current policy or prove that `Developer` has the same push rules.
- The prepared [ruleset JSON](docs/github-main-branch-ruleset.json) is a template for `main`, not proof of an active ruleset. Its 12 required contexts match the stable check names observed on the current commit: CodeQL analysis, local-only form demo safety, ignore-rule validation, repository invariants, and the eight Python/Node matrix combinations.

Keep `main` pull-request-only, with strict exact-head checks, resolved review conversations, deletion and non-fast-forward protections, and the smallest practical bypass policy. For `Developer`, explicitly configure the intended workflow: allow normal owner development pushes if desired, while blocking force pushes and deletion and retaining appropriate CI. If `Developer` is configured to require pull requests, direct pushes from VS Code will be rejected by design. Inspect and verify both policies in [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules) and the branch protection settings; do not infer exact rules from the green `protected` flag.

### Pull requests, synchronization, and branch retention

- PR #100 merged successfully on 10 December 2026, bringing `Developer` to the exact `main` commit. The final comparison is identical (0 ahead / 0 behind).
- PR #102 is the sole open pull request and is documentation-only. The current closed inventory is 90 PRs (64 merged, 26 closed without merging). PR #101 is closed without merging as a superseded duplicate; its source branch is retained for traceability. Closed PR records are historical records, not cleanup targets.
- Six remote branches remain: `main`, `Developer`, `archive/codepilot-feature-history-before-sync-2026-10-27`, `docs/live-github-audit-2026-12-07`, `docs/repository-status-2026-12-10` (closed PR #101 source), and `docs/live-github-audit-2026-12-10` (open PR #102 source).
- Preserve the archive branch: it has 36 commits not reachable from `main` and contains CodePilot project history.
- Preserve the 7 December documentation branch for now: it is diverged (2 commits ahead / 13 behind) and contains a unique historical audit document and a README version. Review/archive that content before considering deletion.
- The branch-cleanup workflow is audit-only; it reports reachability candidates and never deletes refs. No branch was deleted in this audit.
- Five open issues (#28, #37, #53, #64, #66) track distinct backup, governance, security, and audit requirements. Keep them open until their separate acceptance criteria are evidenced.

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

See the [10 December 2026 live repository audit](docs/live-github-audit-2026-12-10.md) for current remote evidence, pull-request disposition, branch-retention decisions, and remaining owner-side tasks.

