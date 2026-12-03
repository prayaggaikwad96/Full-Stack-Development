# Branch Protection Baseline — 3 December 2026

Repository: [prayaggaikwad96/Full-Stack-Development](https://github.com/prayaggaikwad96/Full-Stack-Development)

## Verified live state

| Item | Result |
| --- | --- |
| Default branch | `main` |
| Current main SHA | `eeeb459e0f1fbf5033b4de00fb59ba31875ee165` |
| Current Developer SHA | `50702be32d21c0216a45a2647cd6ebca100a9dda` |
| Main ahead / Developer behind | 109 / 0 commits |
| Main protected flag | `false` |
| Developer protected flag | `true` (effective settings not verified) |
| Repository rulesets | 0 returned |
| Main → Developer PR #35 | Open, draft; 296 changed paths |
| PR #76 | Merged on 3 December 2026 |
| PR #69 | Merged; form demo remediation |
| PR #74 | Merged; registration demo remediation |
| PR #75 | Merged; inquiry and newsletter demo remediation |
| PR #77 | Open, ready for review; documentation refresh |
| PR #78 | Open, ready for review; local-only form safety regression suite |

The remote commit graph is fast-forward-compatible, but local Windows worktrees and independent restore-tested backups remain unverified. See [the 3 December live audit](docs/live-github-audit-2026-12-03.md) for full details.

## Recommended main ruleset

Import [docs/github-main-branch-ruleset.json](docs/github-main-branch-ruleset.json) from [Repository Settings → Rules → Rulesets](https://github.com/prayaggaikwad96/Full-Stack-Development/settings/rules). Verify in the import preview that:

- The target is exactly `refs/heads/main`.
- Enforcement is Active.
- The bypass list is empty.
- Pull requests are required and all review conversations must be resolved.
- Current required checks are selected and strict/up-to-date checks are enabled.
- Branch deletion and non-fast-forward updates are blocked.
- The allowed merge methods match the repository settings.

The JSON is a prepared template, not an active policy. The latest live rulesets query returned an empty list, and `main` reports `protected=false`.

## Review policy and solo-maintainer constraint

The current `.github/CODEOWNERS` names only `@prayaggaikwad96`. Authors cannot approve their own pull requests. The prepared ruleset uses zero required approvals so a solo maintainer is not locked out; it still requires a PR, passing checks, and resolved conversations. Request genuine independent review for security-sensitive and high-impact changes. Once a qualified second reviewer is available, update CODEOWNERS and require at least one approval.

## Required status-check contexts

The prepared template lists the job-level contexts observed in recent GitHub Actions check runs:

- `CodeQL analysis`
- `Compare canonical and nested learning trees`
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

Reconfirm these exact names and their GitHub Actions source in a recent PR immediately before importing the ruleset. Do not substitute workflow display names for job-level check contexts. The nested-tree audit is a report-generation check, not a test asserting tree equality.

## Developer protection

Keep `Developer` protected. The branch object reports `protected=true` and exposes required status checks enforced for everyone: `Verify repository invariants`, `CodeQL analysis`, and the eight Python 3.12–3.15 / Node.js 22/24 matrix contexts. The detailed classic branch-protection endpoint returned HTTP 403, so independent approval count, stale-review dismissal, administrator enforcement, bypass actors, force-push restrictions, and deletion restrictions remain unverified. Inspect these settings in GitHub Settings separately.

## Verification after import

1. Confirm the ruleset appears as Active and targets only `main`.
2. Verify the effective required check list and no bypass actors.
3. Open a harmless test PR and confirm all expected checks run and pass.
4. Verify direct pushes, force pushes, and branch deletion are restricted as intended.
5. Re-fetch the branch and ruleset state; do not claim success until GitHub reports it.

The connected GitHub connection used for this audit can inspect branch/ruleset state but does not expose a branch-protection or ruleset write action. The ruleset therefore must be imported by a repository administrator in the GitHub Settings UI.
