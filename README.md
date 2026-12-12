# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Last live remote audit:** 12 December 2026
- **Primary-branch synchronization:** Live GitHub refs show `main` and lowercase `developer` synchronized at `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` (0 ahead / 0 behind). The former uppercase `Developer` ref is absent.
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> PR #111 merged the form-safety CI correction to `main` at `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735`; all five push-triggered workflows on that commit passed, and its exact PR head passed 14/14 checks. The live Git refs now show `main` and lowercase `developer` synchronized at the same SHA; the former uppercase `Developer` ref returns 404 and is absent. Both surviving branch summaries report `protected=true`, but required-status-check enforcement is `off` with empty contexts/checks; the rulesets endpoint returned no active rulesets and detailed classic protection reads are unavailable to this integration. Remote synchronization is verified, but issue [#28](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28) remains open until both Windows PCs have independent backups, SHA-256 verification, and restore tests. PR #112 and PR #113 were closed unmerged; preserve their unique branch history pending review.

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
- `scripts/New-WindowsRepositoryBackup.ps1` — local Windows Git/ref and working-tree backup helper; its remote-head snapshot records exact branch names, including a legacy uppercase `Developer` probe so an unexpected stale ref is visible; see [the two-PC recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md).
- `scripts/Dheeraj/check_local_only_form_demos.py` — static regression checks for local-only registration, inquiry, and newsletter examples.
- `.github/workflows/form-demo-safety.yml` — compiles the `scripts/Dheeraj` Python files and checks local-only form demo safety on pull requests and pushes.
- `.github/workflows/validate-powershell-syntax.yml` — parses tracked PowerShell scripts on Windows without executing them.
- `docs/github-main-branch-ruleset.json` — importable protection-ruleset template for `main`; a template is not itself proof that a ruleset is active. See [the setup guide](docs/BRANCH_PROTECTION_SETUP.md).

## Branch workflow and synchronization

- `main` is the default branch and published source of truth. Keep it protected with pull requests, exact-head required checks, resolved review conversations, and restrictions on deletion and non-fast-forward updates.
- Lowercase `developer` is the intended daily development branch. It is a separate, case-sensitive remote ref; do not substitute or recreate uppercase `Developer`.
- The live connector cannot currently verify the effective classic branch-protection rules for either branch, and no active repository ruleset was returned. Verify the actual rules in GitHub Settings before relying on required checks, bypass restrictions, force-push protection, or deletion protection.
- Use `developer` for daily work on both PCs. Fetch and pull before starting on either PC; commit and push after finishing. Do not work on the same branch concurrently from both PCs without first synchronizing.
- Promote stable work through a pull request from `developer` to `main`. After a merge to `main`, fast-forward `developer` from `origin/main` only after both PCs have independent backups and local-only work has been reviewed.
- Keep force pushes and branch deletion disabled on both primary branches. Never reset, rewrite history, or delete primary or recovery refs as a synchronization shortcut.
- Review learning-content changes as content, not as routine maintenance. A mergeable pull request is not automatically approved for merge.

### Current remote synchronization

As of 12 December 2026, `main` and lowercase `developer` both point to `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` (0 ahead / 0 behind). The former uppercase `Developer` remote ref is absent. This confirms remote synchronization only; local Windows worktrees, local-only commits, and backup/restore evidence remain unverified under issue #28.

### Branch retention

- Retain `main` and lowercase `developer` as the two primary branches. The uppercase `Developer` ref is not present in the latest live branch inventory; do not recreate it.
- Retain `archive/codepilot-feature-history-before-sync-2026-10-27`: it has 36 commits not reachable from `main`.
- Retain `docs/live-github-audit-2026-12-07`: it has two branch-only commits and preserves the historical audit for closed PR #94.
- Retain `docs/repository-status-2026-12-10`: it has six branch-only commits and is 14 commits behind `main`; its documentation history has not been reviewed for local use.
- PR #111's temporary `fix/form-demo-safety-path` branch was automatically removed after its squash merge. PR #112 was closed unmerged as superseded; `fix/form-demo-safety-script-path-2026-12-12` still has three branch-only commits and should be preserved until its history and local use are reviewed.
- Retain `docs/live-github-audit-2026-12-12` (two branch-only commits from closed PR #113) and `docs/post-merge-audit-2026-12-12` (the open PR #114 source branch).
- The branch-reachability workflow is audit-only and never deletes refs. Do not delete branches solely because they are old, behind, or associated with a closed PR.

### Protection evidence and limits

The earlier `main` direct-push rejection was observed through the owner's GitHub UI/terminal screenshots. Current metadata marks `main` and lowercase `developer` as protected, but both have required-status-check enforcement `off` and no required contexts; no active repository rulesets were returned and detailed classic branch-protection reads are unavailable. Re-check the effective settings in [Repository Settings → Rules → Branches](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/branches). Configure required PR/check enforcement for `main`, and explicitly verify the `developer` workflow before relying on its protection.

## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates backend/browser behavior and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests configured dependency updates.
- [Local-only form safety workflow](.github/workflows/form-demo-safety.yml) compiles both Python scripts under `scripts/Dheeraj` and checks educational form demonstrations.
- [PowerShell syntax workflow](.github/workflows/validate-powershell-syntax.yml) parses tracked `.ps1` scripts on Windows without executing them.
- PR #105 and PR #106 each passed their exact-head pull-request validation before merging (14/14 checks each).
- PR #111 merged the correction for the workflow's old validator path, the validator's stale repository-root calculation, and the newsletter style-block parser false negative. Its exact PR head passed 14/14 reported checks. All five push-triggered workflows on the resulting `main` commit `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` subsequently passed, including CodeQL.
- CI results are commit-specific. Verify exact-head checks before merging any future PR.
- The nested-tree workflow reports differences; it is not an equality gate.
- Complete code-scanning, Dependabot-alert, secret-scanning, push-protection, and account-level security inventories were not available through the integration. No zero-alert claim is made; review the repository Security tab and account security overview directly.

## Learning-tree reconciliation status

The latest path-level audit for synchronized commit `2c29e` compared 893 paths between canonical `Prayag Gaikwad/` and legacy nested `Full-Stack-Development/Prayag Gaikwad/`: 145 identical, 349 line-ending-only, 32 content-different, 6 canonical-only, and 361 nested-only. These results are not permission to overwrite or delete either tree. Keep the legacy copy intact until the content differences and one-sided files have been reviewed individually.

## Two-PC recovery requirement

The [Windows recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) and [backup helper](scripts/New-WindowsRepositoryBackup.ps1) are documented, but execution, independent storage, hash verification, and restore tests on both PCs have not been evidenced in this audit. Run the checklist separately on each machine, inspect nested repositories/submodules and local state, create private encrypted backups, copy each to independent storage, verify hashes, and restore-test from those independent copies. Do not upload backup archives to GitHub; ignored files may contain secrets or personal data.

## Remaining issue trackers

Five repository issues remain open and should stay open until their acceptance criteria are evidenced: [#28](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28) (two-PC backups), [#37](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/37) (account-wide health remediation), [#53](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/53) (branch protection coverage), [#64](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/64) (security remediation), and [#66](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/66) (account-wide audit snapshot).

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
5. Push a focused change and open a pull request to `main`.
6. Wait for exact-head required checks and review feedback; resolve findings before merging.
7. After merge, verify the target branch SHA and relevant workflow results.

See the [12 December 2026 live repository audit](docs/live-github-audit-2026-12-12.md) for current remote evidence, cleanup decisions, PR disposition, branch retention, CI results, and remaining owner-side tasks.
