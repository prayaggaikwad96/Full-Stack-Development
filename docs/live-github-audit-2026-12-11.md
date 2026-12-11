# Live GitHub repository audit — 11 December 2026

## Scope and method

This is a remote-only audit of `prayaggaikwad96/Full-Stack-Development`, using the connected GitHub repository, branch, compare, pull-request, issue, commit-workflow, and repository-file endpoints. It does not inspect either Windows PC, read complete security-alert inventories, or change effective branch protection.

## Current repository and primary branches

- Repository: public, not archived; default branch: `main`.
- Latest observed primary commit: `74d32e8496d04942b45616525100b46aa0385b23`.
- Commit message: `Add named CSS grid example and update learning notes`.
- `main` and `Developer` both point to that exact commit. GitHub compare reports `identical`, **0 ahead / 0 behind**.
- Both primary branch objects report `protected=true`.
- At the baseline snapshot before this refresh branch was created, there were **0 pre-existing open pull requests** and five long-lived branch refs. During review, **PR #109** is the sole open pull request and its temporary head branch brings the live branch count to six. The latest previously merged governance/documentation PR was [#108](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/108).

## Remote branch inventory and retention

The baseline inventory, captured before the audit PR branch was created, contained five long-lived refs. PR #109 subsequently adds a temporary sixth ref, `docs/live-github-audit-2026-12-11`; it is a review branch, not a retained project branch:

| Branch | Compare to `main` | Disposition |
|---|---:|---|
| `main` | Primary | Retain |
| `Developer` | Identical (0/0) | Retain |
| `docs/live-github-audit-2026-12-11` | 2 ahead / 0 behind | Temporary PR #109 review branch; repository `delete_branch_on_merge` is enabled. |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 36 ahead / 447 behind | Retain; contains unique CodePilot application, workflow, license, and test history |
| `docs/live-github-audit-2026-12-07` | 2 ahead / 21 behind | Retain; contains a unique dated audit and two branch-only commits; associated with closed-unmerged PR #94 |
| `docs/repository-status-2026-12-10` | 6 ahead / 9 behind | Cleanup candidate only; associated with closed-unmerged PR #101 |

The only identified cleanup candidate is `docs/repository-status-2026-12-10`. Its branch-only diff is limited to `README.md`, `docs/BRANCH_PROTECTION_SETUP.md`, and `docs/live-github-audit-2026-12-10.md`; the useful current guidance has been superseded by merged documentation work on `main`. Do not delete it until confirming that neither local Windows worktree has it checked out, referenced, or containing unpushed work, and after preserving a verified independent backup.

The connected GitHub integration exposes no branch-ref deletion action. **No branch was deleted.** The archive and 7 December audit branches contain unique history and must be retained. Closed PR records are permanent project history, not cleanup targets. The branch-reachability workflow is report-only and never deletes refs.

## CI, Actions, and dependency automation

The latest observed primary commit has seven push-triggered workflow runs; all seven completed with `success`, including CodeQL, CodePilot tests, the nested-tree audit, root gitignore validation, and local-only form-demo safety.

The repository currently contains seven workflow files:
- branch-reachability audit;
- CodePilot tests;
- CodeQL;
- local-only form-demo safety;
- root gitignore validation;
- nested learning-tree audit;
- repository consistency audit.

Static review of these files found:
- external Actions references pinned to full 40-character commit SHAs;
- workflow-level `contents: read` permissions;
- no `pull_request_target` trigger;
- no `persist-credentials: true`;
- branch cleanup automation that only reports candidates and does not delete refs.

The CodeQL analysis job grants `security-events: write` for its scanning upload, while keeping repository content access read-only. This is an expected job-specific permission.

Dependabot is configured for weekly GitHub Actions updates. A recursive scan of the current 1,563-entry repository tree found no common dependency manifests or lockfiles for npm, Python, Rust, Go, Composer, Ruby, Maven/Gradle, or Docker. Do not add ecosystem entries until a corresponding manifest is introduced. No dependency changes were necessary in this audit.

## Branch protection and security limitations

Both `main` and `Developer` branch entries report `protected=true`. The connected integration cannot retrieve detailed classic branch-protection configuration (HTTP 403); no active repository ruleset was returned at capture. Therefore, the integration cannot independently verify the effective required-check list, strict-up-to-date behavior, bypass policy, force-push/deletion restrictions, or conversation-resolution requirements. Confirm the effective policy in GitHub's Rules / Branches settings.

