# Live GitHub Repository Audit — 10 December 2026

## Scope and evidence limits

This is a point-in-time remote audit of `prayaggaikwad96/Full-Stack-Development`, refreshed on 10 December 2026 after the owner synchronized `Developer` with `main`. Evidence includes repository metadata, PR search/list results, commit comparisons, workflow job records, branch search, selected workflow/file contents, and owner-provided GitHub UI/terminal screenshots. The connected integration cannot inspect local Windows worktrees, read every classic branch-protection detail, inspect all repository security alerts, or delete branch refs.

## Repository and primary branch status

- Default branch: `main`; repository is public and active.
- `main`: `5553599ffbcf76d0ebd499be5107c8505dc9f86a`.
- `Developer`: `5553599ffbcf76d0ebd499be5107c8505dc9f86a`.
- Compare (`main` base, `Developer` head): **identical; 0 ahead / 0 behind**.
- The owner’s terminal showed a successful push: `50702be..5553599 Developer -> Developer`.
- The owner’s terminal showed a clean working tree before that push. This does not establish that the second PC has pulled the new commit or that either PC has a verified independent backup/restore copy.

## Pull-request inventory and disposition

- Fresh search for open PRs returned **0**.
- Recent PR listing also returned no open PRs.
- PR [#99](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/99), `main` → `Developer`, was merged on 10 December 2026 at 05:30:53 UTC. It records 424 changed files, 45,337 additions, 292 deletions, and 150 commits. The target branch was subsequently confirmed at the same SHA as `main`.
- Older synchronization PRs #35 and #31 remain closed without merge. Do not reopen or merge them: the live branch equality makes them superseded historical attempts.
- Closed PRs are immutable historical records and are not deletion targets. A closed-unmerged PR should be reconsidered only if its unique change is still needed and independently reviewed.

## CI evidence for synchronized commit

For commit `5553599ffbcf76d0ebd499be5107c8505dc9f86a`, retrieved PR-event job records completed successfully:

| Validation | Result |
|---|---:|
| Python 3.12–3.15 × Node.js 22/24 matrix | 8/8 passed |
| CodeQL analysis | Passed |
| Verify repository invariants | Passed |
| Compare canonical and nested learning trees | Passed (report generated; not an equivalence gate) |
| Validate ignore rules | Passed |
| Local-only form demo safety | Passed |
| **Total PR-event jobs** | **13/13 passed** |

The push-event query returned workflow runs for the same SHA, but this report uses the explicit job-level PR results for the 13/13 statement. Future merge decisions must re-check required statuses on the exact proposed PR head.

## Branch protection evidence

### `main`

- Owner-provided terminal screenshot showed GitHub rejecting a direct push with `GH006` and the message that changes must be made through a pull request.
- The same message reported **10 of 10 required status checks expected**.
- The owner previously configured the `main` rule through GitHub Settings. The connected integration cannot independently read the full classic branch protection object; treat the detailed current rule fields as UI-evidence-based, not API-verified.

### `Developer`

- Owner-provided settings screenshots showed the PR requirement, required status checks, and conversation-resolution requirement disabled for the `Developer` rule.
- The same settings screenshot showed `Do not allow bypassing the above settings` checked and both `Allow force pushes` and `Allow deletions` unchecked.
- The owner’s successful direct push to `Developer` confirms that the direct-push workflow is working.
- This direct-push policy allows CI to report failures after a push; it does not make CI a pre-push gate.

Re-check effective settings in GitHub before changing branch rules. Do not weaken `main` protection to solve a `Developer` push problem.

## Branch retention and cleanup decision

Current targeted branch searches confirmed these refs:

| Branch | Compare against `main` | Disposition |
|---|---|---|
| `main` | Primary | Retain |
| `Developer` | Identical to `main` | Retain |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 36 commits ahead / 439 behind; merge base `d55b6b35d2e3f1e0ebf320379b72425bef15caa1` | **Retain**; contains unique history not reachable from `main` |
| `docs/live-github-audit-2026-12-07` | 2 commits ahead / 13 behind; 2 changed paths in compare response | **Retain for now**; source of closed/superseded PR #94 and contains a unique historical audit snapshot |

No secondary branch was proven disposable by the available evidence. The branch-search integration does not expose a branch-ref deletion operation. The repository's `cleanup-redundant-branches.yml` workflow is explicitly read-only: it reports branch reachability and never deletes or rewrites refs. No branch was deleted.

No open PR was available to close. Closed PR records were retained. The five open issue trackers remain relevant and were not closed to reduce counts.

## Learning-tree differences remain unresolved

The detailed nested-tree audit for this synchronized commit compares 893 paths:

| Result | Paths |
|---|---:|
| Identical | 145 |
| Line-ending-only differences | 349 |
| Content differences | 32 |
| Binary differences | 0 |
| Canonical-only | 6 |
| Nested-only | 361 |
| **Total** | **893** |

This workflow is report-only. Do not bulk-copy, overwrite, or delete either learning tree. Review the 32 content-different and 367 one-sided paths individually before any cleanup.

## Security, dependency and recovery status

- The repository contains CodeQL, CodePilot test, Dependabot, root ignore validation, and local-only form safety workflows/configuration.
- The connector did not provide a complete Dependabot alert, code-scanning alert, secret-scanning alert, push-protection, or account-level security inventory. No zero-alert claim is made.
- The backup helper and two-PC recovery checklist are present, but independent encrypted backups, SHA-256 verification, and restore tests on both PCs remain unverified.
- The remote branches being identical does not prove both local worktrees are synchronized or recoverable. PC 2 still needs to fetch and pull `Developer` and have its working tree checked.

## Remaining repository issues

Five issues were returned as open and remain actionable:

- [#28 — two-PC Git backup and synchronization prerequisites](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/28)
- [#37 — account-wide GitHub health remediation](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/37)
- [#53 — required-check governance on primary branches](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/53)
- [#64 — account-wide security remediation register](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/64)
- [#66 — account-wide audit snapshot](https://github.com/prayaggaikwad96/Full-Stack-Development/issues/66)

This repository-specific refresh does not re-audit the other repositories covered by account-wide issues. Keep those issues open until all their scope and acceptance criteria have been checked.

## Final disposition

- Remote `main` and `Developer` are synchronized at one identical commit.
- No open PR remains.
- PR #99 completed the synchronization; older synchronization PRs remain historical and closed.
- No branch or closed PR record was deleted because the evidence did not establish a safe deletion target.
- The README is being refreshed through a normal PR to protected `main`.
- Local two-PC backup/restore, second-PC pull, security-alert inventory, complete classic policy readback, and semantic learning-tree reconciliation remain open work.
