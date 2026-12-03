# Branch Protection Baseline — 3 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified live state

| Item | Result |
| --- | --- |
| Default branch | `main` |
| Current main SHA | `96ead770164809b3e72c96631f1f5a28c94305fb` |
| Current Developer SHA | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Main ahead / Developer behind | 112 / 0 commits |
| Main protected flag | `false` |
| Developer protected flag | `true`; 10 required check contexts exposed |
| Repository rulesets | 0 returned |
| PR #35 | Open, draft; 298 changed paths |
| PR #74 / #75 | Merged; local-only registration and inquiry/newsletter remediations |
| PR #78 | Merged; local-only form-demo regression tests and CI |
| PR #77 | Open; this documentation refresh |

Remote ancestry is fast-forward-compatible, but it does not establish that either Windows worktree is clean or independently restorable. The current branch comparison is 112 ahead / 0 behind; do not treat it as local synchronization evidence.

## Main ruleset — prepared, not active

Import [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json) from [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). The live rulesets endpoint returned an empty list and the `main` branch object reports `protected=false`.

Before creating the ruleset, verify:
- Target exactly `refs/heads/main`.
- Enforcement set to **Active**.
- No routine bypass actors.
- Pull requests required and review conversations must be resolved.
- Strict/up-to-date required checks enabled.
- Branch deletion and non-fast-forward updates blocked.
- Merge methods match the repository's preferred policy.

The JSON is only a template until the ruleset appears as Active in GitHub.

## Required status-check contexts in the prepared template

The prepared ruleset now includes the local-only form regression check introduced in PR #78. It lists these job-level contexts (all from GitHub Actions, integration ID 15368):

- `CodeQL analysis`
- `Compare canonical and nested learning trees`
- `Local-only form demo safety`
- `Validate ignore rules`
- `Verify repository invariants`
- `Python 3.12 / Node.js 22`
- `Python 3.12 / Node.js 24`
- `Python 3.13 / Node.js 22`
- `Python 3.13 / Node.js 24`
- `Python 3.14 / Node.js 22`
- `Python 3.14 / Node.js 24`
- `Python 3.15 / Node.js 22`
- `Python 3.15 / Node.js 24`

The nested-tree job generates a report; it does not assert semantic equality between the canonical and legacy nested learning trees. The dedicated form-safety check statically guards local-only examples; it is not a substitute for browser QA.

## Review policy and CODEOWNERS

The current `.github/CODEOWNERS` names only `@prayaggaikwad96`. The prepared ruleset uses zero required approvals so a solo maintainer is not locked out; it still requires PRs, checks, and resolved conversations. Do not treat an author's own review as independent approval. Once a qualified second reviewer is consistently available, update CODEOWNERS and require at least one independent approval for appropriate changes.

## Developer protection

GitHub reports `Developer protected=true` and exposes these 10 required contexts with enforcement level `everyone`:

- `Verify repository invariants`
- `CodeQL analysis`
- The eight Python 3.12–3.15 / Node.js 22/24 matrix jobs.

The detailed classic branch-protection endpoint returned HTTP 403 through the connected integration. Consequently, the effective independent-approval count, stale-review dismissal, administrator enforcement, bypass actors, force-push restrictions, and deletion restrictions are not verified. Inspect those settings separately in GitHub Settings.

## Verification after importing the main ruleset

1. Confirm the ruleset appears as Active and targets only `main`.
2. Verify the required contexts and no bypass actors.
3. Open a harmless test PR and confirm all required checks run and pass.
4. Confirm direct pushes, force pushes, and deletion are blocked as intended.
5. Re-fetch the branch and ruleset state; do not claim protection until GitHub confirms it.

The connected GitHub integration used for this audit exposes read-only branch/ruleset inspection, not ruleset creation or branch-protection writes. A repository administrator must import and verify the template in GitHub Settings.
