# Live GitHub account and repository audit — 12 December 2026

## Scope and method

Remote-only audit of the seven public repositories owned by `prayaggaikwad96`, using the connected GitHub repository, branch, compare, pull-request, issue, workflow, ruleset, and file APIs. This audit does not inspect either Windows PC, cannot read all security alert families, and cannot apply or fully read back classic branch-protection settings.

## Account-wide inventory

| Repository | Default branch | Remote branches | Default-branch SHA | Branch summary |
|---|---|---:|---|---|
| Full-Stack-Development | `main` | 7 | `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` | Protected flag true |
| Computer-Classes | `main` | 1 | `93650959172266083b4a59ff17abae1d07593f5e` | Protected flag true |
| virtual | `main` | 37 | `ab10476c79debe7cdaa9941027022bfaa3ad40e0` | Protected flag true |
| rea | `main` | 34 | `8a00cd631a46d0520efe336cc6b5cb06848fc302` | Protected flag true |
| altair | `master` | 11 | `d31731cd540121c4630ffbc607fb3bee34243e61` | Protected flag true |
| git | `master` | 12 | `5a9679ab38c0c0baacc02ae8d2c7c26b554686a7` | Protected flag true |
| prayaggaikwad96 | `main` | 4 | `c3db0aa297eb8d9b35e1355e8dc39e3796353466` | Protected flag true |
| **Total** |  | **106** |  |  |

- Pull requests: **202 total** — 5 open and 197 closed.
- Closed PRs: **125 merged** and **72 closed without merging**.
- Open PRs: Full-Stack-Development 0; Computer-Classes 0; virtual 4; rea 0; altair 0; git 1; profile 0.
- Open issues: **6** — Full-Stack-Development #28, #37, #53, #64, #66; Computer-Classes #18.

Counts describe the repository inventory at the audit capture, not lifetime or deleted records.

## Full-Stack-Development — current state

### Branch refs and synchronization

| Branch | SHA | Protection summary |
|---|---|---|
| `main` | `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735` | protected=true |
| `Developer` | `3a05a8a1193da4e2441c758fb522bc6fda9037b2` | protected=false |
| `developer` | `3a92bad28e966fb72609b68e2fec593d20003bd4` | protected=true |

- `main` is 3 commits ahead and 0 behind uppercase `Developer`.
- `main` is 1 commit ahead and 0 behind lowercase `developer`.
- The case-distinct `Developer` and `developer` refs must not be treated as a single branch. Windows worktrees can be case-insensitive; inspect both PCs and configured remotes before renaming, moving, or deleting either ref.
- Issue #28 requires evidence from both PCs: repository/remotes/upstreams, checked-out branches, ahead/behind, staged/unstaged/untracked/ignored content, nested repositories and submodules, local-only refs/commits, independent Git/ref and full-worktree backups, SHA-256 verification, and successful restore tests.
- No remote synchronization, rename, force-push, reset, history rewrite, or branch deletion was performed.
- Preserve `archive/codepilot-feature-history-before-sync-2026-10-27` (unique historical work), `docs/live-github-audit-2026-12-07` (historical audit work), and `docs/repository-status-2026-12-10` until history and both local worktrees are checked.
- The closed-unmerged PR #112's branch `fix/form-demo-safety-script-path-2026-12-12` remains in the remote inventory. No branch-delete operation is exposed through the connected integration.

### PR #111 — local-only form safety CI repair

