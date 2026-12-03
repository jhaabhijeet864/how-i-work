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

- [.github/workflows/release.yml](.github/workflows/release.yml) builds structured release notes containing:
  1. **`## Adopt`** — Exact `npx how-i-work@<version> init` command plus a pointer to the attached `how-i-work-<version>.zip` asset.
  2. **`## What's Changed`** — Extracted from the matching `## [X.Y.Z]` section in [CHANGELOG.md](CHANGELOG.md) (grouped under `### Added`, `### Changed`, `### Fixed`), or auto-generated via `gh release create --generate-notes` and [.github/release.yml](.github/release.yml) if no matching section exists.
  3. **`**Full Changelog**`** — Automatic GitHub compare link from the previous `v*.*.*` tag (`compare/<prev_tag>...<tag>`, or `commits/<tag>` for the initial release).
- [.github/workflows/release.yml](.github/workflows/release.yml) also builds `how-i-work-<version>.zip` by running the CLI's own `init` into a staging directory (so cross-repository links are normalized) and attaches it to the release.

### npm Publishing (`.github/workflows/publish.yml`)

The `how-i-work` npm package is versioned in lockstep with the repository: `package.json` `version` ↔ git tag `v<version>` ↔ `CHANGELOG.md` section `## <version>`.

- **Automated:** pushing a `v*.*.*` tag runs [.github/workflows/publish.yml](.github/workflows/publish.yml), which checks out that tag, runs `npm ci` and `npm test`, asserts the tag matches `package.json`, then runs `npm publish --provenance --access public`.
- **One-time setup:** add a repository secret named `NPM_TOKEN` containing an npm automation token with publish rights for the `how-i-work` package. Without it the workflow fails closed.
- **Manual fallback** (also the path to use before the secret exists):

```bash
npm test
npm publish --access public
```

- **Version consistency gate:** `publish.yml` fails if the pushed tag does not equal `v` + `package.json` `version`, so a stale version number cannot ship.

### Release Note Writing Standard

Every entry in [CHANGELOG.md](CHANGELOG.md) and tagged release notes should follow an impact-first style:

- Group entries under **`Added`**, **`Changed`**, and **`Fixed`**.
- Write each bullet as **`**Headline of what changed and why** — concrete details (affected files, rules, flags, or boundaries)`** rather than vague one-liners.
