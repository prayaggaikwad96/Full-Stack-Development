# Live GitHub Repository Audit — 8 December 2026

## Scope and evidence limits

This is a point-in-time remote audit of `prayaggaikwad96/Full-Stack-Development` using the connected GitHub integration on 8 December 2026. It verifies public repository metadata, pull requests, commit comparisons, file contents, and GitHub Actions check runs. It does not inspect either local Windows PC, prove either worktree is clean, perform external backup/restore tests, or certify that all security alerts are absent.

## Repository and primary branches

- Default branch: `main`.
- Current `main`: `61841989a23ca045199042415fec9c3bb01797d9` (PR #97 merge commit).
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Compare (`Developer` base, `main` head): **148 commits ahead / 0 behind**. This is commit-graph ancestry, not proof that the contents or local worktrees are semantically synchronized.
- Branch API reports `main` as **unprotected** and `Developer` as **protected**. The `Developer` branch API currently exposes ten required status-check contexts with enforcement for everyone; full classic settings remain unreadable through this integration.
- The repository rulesets endpoint returned **0 active rulesets**. Classic branch-protection detail endpoints returned HTTP 403 to the connected integration, so the effective Developer requirements, bypass actors, force-push restrictions, and deletion restrictions cannot be fully verified here.

## Pull-request disposition

| PR | Current state | Scope / evidence | Decision |
|---|---|---|---|
| [#35 — main to Developer synchronization](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) | Open, draft; GitHub merge state `blocked` | 424 files; +45,251 / -292; main is 148 commits ahead of Developer | Only open synchronization/code PR. Keep draft; do not bypass protection or merge before semantic review, branch-policy verification, and local recovery gates |
| [#97 — pull-request lifecycle audit](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/97) | **Merged** at 06:16:32 UTC on 8 December 2026 | Documentation-only lifecycle report; preserves the 85-PR pre-#97 snapshot | Squash-merged as current `main` commit `61841989a23ca045199042415fec9c3bb01797d9`; exact-head CI completed 14/14 before merge; no application code, learning content, or primary refs changed |
| [#93 — setup-node pin update](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/93) | **Merged** | One workflow file; pinned `actions/setup-node` to the verified v7.2.0 commit; 14/14 exact PR-head checks passed before merge | Squash-merged; post-merge main checks subsequently completed 26/26 successfully; source branch was automatically removed |
| [#94 — 7 December audit documentation](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/94) | Closed, not merged | Stale README and 7 December audit; dirty against current main | Closed as superseded by merged PR #95. Its source branch is retained for historical review |
| [#95 — 8 December audit documentation](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/95) | **Merged** | 2 documentation files; refreshed README and published the 8 December audit | Merged at `d029595e4880df87d68eb849e972a897ca2906d6` |
| [#96 — restore public GitHub import success test](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/96) | **Merged** | One test file; restores the successful-path regression test missing from closed PR #30; 14/14 exact-head checks passed | Merged at `b499d3dadcd62bb0806512f609640a7fd22a8670`; original #30 remains closed |

### PR #93 merge verification

- PR #93 squash merge commit: `198b9449bb4ce85142c051b887f0ae5ec163782d`. The workflow pins `actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`, matching the upstream `v7.2.0` tag commit; its post-merge checks completed 26/26 successfully.
- PR #95 documentation merge commit: `d029595e4880df87d68eb849e972a897ca2906d6`.
- PR #96 test-recovery merge commit: `b499d3dadcd62bb0806512f609640a7fd22a8670`. The successful-path test mocks GitHub metadata and codeload responses, checks default-branch selection and extracted text files, and rejects binary/traversal entries.

## Branch inventory and recovery

The current branch API returns **four refs** after PR #97 merged:

| Branch | Commit | Decision |
|---|---|---|
| `main` | `61841989a23ca045199042415fec9c3bb01797d9` | Default branch; currently unprotected |
| `Developer` | `50702be32d21c0216a45a2647cd6ebca100a9dda` | Protected flag true; effective policy not readable through this integration |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | `6c68a09756d30a004f2519dab06c9da7494005c8` | **Retain**; current comparison shows 36 commits ahead / 436 behind main, so it has 36 commits not reachable from main |
| `docs/live-github-audit-2026-12-07` | `360007b0eeac7aa187a04d2b42ec9328ffb1cdb3` | Retained source branch of closed/superseded PR #94; it remains divergent from `main` (2 commits ahead / 10 behind) and is not a deletion candidate until its unique historical content is reviewed |
| *(no further refs)* | — | PR #95, #96, and #97 source branches are absent after their successful merges; repository automatic branch deletion is enabled |

PR #95, #96, and #97 source branches were removed after their merges. The repository metadata confirms automatic head-branch deletion is enabled. No primary, archive, or historical PR #94 source ref was force-updated or deleted in this audit.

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

- PR #93's post-merge commit `198b9449bb4ce85142c051b887f0ae5ec163782d` completed **26/26 check runs successfully**.
- PR #96 passed **14/14 exact-head PR checks** before merge. PR #97 passed **14/14 exact-head checks** before merge. On resulting current `main` SHA `61841989a23ca045199042415fec9c3bb01797d9`, the connected API currently reports five push-triggered and six pull-request-triggered workflow runs; all eleven workflow-run records are `completed / success`.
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

## Closed-unmerged PR review

The lifecycle report below preserves the **pre-PR #97 snapshot**: **85 pull requests** — **60 merged**, **24 closed without merge**, and **one open (#35)**. After PR #97 itself merged, the current repository inventory is **86 pull requests** — **61 merged**, **24 closed without merge**, and **one open (#35)**. The closed-unmerged proposals remain closed; no old branch was reopened as a shortcut. Their heads are historical and most are no longer in the active branch inventory.

Notable checks and corrections:
- PRs #4, #5, and #9 were early alternatives; later CodePilot, root-gitignore, and profile-README changes merged through #8, #6, and #10 respectively.
- PR #13 was a reverse-direction Developer-to-main reconciliation candidate. It remains closed; the current main-to-Developer proposal is separate PR #35 and is still blocked.
- PR #23's Developer PR trigger is present in the current repository-consistency workflow. PRs #46/#47's main/Developer nested-tree triggers and comparison-root validation are present in the current nested-tree workflow; related audit work also merged through #62.
- PR #30's successful public GitHub import test was the one identified missing positive-path regression test. It was restored in PR #96; PR #30 itself remains closed.
- PRs #31, #32, #51, #55, #58, #60, #63, #68, #71, #77, #80, #81, and #94 remain closed as obsolete, duplicate, superseded, or dated candidates. For #58/#60, the later ZIP security implementation merged through #59/#61; #94 was superseded by #95.
- PR #44's workflow hardening proposal was not reopened: the current CodePilot workflow has immutable action pins, limited permissions, explicit job timeouts, and credential persistence disabled. Keep the historical PR closed.

Do not reopen a closed PR solely to make the historical list appear active. Reopen or replace only when a concrete current gap is verified; #30's missing test has already been restored through #96.

## Required recovery gates before PR #35 can synchronize Developer

1. Activate and verify appropriate protection for `main` and inspect the effective `Developer` protection settings directly in GitHub.
2. Review the full 423-file PR #35 changeset, including learning examples, images/assets, project code, workflows, renames, and deletions.
3. Reconcile the 32 learning-tree content differences and 367 one-sided paths deliberately; do not bulk-copy either tree.
4. On **each** Windows PC, inspect repository status, staged/unstaged/untracked/ignored files, nested repositories/submodules, local-only commits, remotes, and worktrees.
5. Create private encrypted Git/ref and full-working-tree backups on each PC, copy them to independent storage, verify SHA-256 hashes, and restore-test from those independent copies.
6. Review complete repository and account security alert inventories and verify applicable CodeQL, Dependabot, secret scanning, and push protection settings.
7. Re-fetch both primary branch heads, the entire PR diff, and exact-head required checks immediately before any synchronization decision.

Remote Git refs do not contain uncommitted, untracked, ignored, or local-only work. Do not force-push, reset, merge around a blocked rule, delete the archive branch, or claim local synchronization is complete until these recovery gates are evidenced.

## Recommended next steps

- PR #95, PR #96, and PR #97 are merged. Current `main` is `61841989a23ca045199042415fec9c3bb01797d9`; all 11 exact-commit workflow-run records returned by the connected API (5 push, 6 pull-request) completed successfully.
- PR #94 remains closed as superseded; retain its source branch until any unique content is reviewed.
- Keep PR #35 open and draft until every synchronization and recovery gate above is completed.

## Community-health baseline

The root contains `README.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, issue templates, a pull-request template, `CODEOWNERS`, Dependabot configuration, and CI/security workflows. A root `LICENSE` file is absent and GitHub metadata reports no detected license; select and approve the appropriate license terms before adding one rather than assuming a permissive license. The repository's `delete_branch_on_merge` setting is enabled.

This report is a remote-only point-in-time audit, not certification of local backup safety, semantic equivalence, or complete security clearance.
