# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Latest remote audit:** 18 December 2026
- **Latest `main` commit:** `f01b5cc25939648e0225d9c26248f97a83371808`
- **Development branch:** lowercase `developer`, currently 1 commit behind `main`; synchronization remains gated by issue #28
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> [!IMPORTANT]
> Security PR #117 merged on 17 December 2026 and upgraded both CodeQL Action steps to the verified immutable v4.39.7 commit. PR #119 merged on 18 December 2026 at `f01b5cc25939648e0225d9c26248f97a83371808` with documentation-only changes. `main` is now 1 commit ahead of lowercase `developer` (`3ddc16c05addc646af74473cd5e8865dec7322aa`). Do not fast-forward `developer` until both Windows PCs have independent backups, SHA-256 verification, and successful restore tests. The merged PR's exact head passed 14/14 checks; the new main commit returned 12 check runs, 11 successful and CodeQL still in progress at the latest audit. The branch list has eight refs; no secondary branch is proven safe to delete because every one retains unique commits. Both primary refs report `protected=true`, but rulesets are absent and detailed protections are inaccessible to the integration. Effective enforcement remains unverified. Complete security-alert inventories and local recovery remain outstanding. The uppercase `Developer` ref is absent.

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

As of 18 December 2026, after PR #119:
- `main`: `f01b5cc25939648e0225d9c26248f97a83371808`
- `developer`: `3ddc16c05addc646af74473cd5e8865dec7322aa`
- GitHub comparison: `main` is 1 commit ahead; `developer` is 0 commits ahead.

The difference is the documentation-only PR #119 merge. Do not fast-forward `developer` until issue #28's two-PC backup, SHA-256, and restore-test requirements are completed. This does not authorize resetting or rewriting either local worktree.

### Branch inventory and retention

The live branch inventory contains **eight refs** after PR #119 merged and its head branch was automatically deleted:

| Branch | Live purpose / evidence | Disposition |
| --- | --- | --- |
| `main` | Default/published branch; current head `f01b5cc` | Keep; protected summary present, effective rules need verification |
| `developer` | Daily development branch; 1 commit behind main | Keep; do not fast-forward until issue #28 backup and restore gate |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 37 commits not reachable from main after documentation-only refresh | Preserve recovery history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | 2 branch-only commits; older CodeQL v4.39.6 update is superseded by PR #117 | Preserve pending verified backup and content-level review |
| `docs/live-github-audit-2026-12-07` | 3 branch-only commits; historical audit source | Preserve audit history |
| `docs/live-github-audit-2026-12-12` | 3 branch-only commits; dated audit history | Preserve audit history |
| `docs/repository-status-2026-12-10` | 7 branch-only commits; governance/status history | Preserve audit history |
| `fix/form-demo-safety-script-path-2026-12-12` | 4 branch-only commits; old implementation superseded on main | Preserve pending verified backup and content-level review |

All six secondary branches now contain the current `docs/GITHUB_BRANCH_HEALTH_2026-12-18.md` snapshot. The old PR #119 head branch was deleted automatically after its merge. Every remaining secondary branch still contains commits not reachable from main; none is proven safe to delete. The Dependabot and form-safety work is superseded in current behavior but their unique commits must be reviewed and backed up before deletion.

There are **zero open pull requests** at this audit point. PR #119 merged successfully. Closed PR records are historical project context and should not be deleted or reopened merely to change counts.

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
- PR #119 merged on 18 December at `f01b5cc25939648e0225d9c26248f97a83371808`; its exact head passed 14/14 check runs before merge. On the resulting main commit, 12 check runs were returned: 11 succeeded and CodeQL was still in progress at the latest audit. Main is 1 commit ahead of developer, pending the two-PC recovery gate.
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

See the [18 December 2026 live repository audit](docs/live-github-audit-2026-12-18.md) and [branch health snapshot](docs/GITHUB_BRANCH_HEALTH_2026-12-18.md) for current remote evidence, branch retention, CI results, and remaining owner-side tasks.
