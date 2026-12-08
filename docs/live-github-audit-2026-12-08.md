# Live GitHub Repository Audit — 8 December 2026

## Scope and evidence limits

This is a point-in-time remote audit of `prayaggaikwad96/Full-Stack-Development` using the connected GitHub integration on 8 December 2026. It verifies public repository metadata, pull requests, commit comparisons, file contents, and GitHub Actions check runs. It does not inspect either local Windows PC, prove either worktree is clean, perform external backup/restore tests, or certify that all security alerts are absent.

## Repository and primary branches

- Default branch: `main`.
- Current `main`: `198b9449bb4ce85142c051b887f0ae5ec163782d`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Compare (`Developer` base, `main` head): **145 commits ahead / 0 behind**. This is commit-graph ancestry, not proof that the contents or local worktrees are semantically synchronized.
- Branch API reports `main` as **unprotected** and `Developer` as **protected**.
- The repository rulesets endpoint returned **0 active rulesets**. Classic branch-protection detail endpoints returned HTTP 403 to the connected integration, so the effective Developer requirements, bypass actors, force-push restrictions, and deletion restrictions cannot be fully verified here.

## Pull-request disposition

| PR | Current state | Scope / evidence | Decision |
|---|---|---|---|
| [#35 — main to Developer synchronization](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) | Open, draft; GitHub merge state `blocked` | 422 files; +45,029 / -287; main is 145 commits ahead of Developer | Keep draft. Do not bypass protection or merge before semantic review, branch-policy verification, and local recovery gates |
| [#93 — setup-node pin update](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/93) | **Merged** | One workflow file; pinned `actions/setup-node` to the verified v7.2.0 commit; 14/14 exact PR-head checks passed before merge | Squash-merged; post-merge main checks subsequently completed 26/26 successfully; source branch was automatically removed |
| [#94 — 7 December audit documentation](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/94) | Closed, not merged | Stale README and 7 December audit; dirty against current main | Closed as superseded by PR #95. Its source branch is retained for historical review |
| [#95 — 8 December audit documentation](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/95) | Open, draft | 2 documentation files; latest README/audit commit caused a fresh exact-head CI run | New audit and README repair; merge only after all required checks on the final head complete successfully |

### PR #93 merge verification

- Squash merge commit: `198b9449bb4ce85142c051b887f0ae5ec163782d`.
- `main` now points to that merge commit.
- `.github/workflows/codepilot-tests.yml` on `main` now pins `actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`, which matches the upstream `v7.2.0` tag commit.
- Post-merge check-run inventory on the merge commit subsequently completed: **26/26 successful, 0 failures, 0 pending**.

## Branch inventory and recovery

The branch API returned five refs after opening PR #95:

| Branch | Commit | Decision |
|---|---|---|
| `main` | `198b9449bb4ce85142c051b887f0ae5ec163782d` | Default branch; currently unprotected |
| `Developer` | `50702be32d21c0216a45a2647cd6ebca100a9dda` | Protected flag true; effective policy not readable through this integration |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | `6c68a09756d30a004f2519dab06c9da7494005c8` | **Retain**; comparison shows 36 commits ahead / 433 behind main, so it has 36 commits not reachable from main |
| `docs/live-github-audit-2026-12-07` | `360007b0eeac7aa187a04d2b42ec9328ffb1cdb3` | Retained; source branch of closed/superseded PR #94 |
| `docs/live-github-audit-2026-12-08` | See live PR #95 head | Documentation repair branch for open PR #95; its head advances with audit/README corrections |

The Dependabot branch for PR #93 is no longer in the branch inventory after its merge, consistent with the repository's delete-branch-on-merge setting. No primary or archive ref was force-updated or deleted in this audit.

## Learning-tree preservation

The latest detailed path-level comparison recorded for the 8 December main head before PR #93 merged compared **893 paths** between canonical `Prayag Gaikwad/` and legacy nested `Full-Stack-Development/Prayag Gaikwad/`:

| Result | Paths |
|---|---:|
| Identical | 145 |
| Line-ending-only differences | 349 |
| Content differences | 32 |
| Binary differences | 0 |
| Canonical-only | 6 |
| Nested-only | 361 |
| **Total** | **893** |

PR #93 changed only a pinned GitHub Action reference, not either learning tree, so this remains the latest detailed learning-tree report for the current main content. The workflow is report-only; it does not prove semantic equivalence. Do not bulk-copy, overwrite, or remove either tree. Review the 32 content differences and 367 one-sided paths deliberately. Keep `Prayag Gaikwad/` as the canonical location for new learning work.

## CI and security posture

- The post-merge commit `198b9449bb4ce85142c051b887f0ae5ec163782d` completed **26/26 check runs successfully**, with zero failures and zero pending.
- PR #95 is the replacement documentation PR. Its checks are commit-specific and can restart whenever the audit/README branch changes. Verify the latest head and live required checks on PR #95 immediately before merge; this report intentionally does not freeze a transient check count.
- Check results are SHA-specific. Re-fetch the exact current head and wait for all required checks to complete before merging any PR.
- The connected integration could not provide the complete Dependabot alert, code-scanning alert, secret-scanning alert, push-protection, or account-wide security inventories. No zero-alert claim is made. Review the repository Security tab and account security settings directly.

## Solo-maintainer policy recommendation

The owner is the author of PR #35. Owner-authored `COMMENTED` reviews are not formal approvals and must not be represented as such. A legitimate solo-maintainer ruleset can set **0 required approving reviews** while retaining the other safeguards:

- Require changes to enter through pull requests.
- Require strict, successful status checks for the selected workflows.
- Require review conversations to be resolved.
- Block branch deletion and non-fast-forward updates.
- Keep bypass actors empty.
- Preserve independent review whenever a qualified reviewer is available.

The committed `docs/github-main-branch-ruleset.json` is a **template only**. It is not an active ruleset. The connected integration has no write operation for repository rulesets or classic branch protection; activate and verify the policy directly in GitHub Settings. Inspect existing `Developer` classic protection before changing it to avoid conflicting policies.

## Required recovery gates before PR #35 can synchronize Developer

1. Activate and verify appropriate protection for `main` and inspect the effective `Developer` protection settings directly in GitHub.
2. Review the full 422-file PR #35 changeset, including learning examples, images/assets, project code, workflows, renames, and deletions.
3. Reconcile the 32 learning-tree content differences and 367 one-sided paths deliberately; do not bulk-copy either tree.
4. On **each** Windows PC, inspect repository status, staged/unstaged/untracked/ignored files, nested repositories/submodules, local-only commits, remotes, and worktrees.
5. Create private encrypted Git/ref and full-working-tree backups on each PC, copy them to independent storage, verify SHA-256 hashes, and restore-test from those independent copies.
6. Review complete repository and account security alert inventories and verify applicable CodeQL, Dependabot, secret scanning, and push protection settings.
7. Re-fetch both primary branch heads, the entire PR diff, and exact-head required checks immediately before any synchronization decision.

Remote Git refs do not contain uncommitted, untracked, ignored, or local-only work. Do not force-push, reset, merge around a blocked rule, delete the archive branch, or claim local synchronization is complete until these recovery gates are evidenced.

## Recommended next steps

- PR #93's post-merge check-run inventory is complete: 26/26 successful, zero failures, zero pending.
- Finish exact-head CI on PR #95, then merge the focused documentation update only after all required checks pass.
- PR #94 has been closed as superseded; retain its source branch until any unique content is reviewed.
- Keep PR #35 open and draft until every synchronization and recovery gate above is completed.

This report is a remote-only point-in-time audit, not certification of local backup safety, semantic equivalence, or complete security clearance.
