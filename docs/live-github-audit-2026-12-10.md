# Live GitHub Repository Audit — 10 December 2026

## Scope and limits

This is a point-in-time remote GitHub audit of `prayaggaikwad96/Full-Stack-Development` performed on 10 December 2026. It does not inspect either Windows PC's local worktree, execute or restore local backups, or provide complete administrator/security-alert visibility. Where the connected GitHub integration could not read detailed settings, those controls are marked unverified.

## Repository and synchronization

- Repository: public, not archived; default branch: `main`.
- Current `main`: `2c29e346a1f983cd587865b928d8c1ab8aff0425`.
- Current `Developer`: `2c29e346a1f983cd587865b928d8c1ab8aff0425`.
- GitHub compare `Developer...main`: `identical`, 0 ahead / 0 behind, 0 changed files.
- PR [#100](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/100), `main` → `Developer`, merged on 10 December 2026 at 05:40:34 UTC. It integrated 1 commit and 22 CSS Grid learning HTML files (146 additions, 38 deletions).
- Final exact-commit check-run query: 28 total, 28 completed successfully, 0 pending, 0 failed.

## Pull-request and issue inventory

- Baseline immediately before PR #102 was opened: **0 open pull requests** and **89 closed** — **64 merged**, **25 closed without merging**.
- PR #101 was closed without merging as a duplicate documentation refresh; its source branch `docs/repository-status-2026-12-10` is retained for traceability.
- PR #102 is the sole open pull request and carries this documentation-only audit refresh. Its source branch is based directly on the current `main` SHA.
- Current live inventory: **1 open PR** and **90 closed PRs** — **64 merged**, **26 closed without merging** (91 total records).
- Open tracking issues: **5** — #28 (two-PC backup), #37 (account-wide health), #53 (branch governance), #64 (security remediation), and #66 (live audit).
- Keep historical closed PRs and the five open issues; do not delete/close records merely to reduce counts.

## Branch inventory and cleanup decision

Six branch refs were returned:

| Branch | API protection flag | Disposition |
|---|---|---|
| `main` | true | Retain; default and production/source branch |
| `Developer` | true | Retain; development branch |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | false | Retain; unique CodePilot history |
| `docs/live-github-audit-2026-12-07` | false | Retain; unique historical audit snapshot from closed PR #94 |
| `docs/repository-status-2026-12-10` | false | Retain temporarily; source branch for closed duplicate PR #101 |
| `docs/live-github-audit-2026-12-10` | false | Retain; source branch for the sole open documentation PR #102 |

### Archive branch

Comparison with `main` reports 36 commits present only on the archive branch and 439 commits present only on `main`. The unique history includes CodePilot Free files and tests. This branch is not a safe deletion candidate.

### 7 December documentation branch

Comparison reports the branch is diverged: 2 commits ahead of `main` and 13 behind. Its branch-only content includes a modified README and `docs/live-github-audit-2026-12-07.md`. That README contains stale status, but the audit report is a unique historical record not present on current `main`. Preserve this branch until the historical audit is deliberately retained elsewhere or explicitly dispositioned.

### Automated branch cleanup

`.github/workflows/cleanup-redundant-branches.yml` is an audit-only workflow. It labels branches for manual review and explicitly never deletes, rewrites, or force-updates refs. No branches were deleted in this audit. No current remote branch was proven safe to delete.

## Protection and VS Code push/pull behavior

### What is verified

- The branch-list endpoint reports `protected=true` for both `main` and `Developer`.
- The branch-object summary reports `protection.enabled=true` for both.
- The user's 10 December VS Code screenshot shows a direct push to `main` rejected with GH006 and the message that changes must be made through a pull request; the terminal also reports that 10 of 10 required status checks are expected.
- The remote branch refs are now identical, so fast-forward pulls from either branch should have no remote divergence when the local worktree is clean and points to the correct `origin`.

### What is not verified

- The branch-object summary currently reports `required_status_checks.enforcement_level=off` and empty `contexts/checks` for both branches. This does not reconcile with the terminal screenshot's message about 10 expected checks.
- Detailed `/branches/{branch}/protection` reads returned HTTP 403 to the connected integration.
- The repository rulesets collection returned an empty list.
- Therefore, the exact effective rule set, current required-check contexts, bypass actors, administrator enforcement, direct-push permissions, force-push restrictions, and branch-deletion restrictions cannot be certified from this connection.
- The screenshot confirms the observed rejection for `main`; it does not prove whether direct pushes to `Developer` are allowed.

### Recommended policy

- **main:** require pull requests; require exact-head stable CI; resolve review conversations; block branch deletion and non-fast-forward updates; minimize bypass permissions. Use independent human review when available. A zero-approval configuration may be appropriate for a solo maintainer, but it is not independent review.
- **Developer:** keep protections against force-push and deletion and retain appropriate CI. Explicitly configure whether the owner may push directly. If pull requests are required on `Developer`, a direct VS Code push will fail by design.
- Verify both policies in GitHub Settings → Rules / Branches and confirm them with a harmless test PR and a controlled push test on `Developer`. Do not change settings based only on the `protected` boolean.

The prepared `docs/github-main-branch-ruleset.json` targets `main` and specifies 12 stable check contexts: CodeQL analysis, Local-only form demo safety, Validate ignore rules, Verify repository invariants, and the eight Python/Node matrix combinations. The current exact-commit check-run endpoint observed all these contexts successfully, alongside additional/non-required checks. Reconfirm the context names and integration source in GitHub's import preview before activating it.

## VS Code commands

After backing up each local worktree and confirming its `origin` URL:

```powershell
git status --short --branch
git remote -v
git fetch origin

git switch main
git pull --ff-only origin main

git switch Developer
git pull --ff-only origin Developer

git fetch origin
git rev-parse main
git rev-parse Developer
git status --short --branch
```

Both remote branches currently resolve to the same SHA. The `--ff-only` option prevents Git from silently creating a merge commit during a pull. If the worktree is dirty or local-only commits exist, stop and inspect them; do not reset, clean, force-push, or overwrite local work.

For publishing:
- Do not push directly to `main`; the observed branch rule rejected that path. Use a topic branch and a PR into `main`.
- Push directly to `Developer` only after its effective rule confirms your account is permitted to do so. If not, use a PR into `Developer`.
- Never use `--force` or `--force-with-lease` as a routine synchronization fix.

## Local backups and recovery

The remote merge does not prove the state of either Windows PC. Issue #28 remains open. On each PC, run and review `scripts/New-WindowsRepositoryBackup.ps1` using the procedure in `docs/WINDOWS_LOCAL_RECOVERY_CHECKLIST.md`. Retain the root and nested Git bundles, full working-tree ZIP, manifest, and status reports; copy the backup to independent encrypted storage; verify SHA-256 hashes; and test restoration from the independent copy. The archives may contain ignored secrets or personal information and must not be committed to GitHub.

No local backup or restore test is claimed complete.

## CI and security

- The current commit's exact-head query returned 28/28 successful check-run records.
- The nested-tree comparison workflow is report-only and does not prove tree equality.
- Full Dependabot/code-scanning/secret-scanning/push-protection inventories were not available through this audit connection. No zero-alert or complete-security-clearance claim is made.
- The current repository ruleset collection returned no active rulesets; effective classic branch settings remain unverified due the HTTP 403 response.

## Final disposition

Remote synchronization is complete: `main` and `Developer` are identical and PR #100 is merged. PR #101 is closed without merging as a duplicate; PR #102 is the sole open, documentation-only PR. Six branch refs remain; no branch was deleted because the secondary refs preserve historical audit/recovery material or are needed for current PR review. The remaining work is effective branch-policy verification, local two-PC backups/restores, and the full security-alert review. Keep issues #28, #37, #53, #64, and #66 open until their individual acceptance criteria are proven.
