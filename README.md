# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **Live GitHub recheck:** 24 December 2026
- **Remote branch synchronization:** `main` and lowercase `developer` both point to `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` (0 ahead / 0 behind).
- **Current branch inventory (24 December 2026):** seven refs: `main`, `developer`, `archive/codepilot-feature-history-before-sync-2026-10-27`, `chore/live-github-health-2026-12-23`, `fix/codeql-dom-xss-selection-status`, `fix/dom-xss-focused-2026-12-24`, and `fix/rps-portable-paths-2026-12-24`.
- **Open pull requests:** [#125 — live GitHub health and governance](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/125) (draft documentation refresh), [#126 — make RPS assets portable](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/126) (draft, two files), and [#127 — focused DOM-XSS remediation](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/127) (draft, one file). PR #124 was closed as superseded by #127; its old branch is retained pending safe manual cleanup.

- **Recent automation:** all 24 check-run records returned for the current shared `main`/`developer` SHA completed successfully; PR-head checks are tracked separately.
- **Branch governance:** `main` and `developer` report `protected=true`; the rulesets endpoint returned no rulesets. Detailed classic branch-protection reads return HTTP 403 to the connected integration, so exact required-check, review, bypass, force-push, and deletion settings remain unverified.
- **Security visibility:** this repository has CodeQL and Dependabot configuration, but the connected integration could not retrieve complete Dependabot, code-scanning, or secret-scanning alert inventories. Do not infer zero open alerts.
- **Pull-request gate:** verify all required workflows on each PR's exact current head SHA before merge; check results from an older commit do not validate a newer head.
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
- `docs/GITHUB_BRANCH_HEALTH_2026-12-18.md` — historical 18 December branch, PR, CI, governance, and retention snapshot.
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

At the live recheck on 24 December 2026, `main` and lowercase `developer` both point to `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` (0 ahead / 0 behind). All 24 check-run records returned for that exact shared primary-branch SHA completed successfully.

The archival ref `archive/codepilot-feature-history-before-sync-2026-10-27` is present at `6c68a09756d30a004f2519dab06c9da7494005c8`. Its comparison shows 36 commits ahead / 534 behind `main`, including unique CodePilot source, tests, licence, README, launcher, and workflow history. Preserve it; do not merge it into the primary branches or delete it as cleanup.

PR #124 was closed as superseded on 24 December after its PR-specific diff remained ambiguous in the pull-request file listing. Its security change was recreated from current `main` in PR #127 as a one-file, one-commit focused draft. PR #127's exact-head CI/CodeQL checks are pending or queued; keep it draft until every required check completes successfully and the patch receives review. The superseded #124 branch remains visible as `fix/codeql-dom-xss-selection-status`; no branch deletion was performed.

The RPS HTML portability defect was verified directly on `main`: the HTML referenced CSS and JavaScript through a machine-specific Windows drive path, and the CSS contained a malformed external image URL. PR #126 contains only the two-file correction (repository-relative asset paths and the existing self-contained gradient fallback); all 14 reported exact-head checks, including CodeQL, completed successfully; the PR is marked ready for review.

PR #125 remains a draft documentation refresh. Its previous head passed 14/14 returned checks, but this audit correction adds new commits to the documentation branch and therefore requires fresh exact-head CI/CodeQL validation before review or merge.

### Branch inventory and retention

The live 24 December 2026 branch inventory contains seven refs: `main`, `developer`, the CodePilot archive branch, the PR #125 documentation branch, the superseded PR #124 security branch, the PR #126 RPS portability branch, and the focused PR #127 DOM-XSS branch. The archive contains unique history and is preserved. Keep the three active PR head branches while their PRs are open. The superseded #124 head is retained as a historical reference until the replacement security PR is accepted and safe manual cleanup is possible. No primary or recovery ref was deleted.

The repository setting `delete_branch_on_merge=true` is enabled, so GitHub is configured to delete head branches automatically after successful merges. The connected GitHub actions do not expose a branch-delete operation for manually deleting a closed PR head.

The cleanup workflow `.github/workflows/cleanup-redundant-branches.yml` is report-only with read-only contents permission. It does not delete or rewrite refs. Do not treat historical or backup branches as disposable based only on age or apparent reachability.

The repository has **116 pull-request records**: 3 open (#125, #126, and #127) and 113 closed (79 merged; 34 closed without merging). PR #124 was closed as superseded after a clean replacement was opened. Historical closed PR records remain intact; they are not deletion targets.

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
- The current shared `main`/`developer` SHA `9984a6af0cc9f6401f50fd2d394c8411c59f4a51` has 24 returned check-run records, all completed successfully. Check results for open pull requests must be verified separately on their exact current head SHAs.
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

See the [historical 18 December 2026 branch-health report](docs/GITHUB_BRANCH_HEALTH_2026-12-18.md) for its dated snapshot; the live state is summarized above and must be rechecked before future changes.
