# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status


> [!NOTE]
> **Live remote status correction — 29 December 2026.** This paragraph supersedes older dated branch/PR counts and commit snapshots elsewhere in this README. The default branch is `main`; `main` and lowercase `developer` are identical at `d609ed2c64b428b8f7952a527522eada7b174148` (0 ahead / 0 behind). The pre-documentation baseline inventory was 7 branches. Creating this audit PR added its eighth remote branch, `docs/github-health-2026-12-29`; the live inventory is now 8 refs. Open PRs are #126 (RPS asset portability), #127 (DOM-XSS remediation), and #128 (this documentation refresh). PR #125 was closed without merging because its documentation snapshot was stale; its branch and commits are retained. Exact-head workflow snapshots queried for #126 and #127 each returned six successful runs. This is remote-only evidence: local worktrees and two-PC backups are not verified; effective branch-protection settings and complete security-alert inventories remain unverified because the connected integration cannot read them. See [the 29 December health audit](docs/GITHUB_HEALTH_AUDIT_2026-12-29.md).

- **Default branch:** `main`
- **Visibility:** Public
- **Latest remote audit:** 18 December 2026
- **Primary branch baseline (pre-refresh audit capture):** `main` and lowercase `developer` both pointed to `01c8ecc159350e0e6d43afd461b7c4530c14c25d`; the current branch-health report records the full 14-ref inventory and this documentation refresh.
- **Live branch inventory:** 14 refs at audit capture.
- **Open pull requests:** none. Draft documentation PRs #120, #122, and #123 were closed as superseded after their changes were incorporated.
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> At the 18 December 2026 11:30 IST remote audit capture, `main` and lowercase `developer` were identical at `01c8ecc159350e0e6d43afd461b7c4530c14c25d`. Nine workflow-run records existed for that exact SHA: eight succeeded and one CodePilot test remained pending. The live inventory contained 14 refs: eleven secondary branches have unique history, while `docs/final-primary-sync-2026-12-18` is identical to the primary commit. Both primary branches report `protected=true`, but the rulesets endpoint returned zero rulesets and detailed classic-protection reads returned HTTP 403. Local Windows worktrees, independent backups, SHA-256 verification, and restore tests remain unverified. See the current branch-health report for the complete snapshot.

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

Immediately before this documentation refresh, `main` and `developer` pointed to the same commit, `01c8ecc159350e0e6d43afd461b7c4530c14c25d` (0 ahead / 0 behind). The documentation refresh is committed without rewriting history; the resulting primary refs are verified again after the write.

The workflow records reported for that pre-refresh SHA are commit-specific. Re-fetch checks for the resulting documentation commit before treating its CI state as green. Remote ref equality does not verify either Windows worktree or satisfy issue #28.

### Branch inventory and retention

The live 18 December 2026 audit returned 14 refs: `main`, `developer`, and twelve secondary refs. Eleven secondary branches are diverged and contain branch-only commits, so preserve them pending content and backup review. `docs/final-primary-sync-2026-12-18` is the only secondary ref that currently points to the same commit as both primary branches (0 ahead / 0 behind); it is the only graph-level cleanup candidate, but no branch deletion was performed.

The scheduled/manual `.github/workflows/cleanup-redundant-branches.yml` workflow is report-only with read-only contents permission. It does not delete or rewrite refs. See [the current branch-health report](docs/GITHUB_BRANCH_HEALTH_2026-12-18.md) for the complete branch-by-branch SHA and ahead/behind inventory.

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
