# Protecting `main` and `developer`

**Repository:** `prayaggaikwad96/Full-Stack-Development`  
**Verification date:** 18 December 2026

## Current remote evidence

| Ref | Latest audit reference | Branch summary |
|---|---|---|
| `main` | See [late-morning remote audit](LIVE_REMOTE_BRANCH_SYNC_AUDIT_2026-12-18.md) | `protected=true` |
| `developer` | See [late-morning remote audit](LIVE_REMOTE_BRANCH_SYNC_AUDIT_2026-12-18.md) | `protected=true`; identical to `main` |

At the start of the 18 December late-morning refresh, both primary refs pointed to `01c8ecc159350e0e6d43afd461b7c4530c14c25d` and compared 0 ahead / 0 behind. The audit report records the exact baseline and the documentation-only fast-forward that followed. This confirms GitHub refs only; it does not prove either Windows worktree is clean or restorable. Keep issue #28 open until both PCs have separate verified backups and restore tests.

The repository rulesets endpoint returned zero active rulesets. Detailed classic branch-protection reads returned HTTP 403 to the connected integration. Therefore, the effective required reviews, status checks, conversation resolution, bypass policy, force-push restrictions, and deletion restrictions are **unverified**. A `protected=true` branch summary is not proof of the exact rules enforced.

## Recommended policy for `main`

Use an active repository ruleset that targets exactly `refs/heads/main`:

- Require pull requests before changes reach `main`.
- Require all review conversations to be resolved.
- Require current, successful status checks from the repository's CI workflows.
- Require up-to-date branches before merging where practical.
- Block force-pushes and branch deletion.
- Keep bypass permissions minimal and explicit.
- Prefer an independent reviewer when one is available. A solo maintainer should not treat their own comments as independent approval.
- Use a merge strategy consistent with the repository's chosen history policy; the repository currently permits merge, squash, and rebase.

### Candidate required status contexts

Confirm exact workflow/job names in GitHub's ruleset import preview before enabling them. Do not add a context that is not emitted by a required workflow, and ensure job names are unique across workflows.

| Context | Purpose |
|---|---|
| `CodeQL analysis` | Security analysis |
| `Verify repository invariants` | Repository consistency assertions |
| `Local-only form demo safety` | Form-demo regression checks |
| `Validate ignore rules` | Root ignore-rule validation |
| `Python 3.12 / Node.js 22` | Compatibility matrix |
| `Python 3.12 / Node.js 24` | Compatibility matrix |
| `Python 3.13 / Node.js 22` | Compatibility matrix |
| `Python 3.13 / Node.js 24` | Compatibility matrix |
| `Python 3.14 / Node.js 22` | Compatibility matrix |
| `Python 3.14 / Node.js 24` | Compatibility matrix |
| `Python 3.15 / Node.js 22` | Compatibility matrix |
| `Python 3.15 / Node.js 24` | Compatibility matrix |

The nested-tree comparison is informational/report-only. Do not make equality between the canonical and legacy learning trees a required status gate; those trees need deliberate content review.

## Recommended policy for `developer`

Keep lowercase `developer` as the one development branch. Protect it against deletion and non-fast-forward updates. Direct owner pushes may remain available only if that is still the deliberate daily-development workflow. Promote reviewed stable work from `developer` to `main` through a pull request.

After a merge to `main`, fetch both refs and update `developer` using a normal fast-forward only when its current head is the expected ancestor. Never force-reset or rewrite `developer` merely to make the branch names appear synchronized.

## How to apply and verify

1. Open [Repository Settings → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules).
2. Review the importable template at [`github-main-branch-ruleset.json`](github-main-branch-ruleset.json). A template file is not an active ruleset.
3. Create or update an active ruleset for `refs/heads/main` with the intended PR, checks, conversation, force-push, deletion, and bypass settings.
4. Create a separate policy for `refs/heads/developer` that blocks deletion and non-fast-forward updates while preserving the chosen developer workflow.
5. Reopen the ruleset page and verify the policies are active and target the exact case-sensitive branch names.
6. Test a harmless pull request to confirm the required checks appear and are enforced.
7. Keep issue #53 open until the effective settings have been independently verified and recorded.

## Security and dependency controls

Review [Security and analysis settings](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/security_analysis) and the repository Security tab for the dependency graph, Dependabot alerts, secret scanning, push protection, and code scanning. The integration used for this audit could not retrieve the full alert inventories or change these settings. An inaccessible alert endpoint is not evidence of zero alerts.

The CodeQL Action update to immutable upstream v4.39.7 is present on the synchronized primary branch baseline. Keep Dependabot enabled for the ecosystems that actually have manifests/lockfiles, and review every alert. If a credential is exposed, revoke and rotate it rather than merely removing it from the latest commit.

## Current documentation and branch health

- Shared branch-health snapshot: [`GITHUB_BRANCH_HEALTH_2026-12-18.md`](GITHUB_BRANCH_HEALTH_2026-12-18.md).
- Live repository audit: [`live-github-audit-2026-12-18.md`](live-github-audit-2026-12-18.md).
- Recovery steps: [`WINDOWS_LOCAL_RECOVERY_CHECKLIST.md`](WINDOWS_LOCAL_RECOVERY_CHECKLIST.md).

Keep all unique-history branches until both-PC backups and restore tests are evidenced and branch-specific content has been reviewed. Branch age, names, and ahead/behind numbers alone are not sufficient reasons to delete a ref.

## Official GitHub guidance

- [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [About rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
- [Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [Managing security and analysis settings](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-security-and-analysis-settings-for-your-repository)