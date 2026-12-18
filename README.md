# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Latest remote audit:** 18 December 2026
- **Latest `main` commit:** `f01b5cc25939648e0225d9c26248f97a83371808`
- **Development branch:** lowercase `developer`, identical to `main` at `f01b5cc25939648e0225d9c26248f97a83371808` (0 ahead / 0 behind)
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> Security PR #117 was merged on 17 December 2026 and pinned the CodeQL Action to immutable upstream v4.39.7. PR #119 was merged on 18 December 2026 at `f01b5cc25939648e0225d9c26248f97a83371808`. The live remote `main` and lowercase `developer` refs now point to that exact same SHA (0 ahead / 0 behind). The current main commit has 24/24 successful check-run records. PR #120 and PR #122 remain open draft documentation proposals; PR #120 has 12/13 checks successful with CodeQL in progress, and PR #122 has 14/14 successful checks but its base advanced after branch creation. PR #121 is closed without merging; its source branch is preserved. The live inventory contains 11 refs. Effective branch-protection enforcement and complete security-alert inventories remain unverified, and issue #28's two-PC backup/restore requirements remain outstanding.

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
- `docs/GITHUB_BRANCH_HEALTH_2026-12-18.md` — live remote branch, PR, CI, governance, and retention snapshot.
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

Live GitHub recheck — 18 December 2026:
- `main`: `f01b5cc25939648e0225d9c26248f97a83371808`
- `developer`: `f01b5cc25939648e0225d9c26248f97a83371808`
- GitHub comparison: **0 commits ahead / 0 commits behind**.

The remote primary refs are identical. This does **not** complete issue #28: neither Windows worktree, local-only changes, independent backups, SHA-256 verification, nor restore tests have been verified.

### Branch inventory and retention

The live GitHub inventory contains **11 refs**. Ahead/behind counts below compare each branch with current `main`.

| Branch | Ahead | Behind | Disposition |
|---|---:|---:|---|
| `main` | 0 | 0 | Keep; default |
| `developer` | 0 | 0 | Keep; primary development branch |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 42 | 465 | Preserve unique CodePilot/recovery history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | 7 | 10 | Preserve unique commits pending backup/content review |
| `docs/branch-health-developer-2026-12-18` | 1 | 1 | Open draft PR #122; based on prior developer head |
| `docs/branch-health-refresh-2026-12-18` | 29 | 0 | Open draft PR #120; documentation proposal to main |
| `docs/live-github-audit-2026-12-07` | 8 | 39 | Preserve historical audit |
| `docs/live-github-audit-2026-12-12` | 8 | 13 | Preserve dated audit |
| `docs/post-merge-audit-2026-12-18` | 8 | 0 | Preserve unique documentation history from closed PR #121 |
| `docs/repository-status-2026-12-10` | 12 | 27 | Preserve governance history |
| `fix/form-demo-safety-script-path-2026-12-12` | 9 | 14 | Preserve unique commits pending backup/content review |

Every secondary ref contains commits not reachable from `main`. Some branch purposes have been superseded, but ancestry alone does not establish that their commits are disposable. No historical or recovery ref should be deleted until its contents have been reviewed and its unique commits have a verified independent backup.

There are two open draft documentation PRs: [#120](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/120) targets `main`, and [#122](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/122) targets `developer`. PR #121 is closed unmerged; its source branch is retained for history review.

### Protection evidence and limits

GitHub branch metadata marks `main` and lowercase `developer` as protected. The repository rulesets endpoint returns zero active rulesets. Detailed classic-protection reads return HTTP 403 to the connected integration. The effective pull-request requirements, required checks, review policy, bypass permissions, force-push restrictions, and deletion restrictions therefore remain unverified. Do not treat the `protected=true` summary as proof of a specific policy.

This audit covers only Full-Stack-Development. The other six account repositories have not been re-audited in this refresh; see issues #37 and #66 for the separate account-wide review.

## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates backend/browser behavior and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests weekly GitHub Actions updates.
- [Local-only form safety workflow](.github/workflows/form-demo-safety.yml) compiles the Python scripts under `scripts/Dheeraj` and checks educational form demonstrations.
- [PowerShell syntax workflow](.github/workflows/validate-powershell-syntax.yml) parses tracked `.ps1` scripts on Windows without executing them.
- On 17 December 2026, PR #117 upgraded both CodeQL Action steps to the verified immutable v4.39.7 commit `536ab0cf61cdc964bbc218ac93b5274e7c297b2c`. GitHub's upstream release notes identify this release as the fix for GHSA-r4rr-x8p7-qv2x.
- The current main commit `f01b5cc25939648e0225d9c26248f97a83371808` has 24/24 successful check-run records. Remote `main` and `developer` are identical at this SHA.
- PR #120 exact current head `fa71866a51463810deccc3f3b47fd990277d9b8a`: 12/13 checks succeeded and CodeQL is still in progress. PR #122 exact current head `c636f67d900929e3a73729c9496cdd75dd4ef299`: 14/14 checks succeeded; its source branch is 1 ahead / 1 behind the current base. Keep both drafts until their current diffs and base relationships are reviewed.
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

See the [18 December 2026 live repository audit](docs/live-github-audit-2026-12-18.md), [branch health snapshot](docs/GITHUB_BRANCH_HEALTH_2026-12-18.md), and [post-merge verification](docs/post-merge-verification-2026-12-18.md) for the current remote state, retention decisions, CI results, and remaining owner-side tasks.
