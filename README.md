# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Latest remote audit:** 18 December 2026
- **Latest `main` commit:** `3ddc16c05addc646af74473cd5e8865dec7322aa`
- **Development branch:** lowercase `developer`, synchronized with `main` (0 ahead / 0 behind)
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> Security PR #117 was squash-merged on 17 December 2026 and upgraded both CodeQL Action steps to the verified immutable v4.39.7 commit. As of 18 December, `main` and lowercase `developer` are synchronized at `3ddc16c05addc646af74473cd5e8865dec7322aa` (0 ahead / 0 behind). GitHub returned 24 check-run records for this exact SHA; all were completed successfully. This verifies remote refs and commit checks only, not either Windows worktree or external backups. Both primary refs report `protected=true`, but direct reads of detailed required-check settings return HTTP 403 and the rulesets endpoint returns zero active rulesets. Effective enforcement must therefore be verified in GitHub Settings. The uppercase `Developer` ref is absent. Preserve unique-history and recovery branches until independent backups and restore tests are evidenced.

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

- `main` is the default branch and published source of truth. Changes should be promoted by pull request, with exact-head CI checks passing before merge.
- Lowercase `developer` is the intended daily development branch. It is case-sensitive; do not recreate or substitute the old uppercase `Developer` ref.
- Use `developer` for daily work only after fetching and checking local state on the relevant PC. Do not work concurrently from both PCs without synchronizing first.
- Promote stable work through a pull request from `developer` to `main`. After merging to `main`, fast-forward `developer` only after both PCs have independent backups, verified hashes, restore tests, and a review of local-only changes.
- Keep force pushes and deletion disabled on both primary refs. Never reset, rewrite history, or delete recovery refs as a synchronization shortcut.
- Review learning-content changes as content, not as routine maintenance. A green CI run or mergeable flag does not replace review of the full diff.

### Current remote synchronization

As of 18 December 2026:
- `main`: `3ddc16c05addc646af74473cd5e8865dec7322aa`
- `developer`: `3ddc16c05addc646af74473cd5e8865dec7322aa`
- GitHub comparison: 0 commits ahead / 0 commits behind.

The remote refs are synchronized. This does **not** complete issue #28: both Windows worktrees, untracked/ignored files, nested repositories, independent backups, SHA-256 verification, and restore tests still require local evidence.

### Branch inventory and retention

The live branch inventory contains nine refs as of this audit, including the temporary source branch for draft PR #119:

| Branch | Live purpose / evidence | Disposition |
| --- | --- | --- |
| `main` | Default/published branch | Keep; protected summary present, effective rules need verification |
| `developer` | Daily development branch | Keep; protected summary present, effective rules need verification |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 36 commits not reachable from `main`; includes CodePilot project history | Preserve recovery history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | One branch-only commit for the superseded CodeQL v4.39.6 update; PR #115 is closed unmerged and superseded by #117 | Cleanup candidate after verified backup and owner review |
| `docs/live-github-audit-2026-12-07` | Two branch-only commits; historical source for closed PR #94 | Preserve audit history |
| `docs/live-github-audit-2026-12-12` | Two branch-only commits; historical audit snapshot | Preserve audit history |
| `docs/repository-status-2026-12-10` | Six branch-only commits; includes prior governance documentation | Preserve until docs/local review |
| `docs/live-github-audit-2026-12-18` | Current 18 December README, protection-guide, and audit refresh; source branch for draft PR #119 | Keep until PR #119 is reviewed; automatic deletion on merge is enabled |
| `fix/form-demo-safety-script-path-2026-12-12` | Three branch-only commits; its old workflow/script changes are superseded by the corrected files on `main` | Cleanup candidate after verified backup and owner review |

The temporary `security/codeql-action-v4.39.7-2026-12-17` branch was automatically removed after PR #117 merged. The old Dependabot v4.39.6 branch and old form-demo fix branch are the only identified cleanup candidates: their PR/work is superseded on `main`, but both still contain branch-only commits. No branch has been deleted because issue #28's independent backup and restore requirements remain open. The connected GitHub integration exposes no branch-deletion operation. The archive and dated audit branches retain unique history and must be preserved.

This repository currently has one open draft PR: [#119](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/119), which contains this 18 December audit refresh. PR #35 and PR #94 remain closed without merging as historical records. Do not reopen or delete PR records to reduce counts. Closed PR history is permanent project context; branch retirement is a separate decision.

### Protection evidence and limits

GitHub branch metadata marks `main` and lowercase `developer` as protected. However, both currently report required-status-check enforcement `off` with no required contexts. The repository rulesets endpoint returns zero active rulesets. Detailed classic-protection reads return HTTP 403 to the connected integration, so the effective review, bypass, conversation-resolution, force-push, and deletion settings cannot be certified from this connection.

The seven account repositories were also checked at their default branches: each reports `protected=true`, but each reports required checks `off` with no required contexts, and each repository has zero active rulesets. This is not proof that all other protection controls are absent; it is evidence that required CI enforcement is not configured in the returned summaries. Use the owner-side Settings → Rules / Rulesets UI to configure and verify the intended policy. See [the setup guide](docs/BRANCH_PROTECTION_SETUP.md).

## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates backend/browser behavior and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests weekly GitHub Actions updates.
- [Local-only form safety workflow](.github/workflows/form-demo-safety.yml) compiles the Python scripts under `scripts/Dheeraj` and checks educational form demonstrations.
- [PowerShell syntax workflow](.github/workflows/validate-powershell-syntax.yml) parses tracked `.ps1` scripts on Windows without executing them.
- On 17 December 2026, PR #117 upgraded both CodeQL Action steps to the verified immutable v4.39.7 commit `536ab0cf61cdc964bbc218ac93b5274e7c297b2c`. GitHub's upstream release notes identify this release as the fix for GHSA-r4rr-x8p7-qv2x.
- On 18 December, `main` and `developer` were verified at the same SHA, `3ddc16c05addc646af74473cd5e8865dec7322aa`. GitHub returned 24 check-run records for that exact SHA; every returned record completed successfully, including CodeQL, repository invariants, local-only form safety, ignore validation, and the Python/Node compatibility matrix.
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
