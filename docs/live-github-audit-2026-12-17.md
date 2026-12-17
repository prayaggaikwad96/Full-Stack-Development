# Live GitHub repository audit — 17 December 2026

**Repository:** [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)  
**Default branch:** `main`  
**Audit scope:** live remote refs, PR #117, selected issue trackers, workflow checks, branch-protection summaries, and repository rulesets.

## Summary

- PR #117 was squash-merged successfully on 17 December 2026. It updates the two CodeQL Action pins in `.github/workflows/codeql.yml` to the verified upstream v4.39.7 release commit.
- The merged `main` commit is `9110eaa0d00fa710641f539aa68aaf6aa0b1356d`. Its 12 reported check runs completed successfully.
- Lowercase `developer` remains at `aa0d1890433308e51f54b13ce19be44d7134a69c`, one commit behind `main`. It was not advanced because the two-PC backup, SHA-256, and restore-test prerequisites in issue #28 are still outstanding.
- Both primary refs report `protected=true`, but required-status-check enforcement is `off` and the context list is empty. The repository has zero active rulesets. Detailed classic branch-protection reads are blocked to the connected integration (HTTP 403).
- Eight remote branch refs remain. The temporary security branch for PR #117 was automatically removed after merge. No history-bearing/recovery branch was deleted.

## Security update: PR #117

PR #117 changed only the immutable commit pins for `github/codeql-action/init` and `github/codeql-action/analyze`, upgrading them to CodeQL Action v4.39.7 at commit `536ab0cf61cdc964bbc218ac93b5274e7c297b2c`. The upstream commit is verified. The upstream v4.39.7 release was published on 14 December 2026 and addresses GHSA-r4rr-x8p7-qv2x; the release notes recommend upgrading custom workflows.

- PR head: `a94cfdf31b061c82494e1892df060ce100df962e`
- Exact PR-head checks: 14/14 successful.
- Merge commit on `main`: `9110eaa0d00fa710641f539aa68aaf6aa0b1356d`
- Merged-main checks: 12/12 successful.
- The temporary head branch `security/codeql-action-v4.39.7-2026-12-17` was removed automatically after the merge.

PR #115's older v4.39.6 update was closed unmerged and superseded by #117. Its branch ref remains in the inventory and has not been deleted.

## Primary branch refs and protection

| Branch | SHA | Protected summary | Required status checks |
| --- | --- | --- | --- |
| `main` | `9110eaa0d00fa710641f539aa68aaf6aa0b1356d` | true | enforcement off; no contexts |
| `developer` | `aa0d1890433308e51f54b13ce19be44d7134a69c` | true | enforcement off; no contexts |

The comparison reports `main` one commit ahead and `developer` zero commits ahead. Do not fast-forward `developer` until the local recovery requirements are complete.

The rulesets endpoint returned an empty collection. Detailed classic-protection reads returned HTTP 403. The connected GitHub integration also does not expose a branch-protection/ruleset write operation. Consequently, required reviews, required-check policy, conversation-resolution policy, bypass access, deletion restrictions, force-push restrictions, and administrator enforcement must be treated as **unverified**, not as complete.

## Branch retention

The live inventory contains eight refs:

- `main` and `developer`: retain as the two primary refs.
- `archive/codepilot-feature-history-before-sync-2026-10-27`: retain; 36 commits are not reachable from `main`, including CodePilot history.
- `dependabot/github_actions/github-actions-minor-and-patch-691d920fc0`: retain pending backup review; it contains one branch-only commit for the superseded v4.39.6 CodeQL update.
- `docs/live-github-audit-2026-12-07`: retain; two branch-only commits preserve the historical audit for closed PR #94.
- `docs/live-github-audit-2026-12-12`: retain; two branch-only commits preserve the dated audit.
- `docs/repository-status-2026-12-10`: retain; six branch-only commits contain prior governance documentation.
- `fix/form-demo-safety-script-path-2026-12-12`: retain; three branch-only commits affect the workflow and validator and require content/local review.

No branch is considered safe to delete on the current evidence. Age, closed PR state, or being behind `main` is not enough to establish redundancy. The connector does not expose branch deletion. PR #35 and #94 remain closed unmerged historical records.

## CI and security visibility

The merged `main` commit passed 12/12 check runs: CodeQL analysis, repository invariants, local-only form-demo safety, ignore-rule validation, and the eight Python 3.12–3.15 / Node.js 22/24 matrix jobs. This is commit-specific CI evidence, not an account-wide security clearance.

Complete Dependabot-alert, code-scanning-alert, secret-scanning-alert, push-protection, and repository Security and analysis settings could not be retrieved or changed through the connected integration. No zero-alert claim is made.

## Outstanding owner-side work

1. In GitHub Settings, activate and verify the `main` ruleset described in [BRANCH_PROTECTION_SETUP.md](BRANCH_PROTECTION_SETUP.md) and [github-main-branch-ruleset.json](github-main-branch-ruleset.json). The template now lists 12 exact required check contexts.
2. Add and verify the intended `developer` policy: block deletion and non-fast-forward updates; retain direct owner pushes only if that remains the agreed daily development workflow.
3. Complete separate independent backups on both Windows PCs, verify SHA-256 hashes, and restore-test from independent storage. Keep issue #28 open until evidence is available.
4. Review each repository's Security tab and settings for dependency alerts, code scanning, secret scanning, and push protection.
5. Only after the local backups and content review, assess whether any old audit or superseded Dependabot refs can be removed.

This is a remote GitHub audit. It does not inspect local Windows worktrees, prove external backup restoration, or verify inaccessible security/protection settings.