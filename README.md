# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Latest remote audit:** 18 December 2026 (post-PR #119 verification)
- **`main` at post-merge baseline:** `f01b5cc25939648e0225d9c26248f97a83371808`
- **Development branch:** lowercase `developer` at `3ddc16c05addc646af74473cd5e8865dec7322aa`; 1 commit behind `main` at that baseline
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> Security PR #117 was squash-merged on 17 December 2026 and upgraded both CodeQL Action steps to immutable upstream v4.39.7. Documentation PR #119 merged on 18 December 2026 at `f01b5cc25939648e0225d9c26248f97a83371808`, whose parent was the former shared primary SHA `3ddc16c05addc646af74473cd5e8865dec7322aa`. The `developer` ref remains at that parent and is now 1 commit behind `main`; this follow-up documentation PR would add one more documentation-only main commit if merged. All five push workflows on the PR #119 merge commit completed successfully at the post-merge verification capture. PR #119's exact head also passed its six pull-request workflows before merge. These results verify remote checks only, not either Windows worktree or external backups. Both primary refs report `protected=true`, but detailed protection reads return HTTP 403 and the rulesets endpoint returns zero active rulesets. Effective enforcement must be verified in GitHub Settings. Keep issue #28 open and do not advance `developer` until both PCs have independent backups, SHA-256 verification, and successful restore tests. Preserve unique-history and recovery branches.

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

At the post-PR #119 audit baseline on 18 December 2026:
- `main`: `f01b5cc25939648e0225d9c26248f97a83371808`
- `developer`: `3ddc16c05addc646af74473cd5e8865dec7322aa`
- GitHub comparison: `main` is 1 commit ahead; `developer` is 0 commits ahead.

PR #119 changed documentation only. This follow-up PR proposes one additional documentation-only commit to `main`; after it merges, `main` will be 2 commits ahead of `developer`. Do not fast-forward, reset, rebase, or otherwise synchronize `developer` until issue #28's independent backup, SHA-256, and restore-test requirements are evidenced. Remote-ref comparison is not evidence that either Windows worktree is backed up or clean.

### Branch inventory and retention

The audit capture contains **10 branch refs**: 8 persistent refs and 2 temporary documentation refs. The temporary refs do not represent maintained source or recovery lines.

| Branch | Head SHA at audit capture | Ahead of `main` | Behind `main` | Disposition |
| --- | --- | ---: | ---: | --- |
| `main` | `f01b5cc25939648e0225d9c26248f97a83371808` | 0 | 0 | Keep; default |
| `developer` | `3ddc16c05addc646af74473cd5e8865dec7322aa` | 0 | 1 | Keep; protected primary branch; synchronization gated by issue #28 |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | `b0d266c1a748bb2efb769f8d365059d66950953a` | 38 | 465 | Preserve unique CodePilot/recovery history |
| `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0` | `cc859ffcf37dc38b138738c0d7e9daab354864fc` | 3 | 10 | Superseded CodeQL update; retain pending backup/content review |
| `docs/live-github-audit-2026-12-07` | `1f97a379e9ec4ea375c2ba3a7762f804df1889f8` | 4 | 39 | Preserve historical audit commits |
| `docs/live-github-audit-2026-12-12` | `ca1eb6fe3e309b75b2315cdb415fc219d1a594cf` | 4 | 13 | Preserve dated audit history |
| `docs/repository-status-2026-12-10` | `239ec55689e9a60a8b5a8408e0927505e4ca24fc` | 8 | 27 | Preserve unique governance documentation |
| `fix/form-demo-safety-script-path-2026-12-12` | `8b5d65b9d97d1271a9eb240809c796a0b16d1443` | 5 | 14 | Superseded implementation; retain pending backup/content review |
| `docs/post-merge-audit-2026-12-18` | `f01b5cc25939648e0225d9c26248f97a83371808` | 0 | 0 | Temporary follow-up PR branch; auto-delete on merge |
| `docs/branch-health-refresh-2026-12-18` | `f01b5cc25939648e0225d9c26248f97a83371808` | 0 | 0 | Empty ref with no associated open PR; safe cleanup candidate, deletion must be done in GitHub UI |

All six history-bearing secondary branches received `docs/GITHUB_BRANCH_HEALTH_2026-12-18.md` as a documentation-only addition. This PR proposes adding the same snapshot to `main`. The protected `developer` branch remains unchanged while issue #28's backup and restore gate is open.

PR #119's temporary source branch `docs/live-github-audit-2026-12-18` was automatically deleted on merge. The separate empty `docs/branch-health-refresh-2026-12-18` ref is the only additional no-unique-commit cleanup candidate found. The connected integration has no branch-deletion action; after confirming it remains unused, delete that empty ref from the repository's Branches UI.

Every history-bearing secondary branch has commits not reachable from `main`. The archive, dated audit, governance, Dependabot and form-safety refs are **not safe to delete by ancestry**. The Dependabot and form-safety work is superseded in purpose, but their branch-only commits remain unique. Keep them until both-PC independent backups are restore-tested and their unique commits receive a content-level retention review. The repository's `.github/workflows/cleanup-redundant-branches.yml` is report-only and never deletes refs.

PR #119 is merged. PR #35 and PR #94 remain closed without merging as historical records. Do not reopen or delete PR records to reduce counts; branch retirement is a separate decision.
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
- PR #119's merged main commit is `f01b5cc25939648e0225d9c26248f97a83371808`. Its five push workflows all completed successfully at the post-merge verification capture: CodeQL, CodePilot tests, repository consistency, local-only form-demo safety, and root gitignore validation. The prior 24-check result belongs to parent SHA `3ddc16c05addc646af74473cd5e8865dec7322aa`, not the new merge commit.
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

See [post-merge verification dated 18 December 2026](docs/post-merge-verification-2026-12-18.md) for the current remote state and cleanup decisions. The [18 December live audit](docs/live-github-audit-2026-12-18.md) is retained as a historical pre-merge snapshot.
