# Live GitHub Repository Audit — 1 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

This report is a remote-only GitHub audit. It cannot certify either Windows PC's working tree, independent backup, restore test, or settings not exposed by the connected GitHub integration.

## Repository and primary refs

- Visibility: Public. Default branch: `main`. Repository is not archived.
- Connected account permissions previously verified: admin, maintain, push, and pull.
- Current `main`: `c5cd901b71c944c6c321166582f2a547a864214d`.
- Current `Developer`: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- GitHub compare (`Developer...main`): `main` is **102 commits ahead and 0 behind**; merge base equals the `Developer` tip. The remote graph is fast-forward-compatible.
- Do not infer local synchronization from this remote graph.

## Pull request #35

[PR #35 — chore(sync): bring Developer up to date with main](https://github.com/prayaggaikwad96/Full-Stack-Development/pull/35)

- State: open; draft: yes; mergeable: yes; head: `main`; base: `Developer`.
- It is the only open PR returned by the repository's all-open-PR endpoint.
- The PR API reports 229 changed files, 24,563 additions, and 144 deletions. A separate commit-compare wrapper returned the same 229 paths but its per-file statistics sum to 18,105 additions and 75 deletions. Because these statistics disagree, use the paginated PR files endpoint as the PR summary source and inspect the actual diff; do not quote the wrapper aggregate as a definitive total.
- Five removed paths were verified against `Developer`; each was a zero-byte empty blob. These specific removals contain no file data.
- The 229-file PR diff includes educational content, assets, duplicated canonical/nested project trees, workflow changes, governance documentation, and the Windows backup helper. No env, key, token, password, or database-named path appeared in the paginated changed-file list; this is a filename check only, not a content secret scan.
- No inline review threads were returned. Recorded PR reviews were COMMENTED by the repository owner; no independent approving review is recorded.

### Nested learning-tree report

The nested-tree workflow succeeded on the PR head `c5cd901b71c944c6c321166582f2a547a864214d`. Its artifact is attached to [workflow run 46575290819](https://github.com/prayaggaikwad96/Full-Stack-Development/actions/runs/46575290819) and retained by GitHub until its expiry date.

The artifact compared 720 relative paths across `Prayag Gaikwad/` and `Full-Stack-Development/Prayag Gaikwad/`:

| Result | Files |
| --- | ---: |
| Byte-identical | 156 |
| Line-ending-only differences | 349 |
| Content differences | 21 |
| Canonical-only | 5 |
| Nested-only | 189 |

The 189 nested-only paths include additional CSS learning examples, images, and project files. The five canonical-only paths include the chapter examples page and four animation practice pages; they remain in the canonical tree. Do not delete either tree based on this comparison alone.

The 21 content-different files require review before anyone claims the two trees are synchronized. Representative examples:
- `49 Block & Inline Div HTML.html`: the canonical copy includes a comment explaining that CSS has no `spacing` property; the nested copy still contains `spacing: 10px`.
- `361 ... Respect User Preferences.html`: animation duration differs (4s canonical, 3s nested).
- `355 ... Equal specificity...`: nested copy adds a body background style.
- `362 ... link button...`: the nested copy is a substantially expanded example.
- `4 Portfolio Gallery...`: the nested copy is much larger and branded differently, so it is not a safe automatic overwrite.

The nested-tree workflow reports differences and uploads JSON/CSV artifacts; it does not fail merely because the trees differ. A green check means the comparison report was generated, not that the two trees match.

One additional duplicate was detected within the nested tree: two differently named flex-wrap HTML pages have the same Git blob SHA. Preserve for manual review; do not silently remove educational files.

## Branch inventory and preservation

The live branch listing returned **27 branches**: `main`, `Developer`, 17 branches with unique history, and 8 safety snapshots whose tips are already reachable from `main`.

Unique-history branches (branch-only commit counts are relative to `main`):

| Branch | Unique commits | Disposition |
| --- | ---: | --- |
| `archive/codepilot-feature-history-before-sync-2026-10-27` | 34 | Preserve |
| `audit/fix-stale-readme-status-2026-11-22` | 2 | Preserve pending content review |
| `audit-remediation-2026-11-30` | 1 | Preserve pending content review |
| `ci/nested-tree-audit-developer-2026-11-15` | 1 | Preserve pending workflow review |
| `docs/account-wide-github-audit-2026-11-22` | 7 | Preserve |
| `docs/github-recommendations-2026-10-29` | 3 | Preserve |
| `docs/live-state-review-2026-11-25` | 1 | Preserve pending content review |
| `docs/protect-default-branch-20261126` | 3 | Preserve pending content review |
| `docs/remote-audit-2026-10-30` | 7 | Preserve |
| `hardening/github-actions-security-2026-11-15` | 3 | Preserve pending workflow review |
| `prayaggaikwad96-complete-github-account-audit` | 1 | Preserve pending workflow review |
| `prayaggaikwad96-patch-1` | 1 | Preserve; contains a distinct 300-path tree state |
| `prayaggaikwad96-repository-synchronization-6a0` | 1 | Preserve; contains a distinct 300-path tree state |
| `security/bound-zip-manifest-decompression-2026-11-22` | 3 | Preserve pending security review |
| `sync/main-to-developer-2026-11-07` | 2 | Preserve; contains a distinct 300-path tree state |
| `sync/main-to-developer-2026-11-21-audit` | 2 | Preserve pending content review |
| `test/codepilot-public-github-import` | 1 | Preserve pending test review |

Eight safety snapshot refs are fully reachable from `main`: `safety/backup-developer-2026-10-30`, `safety/backup-main-2026-10-30`, `safety/backup-main-current-2026-10-30`, `safety/backup-main-pre-merge-candidate-2026-10-30`, `safety/backup-main-pre-pr13-2026-10-30`, `safety/backup-main-pre-reconcile-2026-10-30`, `safety/recovery-snapshot-developer-2026-10-31`, and `safety/recovery-snapshot-main-2026-10-31`.

None of the 17 unique-history refs or 8 named recovery refs is approved for deletion by this audit. The connected GitHub tools do not expose a branch-delete action, and no remote refs were deleted.

## Protection and workflow status

- Live branch API flags: `main` is unprotected; `Developer` has the protected flag.
- Repository rulesets endpoint returned an empty array. Detailed classic protection endpoints are not readable through the connected integration (HTTP 403).
- The importable ruleset is at [docs/github-main-branch-ruleset.json](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/docs/github-main-branch-ruleset.json); steps are at [docs/BRANCH_PROTECTION_SETUP.md](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/docs/BRANCH_PROTECTION_SETUP.md). No ruleset can be created through the available GitHub actions in this connection. Owner-side import and verification are required.
- Exact-head checks for the previous head `fd852bf32064d8507d8a18e02557a7a0744d3cb3` all completed successfully (25 check runs). The current head `c5cd901b71c944c6c321166582f2a547a864214d` had 22 successful check runs and one CodeQL analysis still in progress at the time of this report. Recheck the current SHA before merging.
- Workflows use top-level `contents: read`; CodeQL scopes `security-events: write` to its analysis job. Third-party actions are pinned to full commit SHAs, and checkout steps set `persist-credentials: false`.
- The branch cleanup workflow is read-only and reports all remote branch reachability; it never deletes or moves refs.

## Backup helper review

The PowerShell helper is committed at [scripts/New-WindowsRepositoryBackup.ps1](https://github.com/prayaggaikwad96/Full-Stack-Development/blob/main/scripts/New-WindowsRepositoryBackup.ps1). Commit `c5cd901b71c944c6c321166582f2a547a864214d` fixes bundle verification to run in the source repository context (`git -C $WorkingDirectory bundle verify ...`).

The script has not been executed on either of the user's Windows PCs, and no PowerShell runtime is available in this audit environment. Therefore no local backup, bundle restore, archive restore, second-copy hash verification, or working-tree status report is claimed. Follow [the Windows recovery checklist](WINDOWS_LOCAL_RECOVERY_CHECKLIST.md) on both machines before synchronization. Backups may include secrets and must remain private and encrypted.

## Required owner actions and disposition

1. Import the prepared ruleset through repository Settings and verify it is Active, targets only `refs/heads/main`, and has no bypass actors.
2. Run the corrected backup helper on both PCs before pulling or synchronizing; inspect local-only commits, uncommitted and ignored files, nested repositories, and remotes.
3. Copy each backup to separate storage, verify SHA-256 hashes, and restore-test from that second location.
4. Review all 229 PR paths, especially 21 content-different tree files, 189 nested-only files, and the exact duplicate flex-wrap example.
5. Recheck all required checks on the latest PR head and obtain independent human review where available.

**Disposition: keep PR #35 open and in draft. Do not merge, force-push, reset, or delete recovery refs yet.** A fast-forward-compatible remote graph and green CI do not prove local recovery safety or content correctness.
