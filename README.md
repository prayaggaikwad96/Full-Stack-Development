# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Live GitHub recheck:** 23 December 2026
- **Remote branch synchronization:** `main` and lowercase `developer` both point to `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` (0 ahead / 0 behind).
- **Current branch inventory (23 December 2026):** `main`, `developer`, `archive/codepilot-feature-history-before-sync-2026-10-27`, `chore/live-github-health-2026-12-23`, and `fix/codeql-dom-xss-selection-status`.
- **Open pull requests:** [#124 — Fix DOM XSS in grid selection status](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/124) (draft; 1 ahead / 4 behind, requires reconciliation and fresh exact-head CI) and [#125 — live GitHub health and governance](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/125) (draft; archive reference restored and invariant check now passes).
- **Recent automation:** the latest 10 workflow-run records returned for this repository all completed successfully on the current shared `main`/`developer` commit.
- **Branch governance:** `main` and `developer` report `protected=true`, but the branch API snapshot reports required-status-check enforcement `off` with no required contexts. The rulesets endpoint returned no rulesets. Treat effective merge gates as unverified until checked in repository Settings.
- **Security visibility:** this repository has CodeQL and Dependabot configuration, but the connected integration could not retrieve complete Dependabot, code-scanning, or secret-scanning alert inventories. Do not infer zero open alerts.
- **Local recovery:** matching GitHub branch heads do not prove that either Windows working copy is clean or backed up. Keep [issue #28](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28) open until both PCs have independent, hash-verified backups and a successful restore test.

This repository is a learning archive, so individual examples may be educational, incomplete, or dependent on their documented toolchains.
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
- `docs/GITHUB_BRANCH_HEALTH_2026-12-18.md` — shared current branch, PR, CI, governance, and retention snapshot.
- `scripts/New-WindowsRepositoryBackup.ps1` — local Windows Git/ref and working-tree backup helper; its remote-head snapshot records exact branch names, including a legacy uppercase `Developer` probe so an unexpected stale ref is visible; see [the two-PC recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md).
- `scripts/Dheeraj/check_local_only_form_demos.py` — static regression checks for local-only registration, inquiry, and newsletter examples.
- `.github/workflows/form-demo-safety.yml` — compiles the `scripts/Dheeraj` Python files and checks local-only form demo safety on pull requests and pushes.
- `.github/workflows/validate-powershell-syntax.yml` — parses tracked PowerShell scripts on Windows without executing them.
- `docs/github-main-branch-ruleset.json` — importable protection-ruleset template for `main`; a template is not itself proof that a ruleset is active. See [the setup guide](docs/BRANCH_PROTECTION_SETUP.md).

## Branch workflow and synchronization

- `main` is the default branch and published source of truth. Changes should be promoted by pull request, with exact-head CI checks passing before merge.
- Lowercase `developer` is the intended daily development branch. It is case-sensitive; do not recreate or substitute the old uppercase `Developer` ref.
- Use `developer` for daily work only after fetching and checking local state on the relevant PC. Do not work concurrently from both PCs without synchronizing first.
- Promote stable work through a pull request from `developer` to `main`. After merging to `main`, fast-forward `developer` only after both PCs have independent backups, verified hashes, restore tests, and a review of local-only changes.
- Keep force pushes and deletion disabled on both primary refs. Never reset, rewrite history, or delete recovery refs as a synchronization shortcut.
- Review learning-content changes as content, not as routine maintenance. A green CI run or mergeable flag does not replace review of the full diff.

### Current remote synchronization

At the live recheck on 23 December 2026, `main` and `developer` both point to `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` (0 ahead / 0 behind). No primary ref was changed during this audit.

The previously missing archival ref `archive/codepilot-feature-history-before-sync-2026-10-27` was restored at its documented tip `6c68a09756d30a004f2519dab06c9da7494005c8`. It contains 36 commits not reachable from current `main`, including CodePilot application code, tests, licence, documentation, and its workflow. Preserve it; its current comparison is 36 ahead / 534 behind `main`.

PR #125's repository consistency workflow was rerun after restoring the archive ref. The invariant job and all other returned checks passed on PR head `11f91443a87866cda2586afc1b76c26780958f30`. PR #125 remains a draft until the documentation is reviewed. PR #124 remains a draft and still requires reconciliation with current `main`, then fresh tests and CodeQL. Remote ref equality does not verify either Windows worktree or satisfy issue #28.

### Branch inventory and retention

The live 23 December 2026 branch inventory contains five refs: `main`, `developer`, `archive/codepilot-feature-history-before-sync-2026-10-27`, `chore/live-github-health-2026-12-23`, and `fix/codeql-dom-xss-selection-status`. Keep `main` and `developer` as the synchronized primary refs. Preserve the archive ref because it contains 36 unique commits of CodePilot application and recovery history. Keep the two PR head branches while PRs #124 and #125 remain open. The archive branch currently reports `protected=false`; configure protection against force-push and deletion in GitHub Settings when operationally appropriate.

The scheduled/manual `.github/workflows/cleanup-redundant-branches.yml` workflow is report-only with read-only contents permission. It does not delete or rewrite refs. Remote refs and PR history are reviewed separately; do not treat historical or backup branches as disposable based only on age.

PRs [#120](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/120), [#122](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/122), and [#123](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/123) were closed as superseded without merging after their documentation was incorporated. Their source branches and PR records are retained. PR #119 merged; PR #121 remains closed without merging. Closed PR records are historical context and are not cleanup targets.

### Protection evidence and limits

GitHub branch metadata marks `main` and lowercase `developer` as protected. The repository rulesets endpoint returned zero active rulesets. Detailed classic-protection reads return HTTP 403 to the connected integration, so the effective review, required-check, bypass, conversation-resolution, force-push, and deletion settings cannot be certified from this connection.

Use GitHub Settings → Rules / Rulesets to verify the effective policy. The `protected=true` summary does not prove that the intended controls are enforced. See [the branch-protection setup guide](docs/BRANCH_PROTECTION_SETUP.md).

## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates backend/browser behavior and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests weekly GitHub Actions updates.
- [Local-only form safety workflow](.github/workflows/form-demo-safety.yml) compiles the Python scripts under `scripts/Dheeraj` and checks educational form demonstrations.
- [PowerShell syntax workflow](.github/workflows/validate-powershell-syntax.yml) parses tracked `.ps1` scripts on Windows without executing them.
- On 17 December 2026, PR #117 upgraded both CodeQL Action steps to the verified immutable v4.39.7 commit `536ab0cf61cdc964bbc218ac93b5274e7c297b2c`. GitHub's upstream release notes identify this release as the fix for GHSA-r4rr-x8p7-qv2x.
- The pre-refresh SHA `01c8ecc159350e0e6d43afd461b7c4530c14c25d` had 9 workflow-run records (8 success, 1 pending CodePilot test); verify the new documentation commit separately.
- CI results are commit-specific. Verify the exact PR head before every merge; after merging, verify the new target-branch checks separately.
- The nested-tree workflow is a report-only comparison, not an equality gate. Review its report when learning-tree changes are proposed.
- Complete Dependabot-alert, code-scanning-alert, secret-scanning-alert, push-protection, and account-level security inventories remain unavailable through the connected integration. Do not claim zero alerts or complete security clearance; review each repository's Security tab and Security and analysis settings directly.

## Learning-tree reconciliation status

The latest documented path-level comparison is a historical 10 December 2026 baseline for commit `2c29e`: it compared 893 paths between canonical `Prayag Gaikwad/` and legacy nested `Full-Stack-Development/Prayag Gaikwad/` (145 identical, 349 line-ending-only, 32 content-different, 6 canonical-only, and 361 nested-only). No new path-level tree comparison was performed for the 18 December SHA. Do not treat the older report as current or overwrite/delete either tree until a fresh path-level review is completed.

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

See the [current 18 December 2026 branch-health report](docs/GITHUB_BRANCH_HEALTH_2026-12-18.md) for the latest remote evidence, cleanup decisions, PR disposition, branch retention, CI results, and remaining owner-side tasks.
