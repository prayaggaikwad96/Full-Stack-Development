# Branch Protection Baseline — 29 December 2026

> **Current evidence addendum.** The remainder of this file contains historical baselines and must not be treated as current configuration.

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Live remote snapshot

- Default branch: `main`.
- `main` and lowercase `developer` are identical at `d609ed2c64b428b8f7952a527522eada7b174148` (0 ahead / 0 behind).
- Pre-documentation audit inventory: 7 refs; the subsequently created documentation branch `docs/github-health-2026-12-29` brings the current live inventory to 8 refs.
- Open PRs at the audit capture: #126 and #127. Draft PR #128 was subsequently opened for this documentation refresh; PR #125 was closed unmerged as superseded and its source branch retained.
- Exact-head PR-event workflow snapshots queried for #126 and #127 each returned six successful runs.
- The connected integration cannot read detailed classic branch-protection settings (HTTP 403); this audit did not change any protection settings. Do not infer effective rules from a `protected=true` summary.
- Security alert inventories, local worktrees, independent backups, SHA-256 verification, and restore tests remain unverified.

## Required owner-side verification

In GitHub repository Settings → Rules / Rulesets, verify that `main` is protected with pull requests required, the intended successful CI checks required by exact context name, conversation resolution enabled where appropriate, force pushes blocked, branch deletion blocked, and bypass access minimized. Apply a compatible policy to `developer` if direct pushes are not intended there. Confirm the active ruleset/rule in the UI after saving; do not assume an imported JSON template is active.

GitHub's official guidance: [protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), [managing branch protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule), and [rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets).

---

# Branch Protection Baseline — 5 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

> **Historical 5 December baseline — not the current configuration.** The [10 December live audit](docs/live-github-audit-2026-12-10.md) and [setup guide](docs/BRANCH_PROTECTION_SETUP.md) supersede this baseline. After PRs #105 and #106, `main` and `Developer` were again verified identical (0 ahead / 0 behind); consult the [live branches page](https://github.com/prayaggaikwad96/Full-Stack-Development/branches) for their current SHAs. Both branch objects report `protected=true`, but their summaries still report required-status-check enforcement `off` with empty contexts, and no active rulesets were returned. Detailed classic-protection reads remain unavailable to the integration (HTTP 403). Verify the effective live settings in GitHub before relying on required-check enforcement, bypass, deletion, or force-push restrictions.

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
