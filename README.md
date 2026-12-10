# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Last live remote audit:** 10 December 2026
- **Primary-branch synchronization:** `main` and `Developer` were revalidated as identical after the 10 December documentation merges; see the [live branches page](https://github.com/prayaggaikwad96/Full-Stack-Development/branches) for their current SHAs.
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> The [10 December 2026 live repository audit](docs/live-github-audit-2026-12-10.md) is the dated record of repository synchronization, pull-request history, CI, and remaining verification. PRs [#99](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/99) and [#100](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/100) synchronized `Developer` with `main`; PRs [#102](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/102), [#103](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/103), [#104](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/104), [#105](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/105), and [#106](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/106) completed synchronization-related documentation and governance corrections. After PR #106, a fresh remote comparison again confirmed `main` and `Developer` identical (0 ahead / 0 behind); use the [live branches page](https://github.com/prayaggaikwad96/Full-Stack-Development/branches) for their current SHAs rather than relying on a hard-coded hash in this README. Both primary branch objects report `protected=true`, but the API summaries still report required-status-check enforcement off with empty contexts and no active rulesets were returned. Verify the effective policy in [Branch and Ruleset settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules) before relying on protection flags. Retain the CodePilot archive and 7 December audit branch because they contain unique history. The `docs/repository-status-2026-12-10` branch remains a cleanup candidate only after confirming neither local worktree uses it and preserving a verified backup. Use the live [Pull Requests page](https://github.com/prayaggaikwad96/Full-Stack-Development/pulls) for changing PR inventory; closed PR records are historical project history, not cleanup targets. Five distinct tracking issues remain open until their acceptance criteria are evidenced.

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
- `docs/github-main-branch-ruleset.json` — importable protection-ruleset template for `main`; a template is not itself proof that a ruleset is active. See [the setup guide](docs/BRANCH_PROTECTION_SETUP.md).

## Branch workflow and synchronization

- `main` is the default branch and published source of truth. Direct-push protection was observed: GitHub rejected a direct push with GH006 and reported that changes must be made through a pull request, with 10 required check contexts expected.
- `Developer` is the daily development branch. The owner-configured rule now permits direct pushes; the owner’s direct-push test succeeded on 10 December 2026.
- The `Developer` rule screenshot showed force pushes and branch deletions disabled. The direct-push workflow does not make failed CI a pre-push gate; review push-triggered checks and fix failures promptly.
- Use `Developer` for daily work from both PCs. Fetch and pull before starting on either PC; commit and push after finishing. Do not work on the same branch concurrently from both PCs without first synchronizing.
- Promote stable work through a pull request from `Developer` to `main`. After a merge to `main`, merge `origin/main` into `Developer` and push the result.
- Keep force pushes disabled. Never reset, rewrite history, or delete primary or recovery refs as a synchronization shortcut.
- Review learning-content changes as content, not as routine maintenance. A mergeable pull request is not automatically approved for merge.

### Current remote synchronization

After PR #107 merged, a fresh remote comparison confirmed that `main` and `Developer` are identical (0 commits ahead / 0 behind). See the [live branches page](https://github.com/prayaggaikwad96/Full-Stack-Development/branches) for current SHAs and the dated live audit for exact-SHA CI and governance evidence. Remote equality does not prove that both local Windows worktrees are current, backed up, or restore-tested.

### Branch retention

- Retain `main` and `Developer` as the primary branches.
- Retain `archive/codepilot-feature-history-before-sync-2026-10-27`: it has 36 commits not reachable from `main`.
- Retain `docs/live-github-audit-2026-12-07` for now: it is the source branch of closed/superseded PR #94 and contains two branch-only commits. Review its historical report before considering removal.
- `docs/repository-status-2026-12-10` is the source branch of closed duplicate PR #101. Its README, branch-guide, and audit edits have been superseded by merged PR #102; it is a cleanup candidate after confirming no local worktree needs it. The connected GitHub integration cannot delete branch refs.
- The `docs/live-github-audit-2026-12-10` source branch was automatically removed after PR #102 merged.
- The branch-reachability workflow is audit-only and never deletes refs. Do not delete branches solely because they are old, behind, or associated with a closed PR.

### Protection evidence and limits

The `main` settings and direct-push rejection were observed through the owner's GitHub UI/terminal screenshots. The Developer settings and successful direct push were also observed through screenshots. The connected integration cannot independently read the complete classic branch-protection rule details or write rulesets. Re-check the effective rules in [Repository Settings → Rules → Branches](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/branches) after policy edits. Keep `main` PR-required with its required checks; keep Developer direct-push enabled while force pushes and deletions remain disabled.

## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates backend/browser behavior and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests configured dependency updates.
- [Local-only form safety workflow](.github/workflows/form-demo-safety.yml) checks educational form demonstrations.
- PR #105 and PR #106 each passed their exact-head pull-request validation before merging (14/14 checks each).
- The post-PR #106 push validation and exact primary commit results are recorded in the dated [live audit](docs/live-github-audit-2026-12-10.md). Check results are commit-specific; verify the exact candidate SHA for future changes.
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

See the [10 December 2026 live repository audit](docs/live-github-audit-2026-12-10.md) for current remote evidence, cleanup decisions, PR disposition, branch retention, and remaining owner-side tasks.