PR [#111](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/111) merged at 2026-12-12 06:10:08 UTC into commit `e15d3d73e9ab3df5e92cae0453cc9695c1a9f735`.

It corrected:
- The workflow command to use `scripts/Dheeraj/check_local_only_form_demos.py`.
- The moved validator's repository-root calculation.
- The style-block state tracking so the newsletter form check correctly verifies style elements inside `<head>`.

All five returned push workflows on the resulting exact `main` commit completed successfully:
- CodePilot tests — success.
- CodeQL — success.
- Local-only form demo safety — success.
- Repository consistency audit — success.
- Root gitignore validation — success.

### Other open pull requests

There are no open Full-Stack-Development pull requests at this capture. PR #112 is closed unmerged; its branch remains pending local/history review.

## Open pull requests in other repositories

| PR | Current evidence | Safe disposition |
|---|---|---|
| [virtual #29](https://github.com/prayaggaikwad96/virtual/pull/29) — Angular dependency update | Returned PR, CodeQL, Actions Security Analysis, Dependency Review checks succeeded; no formal review returned | Keep draft pending independent dependency/compatibility review |
| [virtual #30](https://github.com/prayaggaikwad96/virtual/pull/30) — upstream sync | 109 changed files; GitHub reports non-mergeable; prior recorded checks passed but do not validate a refreshed merge candidate | Keep draft; reconcile and review every changed path and fork-only security fix |
| [virtual #31](https://github.com/prayaggaikwad96/virtual/pull/31) — Vite update | Returned PR, CodeQL, Actions Security Analysis, Dependency Review checks succeeded; no formal review returned | Keep draft pending independent review and compatibility verification |
| [virtual #34](https://github.com/prayaggaikwad96/virtual/pull/34) — Nx update | Dependency Review failed. Job log flags `agent-base` Scorecard 1.6 and `proxy-from-env` 2.9 below the configured threshold of 3 | Keep draft; investigate dependency provenance/alternatives. Do not lower or bypass the policy gate |
| [git #11](https://github.com/prayaggaikwad96/git/pull/11) — Ubuntu 26.04 CI repair | No exact-head PR workflow runs returned | Keep draft until the full exact-head CI matrix actually runs and passes |

No PR was merged or closed to reduce counts.

## Default-branch workflow evidence

- Full-Stack-Development `main`: five returned push workflows passed on exact SHA `e15d3d7...`.
- Computer-Classes `main`: the returned CodeQL push workflow passed.
- virtual `main`: CodeQL and GitHub Actions Security Analysis passed; Release and autofix were skipped by workflow conditions.
- rea `main`, altair `master`, git `master`, and profile `main`: no push-triggered workflow runs were returned for the queried exact SHAs. Absence of returned runs is not evidence of a passing build.

## Governance and security findings

- The public repository rulesets endpoint returned **zero active rulesets for all seven repositories**.
- Branch summaries for all seven default branches report `protected=true`. Full-Stack-Development uppercase `Developer` reports `protected=false`; lowercase `developer` reports `protected=true`.
- Detailed classic branch-protection reads are denied to this integration (HTTP 403). Therefore, exact required review counts, stable status-check contexts, strict up-to-date enforcement, conversation resolution, bypass actors, force-push restrictions, deletion restrictions, and administrator enforcement are **unverified**.
- This integration does not provide complete Dependabot-alert, code-scanning-alert, secret-scanning-alert, push-protection, or account-level security inventories. No zero-alert or full security-clearance claim is made.
- Verify effective rules and security settings directly in each repository's Settings/Security pages. Keep issue #53 and #64 open until read-back evidence is attached.

## Remaining owner-side work

1. Inspect both Windows worktrees and configured remotes; collect local-only commits, untracked/ignored files, nested repositories, and submodules.
2. Create independent encrypted Git/ref and full-worktree backups on both PCs, verify SHA-256 hashes, and restore-test from independent storage.
3. Reconcile the case-distinct `Developer` and `developer` branches only after those checks.
4. Inspect and verify effective branch protection and complete security inventories with sufficient permissions.
5. Resolve virtual #30's conflict/content review, virtual #34's failed dependency-review gate, and git #11's missing exact-head CI evidence; obtain independent reviews for virtual #29/#31.
6. Decide whether Computer-Classes needs a Developer branch; only `main` was returned in the current branch inventory. Do not create one automatically.

## Final disposition

**Verified:** seven-repository remote inventory; 106 branch refs; PR #111 merged; all five push workflows passed on the resulting Full-Stack-Development main commit.

**Preserve:** primary branches, case-distinct development refs, historical/archive refs, closed PR history, and open tracking issues.

**Not complete:** local two-PC backups/restore tests, remote branch synchronization, effective branch-rule read-back, full security alert inventories, and unresolved open PR gates.

This is a remote-only audit. It does not claim all repositories are fully synchronized, every security issue is cleared, or any remaining branch is safe to delete.
