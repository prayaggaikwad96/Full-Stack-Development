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
| Developer protected flag | `true` (effective settings not fully verified) |
| Repository rulesets | 0 returned |
| Main → Developer PR #35 | Open, draft; 298 changed paths |
| PR #74 | Merged; registration demo remediation |
| PR #75 | Merged; inquiry and newsletter demo remediation |
| PR #76 | Merged; previous documentation refresh |
| PR #79 | Current documentation refresh; see linked PR for state |
| PR #78 | Merged; local-only form safety regression tests |

The remote commit graph is fast-forward-compatible. This does not prove local Windows worktrees are synchronized or independently backed up. See [the live audit](docs/live-github-audit-2026-12-03.md).

## Main branch ruleset

Import [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json) from [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Verify before creating it:

- Target exactly `refs/heads/main`.
- Enforcement is Active.
- Bypass list is empty.
- Pull requests are required; all review conversations must be resolved.
- Required status checks are current, correct, and strict/up-to-date.
- Branch deletion and non-fast-forward updates are blocked.
- Allowed merge methods match repository settings.

The JSON is a template, not an active policy. The live rulesets query returned no rulesets and the `main` branch reports `protected=false`.

## Review policy

The current `.github/CODEOWNERS` names only `@prayaggaikwad96`. Authors cannot approve their own pull requests. The prepared ruleset uses zero required approvals so a solo maintainer is not locked out; it still requires a PR, passing checks, and resolved conversations. Request genuine independent review for security-sensitive and high-impact changes. Once a qualified second reviewer is available, update CODEOWNERS and require at least one independent approval.

## Required status checks

The prepared template lists these observed job-level contexts:

- `CodeQL analysis`
- `Compare canonical and nested learning trees`
- `Local-only form demo safety`
- `Validate ignore rules`
- `Verify repository invariants`
- `Python 3.12 / Node.js 22` and `Python 3.12 / Node.js 24`
- `Python 3.13 / Node.js 22` and `Python 3.13 / Node.js 24`
- `Python 3.14 / Node.js 22` and `Python 3.14 / Node.js 24`
- `Python 3.15 / Node.js 22` and `Python 3.15 / Node.js 24`

Reconfirm exact names and their GitHub Actions source immediately before importing the ruleset. The nested-tree audit generates a report; it does not assert that the two trees are identical.

## Developer protection

The branch object reports `protected=true`. The protection summary exposes required status checks, but the detailed classic branch-protection endpoint returned HTTP 403. Independent approval count, stale-review dismissal, administrator enforcement, bypass actors, force-push restrictions, and deletion restrictions therefore remain unverified. Inspect them in GitHub Settings.

## Verification after import

1. Confirm the ruleset appears as Active and targets only `main`.
2. Verify the effective required-check list and absence of unintended bypass actors.
3. Open a harmless test PR and confirm expected checks run and pass.
4. Verify direct pushes, force pushes, and branch deletion are restricted.
5. Re-fetch branch and ruleset state. Do not claim success until GitHub reports it.

The connected GitHub integration exposes read-only ruleset and branch-protection inspection, not ruleset creation or branch-protection writes. An administrator must import the template in GitHub Settings.
