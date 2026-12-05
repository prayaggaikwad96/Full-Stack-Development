# Live GitHub Repository Audit — 4 December 2026 (post-PR #84)

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Scope and evidence

This document records the live remote repository snapshot captured after PR #84 merged. It does not inspect either Windows PC, prove local worktree cleanliness, verify independent physical backup copies or restore tests, or certify every educational example and security alert.

## Current remote state

- Default branch: `main`.
- Current `main`: `70798568de2ce0fe4986ce1d8c98fe7da338531e`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Compare (`Developer` base, `main` head): main **117 commits ahead / 0 behind**; merge base equals the Developer tip.
- PR #35: open, draft, 330 changed files, 40,044 additions, 738 deletions; base `Developer`, head `main`.
- Open PR search returned PR #35 only.
- Branch inventory: 38 refs — 2 primary refs, 16 safety snapshots, 20 other non-primary refs.
- `main` reports `protected=false`; the rulesets endpoint returned an empty list.
- `Developer` reports `protected=true` with 10 required-check contexts; the complete effective review, bypass, force-push and deletion configuration could not be verified.
- Exact current main/PR #35 head returned 26 check-run records, all completed successfully, representing 14 distinct check names. Duplicate names are produced by separate push and pull-request workflow events.

## Completed pull requests

- #74 and #75: educational registration and inquiry forms changed to local-only demonstrations.
- #76 and #79: audit documentation updates.
- #82 and #83: 4 December audit and governance corrections.
- #84: post-audit README and branch-protection documentation correction; merged successfully as a squash merge (commit `70798568de2ce0fe4986ce1d8c98fe7da338531e`).
- #80 and #81: closed unmerged; their branches were preserved in the remote inventory at the last audit.

## PR #35 synchronization — still blocked

PR #35 proposes a non-force update of Developer from main. The remote history is fast-forward-compatible, and exact-head CI is green, but this is not sufficient approval for a 330-file content change.

Required gates:
1. Review every changed path, including learning pages, practice pages, images/assets, projects, scripts, workflow files, deleted/renamed files and documentation.
2. Review canonical `Prayag Gaikwad/` versus legacy nested `Full-Stack-Development/Prayag Gaikwad/` differences, including the substantive and unique paths. The nested-tree workflow produces a report; it does not enforce equality.
3. Inspect both Windows worktrees, including nested repositories/submodules, staged and unstaged changes, untracked and ignored files, and local-only commits.
4. Create encrypted backups on both PCs, copy them to independent storage, verify hashes and restore-test from those independent copies.
5. Activate and verify the main-only ruleset in GitHub Settings.
6. Obtain independent human review where available. PR #35's recorded reviews are owner-authored `COMMENTED` reviews, not independent approvals.
7. Re-fetch both refs, review the exact final diff and confirm exact-head checks immediately before any merge.

Do not merge PR #35, fast-forward Developer, reset, force-push, rewrite history or delete primary/recovery refs until all gates have documented evidence.

## Branch and recovery retention

Preserve all non-primary branches pending a full unique-commit, open-PR/workflow reference, and external-backup review. The 16 safety refs are remote commit snapshots, not backups of local uncommitted or ignored work. No branch is approved for deletion by this audit.

## Security and validation limitations

- CodeQL and repository-specific CI are configured; the exact head's current returned check-run inventory is green.
- A green check run proves only that the named workflow passed for that commit. The nested-tree job is report-only.
- Complete code-scanning, Dependabot-alert, secret-scanning and account-level security inventories were not available through the current integration. No zero-alert claim is made.
- Browser testing of every education example and real-device/runtime validation were not performed.
- Neither Windows PC's local state or independent backup/restore evidence can be established remotely.

## Main branch protection owner action

The prepared file [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json) is valid JSON but remains a template. Import it in [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules), review the exact check contexts and import preview, activate it for exactly `refs/heads/main`, and verify the active ruleset, no routine bypass actors, PR requirement, resolved conversations, required checks, deletion restriction and force-push restriction. The connected integration cannot perform this administrator settings write.

This report is a remote-only snapshot as of 4 December 2026 and intentionally distinguishes confirmed remote evidence from local/admin tasks still outstanding.
