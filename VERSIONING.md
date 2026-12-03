# VERSIONING.md

Versioning, changelog promotion, and release policy for **How I Work**.

## Versioning Scheme

**How I Work** follows [Semantic Versioning 2.0.0](https://semver.org/):

- **Pre-1.0 Stage (`v0.x.y`):** The repository is currently in `v0.x.y` while core methodology extractions, behavioral evaluations, and governance standards stabilize.
- **Post-1.0 Stage (`vMAJOR.MINOR.PATCH`):** Once core methodologies and evaluation suites are stable, releases will follow strict `v1.0.0+` SemVer.

### Increment Criteria

| Bump | When to Use | Examples |
| :--- | :--- | :--- |
| **MAJOR** (`X.0.0`) | Breaking changes to the `how-i-work` skill interface, `/how-i-work` invocation, or mandatory workflow gates | Renaming/restructuring `SKILL.md` entry contract, breaking gate changes |
| **MINOR** (`0.X.0` / `x.Y.0`) | Additive, backward-compatible methodology practices, templates, handbook sections, or skill capabilities | New extracted workflow patterns, new templates, new CI checks |
| **PATCH** (`0.0.X` / `x.y.Z`) | Non-breaking fixes and refinements | Typo fixes, broken link repairs, YAML/lint tweaks, clarifications |

## Changelog & Tagging Workflow

All notable changes are tracked in [CHANGELOG.md](CHANGELOG.md) under `## [Unreleased]`.

### Pre-Release Checklist

Before creating a release tag (`vX.Y.Z`):

1. Confirm all feature branches for the release are merged via PR into `main`.
2. Verify CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) is green on `main`.
3. Promote items in [CHANGELOG.md](CHANGELOG.md) from `## [Unreleased]` to `## [X.Y.Z] - YYYY-MM-DD`.
4. Commit the changelog promotion on a release prep branch via PR to `main` (never push directly to `main`).
5. Tag `vX.Y.Z` from `main` and push the tag (or trigger `workflow_dispatch` on `release.yml`).

### Automated Release Notes (`.github/workflows/release.yml`)

When a `v*.*.*` tag is pushed (or `workflow_dispatch` is triggered):

- [.github/workflows/release.yml](.github/workflows/release.yml) extracts the matching `## [X.Y.Z]` section from [CHANGELOG.md](CHANGELOG.md) as the GitHub Release body.
- If no matching section exists in `CHANGELOG.md`, the workflow falls back to `gh release create --generate-notes`, categorized via [.github/release.yml](.github/release.yml) (`Methodology & Skill`, `Documentation`, `CI & Maintenance`, `Other Changes`).
