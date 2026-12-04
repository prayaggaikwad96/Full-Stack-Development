# Full-Stack Development

A hands-on full-stack learning archive with web-development exercises and CodePilot Free, a local-first coding workspace built with Python, browser JavaScript, and Ollama.

## Repository status

- **Default branch:** `main`
- **Visibility:** Public
- **README maintenance update:** 4 December 2026
- **Last verified repository-state snapshot:** 4 December 2026
- **Account:** [@prayaggaikwad96](https://github.com/prayaggaikwad96)

This repository contains learning materials, practical examples, and software projects. Individual examples may be educational, incomplete, or dependent on their documented toolchains.

> [!IMPORTANT]
> Verified 4 December 2026 after the latest documentation merges: `main` is `a1eeacbad5f497109b3160cdfdb04e854fe4313d` and is 116 commits ahead of `Developer` (zero behind). This is remote graph compatibility only, not proof that either Windows worktree is synchronized or independently recoverable. `main` is unprotected and the live repository rulesets collection is empty. The current branch listing contains 39 refs (2 primary, 21 other non-primary, 16 safety snapshots), including the branch backing this documentation PR; preserve non-primary refs until unique history and independent recovery are reviewed. `Developer` reports protected and exposes 10 required check contexts, but its full effective settings remain unverified. At this snapshot, PRs #35 and #84 are open drafts; #35 is the 330-file synchronization proposal (40,011 additions and 738 deletions), and #84 is this documentation correction. PRs #74, #75, #76, #79, #82 and #83 are already merged. The current `main` / PR #35 head returned 26 completed successful check-run records across 14 distinct check names; some records repeat because both push and pull-request events ran. The nested-tree job is report-only, not proof of content equality. Local recovery tests and complete security-alert inventories have not been verified remotely. See [the branch-protection baseline](BRANCH_PROTECTION.md) and [the operational recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md).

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
- `docs/github-main-branch-ruleset.json` — importable protection ruleset for `main`; see [the setup guide](docs/BRANCH_PROTECTION_SETUP.md).

The archived nested-tree audit report records a point-in-time comparison. Its counts are not a guarantee that the two trees remain identical today. Keep the legacy nested copy until local repository/submodule state, unique files, and independent backups have been checked.

## Branch workflow and synchronization

- `main` is the default branch and the published source of truth.
- `Developer` is the development branch. GitHub reports it protected and exposes 10 required status-check contexts; detailed classic rules (independent reviews, bypass actors, force-push and deletion controls) could not be read through the connected integration.
- Preserve recovery and archive branches until their unique commits and content have been reviewed and independently backed up.
- Before synchronizing from either Windows PC, capture local state and verify independent backups using the [Windows recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md). Keep generated backup folders private; they may contain ignored secrets.
- Never force-push, reset, delete, or overwrite a primary or recovery ref as a shortcut to synchronization.
- Review learning-content changes as content, not as routine maintenance. A mergeable pull request is not automatically approved for merge.

### Live branch and protection snapshot — 4 December 2026

The current remote snapshot is maintained in [the 4 December live GitHub audit](docs/live-github-audit-2026-12-04-corrections.md). `main` is currently unprotected (`protected: false`), and the repository rulesets collection is empty. `Developer` reports `protected: true` and exposes 10 required checks, but its detailed review, bypass, force-push, and deletion settings remain unverified.

**Required owner action:** Import and verify the main-only ruleset described in [the branch protection guide](BRANCH_PROTECTION.md) and [the prepared JSON](docs/github-main-branch-ruleset.json). Do not claim protection until GitHub shows the ruleset as Active and the effective required checks are visible.

### Pull requests and synchronization

Always use the [live pull-request list](https://github.com/prayaggaikwad96/Full-Stack-Development/pulls) rather than a hard-coded README list. At this 4 December 2026 snapshot, PRs #35 and #84 are open drafts: #35 is the `main` → `Developer` synchronization proposal affecting 330 files (40,011 additions, 738 deletions), and #84 is this documentation-only correction. PRs #74, #75, #76, #79, #82 and #83 have already merged. PRs #80 and #81 were closed unmerged. See [the branch-protection baseline](BRANCH_PROTECTION.md) for current remote state and remaining gates. Do not infer approval from GitHub's `mergeable` flag or green CI alone.

## CI, quality, and security

- [CodeQL workflow](.github/workflows/codeql.yml) scans configured GitHub Actions, JavaScript/TypeScript, and Python code.
- [CodePilot test workflow](.github/workflows/codepilot-tests.yml) validates the backend, browser JavaScript, integration behavior, and supported Python/Node combinations.
- [Dependabot configuration](.github/dependabot.yml) requests configured dependency updates. Review generated pull requests and test them before merging.
- Use the [pull-request template](.github/pull_request_template.md) to document scope, tests, security hygiene, and compatibility.
- Use the [issue forms](.github/ISSUE_TEMPLATE) for bug reports and feature requests. Do not include secrets or private data.
- Report vulnerabilities privately according to [SECURITY.md](SECURITY.md).

A configured workflow is not proof that a particular commit passed. Check the latest workflow runs for the exact commit SHA being reviewed. Likewise, the existence of CodeQL or Dependabot configuration does not, by itself, prove that every alert, secret-scanning option, or account-level security control is enabled.

### Remaining operational verification

The following cannot be proven by a remote README update:

- Local Windows worktree status, uncommitted/untracked files, local-only commits, and nested repository/submodule state.
- Independently restorable backups and successful restore tests.
- Whether every branch and recovery reference has a current external backup.
- Exact-head CI success after each new commit.
- All repository and account security settings, including alert inventories and push-protection configuration.

Use the [4 December 2026 live GitHub audit](docs/live-github-audit-2026-12-04-corrections.md) for the current remote snapshot. The 1 December report is historical context only.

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
4. Confirm no secrets, credentials, generated artifacts, or unrelated files were introduced.
5. Push a focused branch and open a pull request.
6. Wait for the exact-head required checks and review feedback; resolve findings before merging.
7. After merge, verify the target branch SHA and relevant workflow results.

The CodePilot test workflow and repository-specific workflows may cover different paths. Do not infer that a passing workflow validates unrelated projects or all files in this learning archive.

## Contributing and community standards

- [Contributing guide](CONTRIBUTING.md) — branch workflow, local validation, and review expectations.
- [Code of Conduct](CODE_OF_CONDUCT.md) — community standards and reporting options.
- [Security policy](SECURITY.md) — private vulnerability disclosure.
- [Pull-request template](.github/pull_request_template.md) — review checklist.

## License and third-party material

Check the repository's current license and the license of each dependency or copied learning resource before redistribution. Do not infer that all files share one license merely from the presence of a license file in a subdirectory. Preserve required notices and attribution.
