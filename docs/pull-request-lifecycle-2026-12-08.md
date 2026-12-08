# Pull-request lifecycle audit — 8 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Snapshot

At this audit snapshot, immediately after PR #96 merged and before documentation PR #97 opened, the repository contained **85 pull requests**:

| State | Count | Disposition |
|---|---:|---|
| Merged | 60 | Completed history |
| Closed without merge | 24 | Historical, superseded, duplicate, or intentionally abandoned |
| Open | 1 | PR #35 only; draft and blocked |

The pre-#97 merged set includes PRs #93, #95, and #96. PR #94 is closed without merge. PR #97 was opened after this snapshot and later merged; no previously closed PR was reopened.

## Currently open

| PR | Purpose | Current state | Action |
|---|---|---|---|
| [#35](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35) | Synchronize `main` into `Developer` | Open, draft, `mergeable_state=blocked`; 423 files | Keep open and draft. Do not bypass; complete the content, protection, and recovery gates first |

## Recent merged and superseded PRs

- [#93](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/93) — merged the verified `actions/setup-node` v7.2.0 pin. Post-merge checks completed 26/26 successfully.
- [#95](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/95) — merged the 8 December README and live audit update.
- [#96](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/96) — restored the missing successful public GitHub-import regression test. All 14 exact-head checks passed before squash merge.
- [#97](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/97) — merged the documentation-only PR lifecycle audit at `61841989a23ca045199042415fec9c3bb01797d9`; its exact-head CI passed 14/14 before merge.
- [#94](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/94) — closed without merge because its 7 December README/audit snapshot was stale and conflicted with current `main`; superseded by #95. Its source branch is retained.
- [#30](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/30) — remains closed without merge. Its successful GitHub import test was missing from current `main`; that specific regression coverage is now restored by #96. Its original source branch is not active.

## Closed without merge: full review list

These 24 PRs are correctly closed as historical candidates. Do not reopen them merely to reduce the closed count.

| PR | Historical purpose | Current disposition |
|---|---|---|
| #4 | Initial CodePilot Free application | Superseded by merged integration PR #8 |
| #5 | Initial root `.gitignore` | Superseded by merged PR #6 |
| #9 | GitHub profile README draft | Superseded by merged PR #10 |
| #12 | Engineering and synchronization checklist | Dated planning document; retain as history |
| #13 | Developer-to-main history reconciliation | Closed high-risk direction; current main-to-Developer candidate is separate PR #35 |
| #14 | 30 October repository-state snapshot | Dated audit; superseded by later audit records |
| #23 | Run repository consistency on Developer PRs | Current `.github/workflows/repository-consistency.yml` includes Developer pull-request triggers |
| #30 | Successful public GitHub repository import test | Missing positive-path test restored in merged PR #96 |
| #31 | November 7 main-to-Developer synchronization attempt | Historical sync attempt; do not replace or bypass current PR #35 |
| #32 | Duplicate preservation attempt | Explicitly superseded; keep closed |
| #44 | GitHub Actions credential and job hardening | Current workflows implement immutable pins, limited permissions, timeouts, and disabled checkout credential persistence where verified |
| #46 | Nested-tree audit on Developer PRs (main base) | Current nested-tree workflow covers main and Developer |
| #47 | Nested-tree audit on Developer (Developer base) | Duplicate/alternate target for the same audit work; current workflow includes Developer triggers and root validation |
| #51 | README and audit refresh | Stale November snapshot; later README/audit updates merged |
| #55 | Correct stale repository health and sync status | Stale November snapshot; later README/audit updates merged |
| #58 | ZIP manifest decompression security fix | Explicitly superseded by merged PR #59 |
| #60 | Earlier streaming ZIP decompression implementation | Replaced by updated implementation merged through PR #61 on the same feature branch |
| #63 | 22 November account-wide GitHub audit | Historical point-in-time report; do not present as current security clearance |
| #68 | Default branch protection gap documentation | Historical governance note; current setup guidance is in README and protection docs |
| #71 | GitHub remediation and safe synchronization plan | Dated plan, superseded by later live audits |
| #77 | 3 December repository status audit | Dated snapshot, superseded by later audit documentation |
| #80 | 4 December README refresh | Dated snapshot, superseded by later README updates |
| #81 | 4 December GitHub governance audit | Dated snapshot, superseded by later audit documentation |
| #94 | 7 December README and audit update | Stale/conflicted snapshot, superseded by merged PR #95 |

## Verification findings

- Current primary refs at the post-PR #97 recheck: `main=61841989a23ca045199042415fec9c3bb01797d9`; `Developer=50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Graph compare: main is 148 commits ahead / 0 behind Developer. This is ancestry only, not evidence of semantic equivalence or local recovery.
- The current branch inventory contains four refs: the two primary branches, the archive branch, and the retained source branch for closed PR #94. The merged PR #95/#96/#97 branches were removed automatically after merge.
- The archive branch contains 36 commits not reachable from main (36 ahead / 436 behind by current comparison) and must be retained.
- The PR #94 source branch remains divergent (2 ahead / 10 behind main) and contains unique historical commits; do not delete it without reviewing its contents.
- The 8 December nested-tree report records 32 content differences and 367 one-sided paths. It is report-only and does not prove semantic equality.
- Main remains unprotected; the rulesets endpoint returned zero active rulesets. The `Developer` branch API reports ten required check contexts enforced for everyone, but the full classic settings cannot be read by the connected integration.
- PR #97 passed **14/14 exact-head checks** before merge. On current `main` SHA `61841989a23ca045199042415fec9c3bb01797d9`, the connected API returns five push-triggered and six pull-request-triggered workflow runs; all eleven workflow-run records completed successfully.
- Both Windows worktrees, independent encrypted backups, SHA-256 verification, restore tests, and complete repository/account security-alert inventories remain unverified.

## Safe disposition

Keep PR #35 open and draft. Keep all 24 closed-unmerged historical PRs closed unless a specific unmerged change is proven necessary and recoverable. PR #30's missing test is already restored through #96. The current live repository inventory after PR #97 merged is **86 pull requests**: **61 merged**, **24 closed without merge**, and **one open (#35)**. Do not delete the archive or PR #94 historical branch, force-push, rewrite history, or merge PR #35 until its full content, protection, and local recovery gates are evidenced.
