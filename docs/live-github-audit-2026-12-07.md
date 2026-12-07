# Live GitHub Account and Repository Audit — 7 December 2026

## Scope and limitations

This report records remote metadata and pull-request evidence retrieved through the connected GitHub integration on 7 December 2026. It does not inspect any local workstation, establish that either Windows worktree is clean, test external backups or restores, or certify that all security alerts are absent. Branch-protection flags are GitHub branch metadata; they do not reveal the full effective rules.

## Account inventory

Seven repositories owned by `prayaggaikwad96` were returned. Together they contain 162 remote branch refs. Six of seven default branches report `protected=true`; `Full-Stack-Development/main` reports `protected=false`.

| Repository | Default branch | Branch refs | Default branch API protection |
|---|---|---:|---|
| Full-Stack-Development | `main` | 40 | false |
| Computer-Classes | `main` | 24 | true |
| virtual | `main` | 37 | true |
| rea | `main` | 34 | true |
| altair | `master` | 11 | true |
| git | `master` | 12 | true |
| prayaggaikwad96 (profile) | `main` | 4 | true |
| **Total** | | **162** | **6 of 7** |

The branch API flag is not a substitute for checking effective classic branch protection, repository rulesets, required status checks, bypass actors, deletion restrictions, and force-push restrictions in GitHub Settings.

## Open pull requests

Five pull requests were open across the seven repositories at the time of the audit. All five are now in draft state. No open PR was merged or closed during this audit.

| Repository / PR | Scope | Live relationship / checks | Disposition |
|---|---|---|---|
| Full-Stack-Development #35 | 399 files; +43,492 / -740 | `main` 138 commits ahead of `Developer`; 29/29 check-run records successful and 5/5 push workflows successful | Draft; do not merge pending content, protection, review, and recovery gates |
| Full-Stack-Development #93 | 1 workflow file | Source branch 1 ahead / 1 behind current `main`; six PR workflows successful | Draft; title normalized; refresh against current base and rerun checks |
| Computer-Classes #26 | 5 files; +155 / -19 | `main` 5 commits ahead of `Developer`; one CodeQL PR run successful, not a comprehensive test suite | Draft; content, Developer protection, and local recovery remain unverified |
| virtual #30 | 109 files; +1,871 / -223 | Sync branch 14 ahead / 15 behind fork `main`; four workflows successful and `autofix.ci` skipped | Draft; divergent upstream reconciliation; preserve fork-specific security work |
| git #11 | 2 files; +25 / -2 | Candidate 2 commits ahead / 0 behind; zero exact-head PR workflow runs returned | Draft; do not merge until exact-head CI is actually triggered and passes |

PR #35 was returned to draft and its description was updated with the 7 December measurements. PR #93's duplicate `(deps)(deps)` title prefix was corrected to `ci(deps): ...`, then it was returned to draft because its source branch is behind and ahead of the current base. Live audit comments were added to PRs #26, #30, and #11. A correction comment on #30 clarifies the exact run count: four successful workflows and one skipped workflow.

## Full-Stack-Development: primary branch and recovery status

- Current `main`: `dc0ce5bac74c97362e5775960c008333f3564229`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Compare (`Developer` base, `main` head): 138 commits ahead / 0 behind. This is graph ancestry only, not proof that project contents or local worktrees are synchronized.
- Branch inventory: 40 refs = 2 primary, 21 non-safety secondary, 17 `safety/*` snapshots.
- The latest recorded reachability review found branch-only commits in all 21 non-safety secondary refs; none was identified as a safe already-merged deletion candidate.
- Three Developer recovery labels point to the exact same commit as `Developer`: `safety/backup-developer-pre-sync-2026-12-01`, `safety/snapshot-developer-pre-sync-2026-12-03`, and `safety/backup-developer-pre-sync-2026-12-04`. They are duplicate ref names, but should remain until independently stored backups and restore tests are verified.
- The branch-cleanup GitHub Actions workflow is intentionally audit-only and never deletes refs. The connected integration does not expose branch-ref deletion; no branch deletion is claimed.

### Learning-tree comparison

The latest recorded nested-tree audit compared 822 relative paths between canonical `Prayag Gaikwad/` and legacy `Full-Stack-Development/Prayag Gaikwad/`:

| Result | Paths |
|---|---:|
| Identical | 145 |
| Line-ending-only differences | 349 |
| Content differences | 32 |
| Binary differences | 0 |
| Canonical-only | 5 |
| Nested-only | 291 |
| **Total** | **822** |

The comparison workflow is report-only. It does not prove that the two trees are equivalent. Keep `Prayag Gaikwad/` as the canonical location for new work, inspect the differing and one-sided paths, and do not bulk-copy or delete either tree.

## CI and security

On current Full-Stack-Development `main` / PR head `dc0ce5bac74c97362e5775960c008333f3564229`, the exact PR check-run endpoint returned 29 records, all completed successfully. The five push-triggered workflows returned success. These results are SHA-specific and are not a full semantic review of the learning archive.

Complete code-scanning, Dependabot-alert, secret-scanning, push-protection and account-level security-alert inventories could not be verified through the connected integration. No claim of zero alerts or complete security clearance is made. The integration also could not verify or activate main branch protection/rulesets in this session.

## Recommended owner-side completion

1. Protect `Full-Stack-Development/main` using an active ruleset targeting exactly `refs/heads/main`; verify the effective rule after activation.
2. Inspect effective protection on `Developer` and on `Computer-Classes/Developer`, where the branch API reports it unprotected.
3. Review the full PR #35 changeset and all canonical/nested learning-tree differences before any synchronization.
4. On each Windows PC, inspect all local Git/worktree state, nested repositories, untracked/ignored files and local-only commits.
5. Create private encrypted full-working-tree and Git/ref backups on each PC; copy to independent storage; verify SHA-256 hashes and restore-test from those independent copies.
6. Review the complete repository and account security alert inventories and confirm applicable CodeQL, Dependabot, secret-scanning and push-protection features.
7. Refresh PR #93, run the full exact-head CI for PR #11, and continue the upstream conflict review for PR #30.
8. Re-fetch branch heads, diffs and exact-head checks immediately before any merge or synchronization decision.

## Deletion decision

No branch or repository was deleted. The current evidence does not establish any safe branch deletion candidate: non-safety secondary refs have branch-only commits, and duplicate recovery labels should be retained until off-GitHub backups and restore tests are verified. The connected GitHub integration used for this audit does not expose a branch-ref deletion operation.

This is a remote-only point-in-time audit, not certification of local backup safety, content correctness, or complete security clearance.