Therefore, the connector cannot independently verify the effective pull-request requirement, strict check enforcement, bypass policy, force-push/deletion restrictions, or conversation-resolution requirements. The file `docs/github-main-branch-ruleset.json` is an importable **template**, not an active ruleset. Passing workflow runs do not prove that their check names are enforced as merge gates.

The integration also does not expose complete Dependabot alert, code-scanning alert, secret-scanning alert, push-protection, or account security inventories. No zero-alert or complete-security-clearance claim is made. Verify these in GitHub's [Security and analysis settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/security_analysis) and [Rules / Branches settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules).

## Open tracking issues — retain

The following five repository issues remain open and cover distinct work; do not close them merely to reduce counts:

- [#28 — two-PC Git backup and synchronization prerequisites](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28)
- [#37 — account-wide GitHub health remediation](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/37)
- [#53 — required-check governance on primary branches](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/53)
- [#64 — account-wide security remediation register](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/64)
- [#66 — account-wide audit snapshot](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/66)

## Local recovery and learning-tree work still outstanding

Remote branch equality does not establish that either Windows worktree is clean or current. On both PCs, inspect staged, unstaged, untracked, ignored, nested-repository, submodule, and local-only commit state. Create independent encrypted Git/ref and full-working-tree backups, verify SHA-256 hashes, and restore-test from separate storage before deleting any branch or performing risky synchronization.

The prior 10 December nested-tree report identified 32 content-different paths and 367 one-sided paths between the canonical and legacy learning trees. Those findings must be reviewed individually; do not bulk-copy, overwrite, or delete either tree. Re-run or inspect the latest nested-tree artifact before treating those historical counts as current.

The root `SECURITY.md`, `CONTRIBUTING.md`, and `CODE_OF_CONDUCT.md` are present. No root `LICENSE` file was found. Do not add a license automatically; the repository owner must select the intended license terms.

## Final disposition

- **Verified:** remote `main` and `Developer` are identical; seven latest push-triggered workflows pass on that primary SHA; PR #109 is the sole open review PR at capture; six refs are inventoried, including its temporary branch; workflow and Dependabot configuration reviewed.
- **Preserve:** `main`, `Developer`, CodePilot archive, 7 December audit branch, closed PR history, and five open tracking issues.
- **Cleanup candidate:** `docs/repository-status-2026-12-10`, only after local-worktree and independent-backup checks. It was not deleted because the connected integration has no branch-delete action.
- **Owner-side actions still required:** verify effective branch rules and security settings in GitHub; inspect and restore-test both Windows backups; review learning-tree differences; decide on a root repository license.

The baseline review did not change application code, learning examples, security settings, or historical PR records. The documented follow-up below merged the audit documentation, fast-forwarded `Developer`, and removed only the temporary PR #109 review branch through the repository's automatic merge cleanup.

## Post-merge verification — 11 December 2026

- PR [#109](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/109) merged successfully by squash at `8796764c0b68e018c8a6589800ffe561927350c1` (17:57 IST).
- The repository's `delete_branch_on_merge=true` setting removed the temporary `docs/live-github-audit-2026-12-11` review branch automatically. PR #109 is closed; the live PR list has zero open PRs.
- The post-merge remote inventory contains five refs: `main`, `Developer`, the CodePilot archive, the 7 December audit branch, and the 10 December repository-status branch.
- `Developer` was fast-forwarded to the PR #109 merge commit with a non-force ref update. `main` and `Developer` now point to the same SHA, with 0 ahead / 0 behind.
- The exact PR #109 head passed **14/14 checks**, including CodeQL, all eight Python/Node matrix combinations, repository invariants, local-only form safety, ignore validation, and nested-tree comparison.
- On the resulting primary merge commit, CodePilot tests, repository consistency, root ignore validation, and local-only form safety completed successfully; CodeQL was still running at the time of this post-merge snapshot. The Developer push-triggered local-only form safety run also passed. Verify the latest run status on the [Actions page](https://github.com/prayaggaikwad96/Full-Stack-Development/actions).
- No long-lived historical branch was deleted. The 10 December status branch remains a cleanup candidate only after verifying both local worktrees and an independent backup; this integration still exposes no branch-ref deletion action.
