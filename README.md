# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Latest remote audit:** 18 December 2026
- **Primary branch baseline:** `main` and lowercase `developer` were verified identical at synchronization checkpoint `712c77e955b348b3258f700f0752c68329c100ae`; subsequent documentation-only status edits are fast-forwarded to both.
- **Live branch inventory:** 13 refs at audit capture.
- **Open pull requests:** none. Draft documentation PRs #120, #122, and #123 were closed as superseded after their changes were incorporated.
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> PR #117 updated the CodeQL Action steps to immutable upstream v4.39.7. The lowercase `developer` ref was safely fast-forwarded to `main` with an expected-head check; the two remote refs were then verified identical. This is remote GitHub evidence only. The current exact-SHA check collection still contained queued/in-progress runs, including CodeQL, at audit capture. The two Windows worktrees, private backups, SHA-256 evidence, and restore tests remain unverified. Both primary refs report `protected=true`, but the rulesets endpoint returned zero active rulesets and detailed classic-protection reads returned HTTP 403 to the integration. Verify effective settings in GitHub before relying on them. The uppercase `Developer` ref is absent. Preserve unique-history branches until content review and independent recovery evidence are complete.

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

As verified at the 18 December 2026 synchronization checkpoint:
- `main`: `712c77e955b348b3258f700f0752c68329c100ae`
- `developer`: `712c77e955b348b3258f700f0752c68329c100ae`
- GitHub comparison: **0 commits ahead / 0 commits behind**.

The equality was confirmed with GitHub's compare endpoint (0 ahead / 0 behind). This proves remote branch equality only. It does **not** complete issue #28: both Windows worktrees, untracked/ignored files, nested repositories, independent backups, SHA-256 verification, and restore tests still require local evidence.

### Branch inventory and retention

The live branch listing returned 13 refs at audit capture:

| Branch | Purpose / evidence | Disposition |
|---|---|---|
| `main` | Default/published source | Keep |
| `developer` | Primary development branch | Keep; maintain safe fast-forward alignment with `main` |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | CodePilot and recovery history | Preserve |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | Superseded CodeQL update with unique commits | Preserve pending backup/content review |
| `docs/branch-health-developer-2026-12-18` | Closed PR #122 source; report already present on both primary branches | Preserve branch and PR history pending backup/content review |
| `docs/branch-health-refresh-2026-12-18` | Closed PR #120 source; its documentation was incorporated on primary branches | Preserve branch and PR history pending backup/content review |
| `docs/current-state-audit-2026-12-18` | Separate audit-branch history; its principal current docs were refreshed, but GitHub comparison still reports divergence | Preserve pending full content and ancestry review |
| `docs/live-github-audit-2026-12-07` | Historical audit | Preserve |
| `docs/live-github-audit-2026-12-12` | Historical audit | Preserve |
| `docs/post-merge-audit-2026-12-18` | Closed PR #121 source; distinct documentation history | Preserve pending review |
| `docs/remote-sync-audit-2026-12-18` | 6 commits ahead / 2 behind `main`; contains distinct local recovery checklist changes | Preserve unique content |
| `docs/repository-status-2026-12-10` | Historical governance snapshot | Preserve |
| `fix/form-demo-safety-script-path-2026-12-12` | Superseded form-safety fix with unique commits | Preserve pending backup/content review |

All eleven secondary refs retain separate branch histories. The principal current documents on `docs/current-state-audit-2026-12-18` were refreshed, but GitHub still reports divergent branch history; preserve it pending full review. No secondary branch has been proven safe to delete. The remote-sync audit branch includes distinct recovery checklist work. Keep issue #28 open until independent backups and restore tests are evidenced. The remote-sync audit branch contains distinct recovery checklist changes. Keep issue #28 open until independent backups and restore tests are evidenced.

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
- After the non-force fast-forward, `main` and `developer` were verified identical at `712c77e955b348b3258f700f0752c68329c100ae`. The latest exact-SHA check collection contained completed successes and queued/in-progress records, including CodeQL in progress; do not claim the complete check set is green until all applicable runs finish.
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

See the [18 December 2026 live repository audit](docs/live-github-audit-2026-12-18.md) for current remote evidence, cleanup decisions, PR disposition, branch retention, CI results, and remaining owner-side tasks.
