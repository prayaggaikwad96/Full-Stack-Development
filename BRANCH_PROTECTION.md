# Branch Protection Baseline — 5 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

> **Historical 5 December baseline — not the current configuration.** The 10 December audit and [current setup guide](docs/BRANCH_PROTECTION_SETUP.md) supersede this baseline. Before PR #105, both primary branches were at `04f4571a2f5f619436c4ae52410bdf492847636d`; PR #105 then merged a documentation-only correction, and `Developer` was advanced by a non-forced fast-forward. The latest verified `main` and `Developer` SHA is now `b3363098b104488b9283092b4f0c794a3fd0bf47` (0 ahead / 0 behind). Both branch objects report `protected=true`, but their summaries still report required-status-check enforcement `off` with empty contexts, and no active rulesets were returned. Detailed classic-protection reads remain unavailable to the integration (HTTP 403). Verify the effective live settings in GitHub before relying on required-check enforcement, bypass, deletion, or force-push restrictions.

This is a point-in-time remote audit. Re-fetch GitHub state before making policy or synchronization decisions.

## Verified baseline

| Item | Result at audit capture |
| --- | --- |
| Default branch | `main` |
| Main SHA | `8d8f0b8da4866ace0adeb90ce769d410c141de03` |
| Developer SHA | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Main ahead / Developer behind | 130 / 0 commits |
| Main protected flag | `false` |
| Developer protected flag | `true` (effective settings not independently verified) |
| Repository rulesets | 0 returned |
| PR #35 | Open, draft; 351 files (41,007 additions; 739 deletions) |
| Exact main check runs | 25/25 completed successfully |
| Branch inventory | 38 refs: 2 primary, 20 other non-primary, 16 safety snapshots |

The compare confirms remote ancestry only. It does not prove local worktree synchronization, semantic equivalence, a clean local status, or recoverable backups from either PC.

## Protection status and owner action

At capture, `main` is unprotected and the repository rulesets collection is empty. The prepared [ruleset JSON](docs/github-main-branch-ruleset.json) is only a template; it is not active. Import it through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules) after checking the import preview and exact check names. Target exactly `refs/heads/main`, require pull requests and successful current checks, require conversation resolution, block branch deletion and non-fast-forward updates, and keep the bypass list minimal.

The prepared ruleset sets the required approval count to zero for a solo-maintainer workflow. This avoids a self-approval deadlock; seek independent human review whenever available. Confirm the ruleset is Active in GitHub before describing `main` as protected. The connected integration could not read classic branch-protection details (HTTP 403), so the full effective `Developer` rules remain unverified.

## Historical PR #35 synchronization gate (closed without merge)

PR #35 has since been closed without merging and is superseded by the completed PR #99/#100 synchronization. Do not reopen or merge it. The review and recovery safeguards below remain applicable to any future large-scale synchronization. A mergeable state or successful CI is not semantic approval.

Before any future large-scale synchronization:

1. Review every changed path, including learning examples, images/assets, renamed and removed files, project code, scripts, workflows, and documentation.
2. Review the canonical `Prayag Gaikwad/` tree against the legacy nested `Full-Stack-Development/Prayag Gaikwad/` tree. Do not overwrite either tree automatically.
3. Inspect both Windows worktrees, nested repositories/submodules, staged/unstaged changes, untracked/ignored files, local-only commits, and remote configuration.
4. On each PC, run the [Windows recovery checklist](docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md), create private encrypted Git/ref and working-tree backups, copy each to separate independent storage, verify SHA-256 hashes, and restore-test from the independent copy.
5. Activate and verify main protection.
6. Review all security alerts and enable the applicable repository security features.
7. Obtain independent review where available.
8. Re-fetch both refs, the exact PR diff, and required checks immediately before merging.

Remote safety refs preserve committed Git history only; they do not capture uncommitted, untracked, ignored, or local-only work. The backup helper and checklist are documented but have not been run or restore-tested on either PC.

## Branch retention

No branch is approved for deletion at this audit. All 20 other non-primary refs have branch-only history relative to `main`; retain and review their purpose and references. The 16 `safety/*` snapshots are behind `main` with no branch-only commits, but keep them until external recovery copies and restore tests are independently verified. Do not delete based on age, name, or apparent reachability alone.

## CI and security coverage

The 25/25 successful check-run records are point-in-time evidence for main SHA `8d8f0b8da4866ace0adeb90ce769d410c141de03`. They include push and pull-request events; repeat names can occur across events. The nested-tree workflow reports differences and is not a semantic equality gate. A green check inventory does not certify local recovery, browser QA, or the absence of security alerts.

The connected integration did not expose complete Dependabot, code-scanning, secret-scanning, push-protection, or account-wide security inventories. No zero-alert claim is made. Review the repository Security tab and account security overview directly.

## Local synchronization status

Neither Windows PC has been inspected in this remote audit. Local synchronization, local-only work, independent backup copies, SHA-256 verification, and restore tests remain unverified. Keep both primary branches and all recovery refs intact until these steps are complete.
