# Live GitHub Repository Audit — 5 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Scope and limitations

This is a remote-only point-in-time audit of the public GitHub repository. It does not inspect either Windows PC, prove local worktree cleanliness, verify independent external backups or physical restore tests, review every learning example semantically, or certify that all security alerts are clear.

## Verified remote state at capture

- Default branch: `main`; repository is public and not archived.
- Main SHA: `8d8f0b8da4866ace0adeb90ce769d410c141de03`.
- Developer SHA: `50702be32d21c0216a45a2647cd6ebca100a9dda`.
- Compare (`Developer` base, `main` head): **130 commits ahead / 0 behind**. The merge base equals the Developer tip; this is graph compatibility only.
- PR #35: open, draft, base `Developer`, head `main`; **351 changed files, 41,007 additions, 739 deletions**.
- Exact main check-run endpoint: **25/25 records completed successfully** for main SHA `8d8f0b8da4866ace0adeb90ce769d410c141de03`. The records include push and pull-request events; repeated names can represent separate events.
- Main branch API: `protected=false`; repository rulesets collection: empty.
- Developer branch API: `protected=true`; full effective classic protection settings were not readable through the connected integration (HTTP 403).
- Branch inventory: **38 refs** — 2 primary, 20 other non-primary, 16 `safety/*` snapshots.
- A comparison of the 20 non-safety non-primary refs found branch-only commits on all 20. A comparison of the 16 `safety/*` refs found zero branch-only commits relative to main; all are retained pending external recovery verification.
- PR #35's current head SHA matches the main SHA captured above.
- The repository's branch-reachability workflow is report-only: it audits refs but does not delete or rewrite them.

## Repository governance and branch protection

The live rulesets collection is empty and the main branch protected flag is false. The prepared [main ruleset JSON](github-main-branch-ruleset.json) is a template, not an active policy. Import and activate it through [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules) only after checking the preview and current required check names. Confirm it targets exactly `refs/heads/main`, requires pull requests and required checks, resolves review conversations, blocks branch deletion and non-fast-forward updates, and has an intentional bypass list.

The template sets zero mandatory approvals for a solo-maintainer setup. Seek independent human review when available. Do not describe main as protected until the live settings page confirms an active ruleset. The integration could not read full classic protection details for `Developer`; verify those directly in GitHub.

## PR #35 synchronization gate

**Keep PR #35 open and draft. Do not merge or fast-forward `Developer` yet.** The PR is large and mergeability or successful CI is not semantic approval.

Mandatory gates:

1. Review every changed file and path, including added, deleted, renamed, and binary assets; inspect scripts, workflows, projects, and educational learning files.
2. Review canonical `Prayag Gaikwad/` and legacy nested `Full-Stack-Development/Prayag Gaikwad/` trees deliberately. The nested-tree workflow creates a comparison report but does not fail on content differences.
3. Inspect both Windows worktrees, nested repositories/submodules, staged and unstaged changes, untracked/ignored files, local-only commits, and remotes.
4. On both PCs, create private encrypted Git/ref bundles and complete working-tree archives, copy to independent storage, verify SHA-256 hashes, and restore-test from the independent copies.
5. Activate and verify main protection.
6. Review full security-alert inventories and enable applicable security features.
7. Obtain independent review where available.
8. Re-fetch refs, the complete diff, and exact-head required checks immediately before synchronization.

GitHub safety refs preserve committed objects only; they do not capture uncommitted, untracked, ignored, or local-only files. The Windows backup helper and checklist exist in the repository, but their execution on either PC has not been verified.

## Branch retention

No branch is approved for deletion at this audit. The 20 other non-primary branches have branch-only history and must be reviewed individually for purpose, unique commits, open PR/workflow references, and recovery status. The 16 `safety/*` refs are retained until independent backup and restore validation is complete. Do not delete branches solely because they are old or behind main.

## CI and security coverage

The 25/25 successful records apply only to the exact main SHA captured in this report. Re-fetch status for any later SHA; never carry a previous commit's green status forward. The check inventory does not replace semantic review, browser/manual testing, or local recovery tests.

The connected integration did not expose complete Dependabot-alert, code-scanning, secret-scanning, push-protection, or account-wide security inventories. No zero-alert claim is made. Review GitHub's repository Security tab, security configuration, and account-level security overview.

## Follow-up checklist

- [ ] Activate and verify main's branch ruleset.
- [ ] Verify Developer's effective protection configuration.
- [ ] Run the recovery checklist on PC1 and PC2.
- [ ] Copy backups to independent storage and verify hashes.
- [ ] Restore-test from the independent copies.
- [ ] Review all PR #35 files and canonical/nested differences.
- [ ] Review repository and account security alerts/features.
- [ ] Obtain independent review where available.
- [ ] Re-fetch both refs and exact-head CI before any synchronization.

This report is a remote snapshot, not a certification that the two PCs are synchronized, backups are restorable, all content is correct, branch protection is active, or security alerts are absent.
