# Changelog

All notable changes to this repository will be documented in this file.

Entries follow an impact-first format (`**What changed and why** — exact files, scope, and behavior`) grouped under `Added`, `Changed`, and `Fixed` so releases match the standard defined in [VERSIONING.md](VERSIONING.md).

## [Unreleased]

### Added

- **Single `how-i-work` Agent Skill and progressive reference modules** — `.agents/skills/how-i-work/SKILL.md` (`/how-i-work`) acts as a concise, model-agnostic router that loads only task-relevant references (`engineering-principles.md`, `problem-solving.md`, `project-understanding.md`, `feature-development.md`, `debugging.md`, `ui-engineering.md`, `verification.md`) instead of loading all methodology docs upfront.
- **Evidence-based personal methodology extraction** — Populated the skill references and human-readable handbook (`methodology/workflow-lifecycle.md`, `methodology/rules-and-gates.md`, `methodology/anti-patterns.md`) strictly from confirmed workflow interview findings and anonymized real project structures, encoding the Open-Questions Hard Gate, feature-branch & `main` guard, dependency approval gate, mandatory `DESIGN.md` anti-slop rules, and Two-Step Verification.
- **Sanitized structural examples, behavioral evaluations, and starter templates** — Added `examples/` (`agents-md-map-pattern.md`, `design-md-anti-slop-pattern.md`, `plan-open-questions-gate.md`), `evaluations/behavioral-checks.md` (6 pass/fail gate checks), and reusable starters in `templates/` (`workflow-extraction-record.md`, `agents-md-template.md`, `design-md-template.md`).
- **Model-redirected multi-agent entrypoints** — Added `CLAUDE.md` (thinking-centric & downside cues), `GEMINI.md` (Antigravity `/plan` vs. GSD routing, `chrome-devtools-mcp`, `modern-web-guidance`, no Swarm/`rea`), and `.clinerules` (slim gate wrapper) so each runtime gets tailored cues without duplicating shared rules.
- **Repository governance, licensing, and living context docs** — Added MIT `LICENSE`, `CONTEXT.md` (architectural rationale, non-goals, settled decisions), `VERSIONING.md` (`v0.x.y` SemVer & release-note standard), `TESTING_STANDARDS.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md`.
- **Zero-dependency `how-i-work` npm CLI installer and test suite** — Added `package.json`, `package-lock.json`, `bin/how-i-work.js`, `lib/` (`cli.js`, `install.js`, `links.js`, `paths.js`), and `test/install.test.js` (`init`, `doctor`, `update`, `info`, `--global`, `--agent`, `--entrypoints`, `--force`, `--dry-run`) so users can install the skill in one command without cloning.
- **Automated npm publishing and skill `.zip` release assets** — Added `.github/workflows/publish.yml` and updated `.github/workflows/release.yml` to build and attach `how-i-work-<version>.zip` with normalized version-pinned cross-links.
- **Cross-platform hygiene, review, and CI lint automation** — Added `.gitignore` (excluding `.planning/`, `node_modules/`, `dist/`, `*.tgz`), `.editorconfig` and `.gitattributes` (`LF` normalization), `.base64scanignore`, `.coderabbit.yaml` (`assertive` profile with `AGENTS.md` `path_instructions`), `.markdownlint.json`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/workflows/ci.yml`, and `.github/workflows/release.yml`.
- **npm-installable `how-i-work` installer CLI** — Added `package.json` (zero runtime dependencies, `bin` entry `how-i-work`), `bin/how-i-work.js`, and `lib/{cli,install,links,paths}.js` exposing `init`, `update`, `doctor`, `info`, and `help` with `--global`, `--agent <auto|antigravity|opencode|claude>`, `--entrypoints`, `--force`, and `--dry-run`, so adoption is `npx how-i-work init` instead of cloning and copying by hand.
- **Version-pinned link normalization on install** — Installed files rewrite only those relative Markdown links that cannot resolve in the target to `https://github.com/jhaabhijeet864/how-i-work/blob/<tag>/…`, keep skill-internal and co-installed entrypoint links relative, and leave fenced code blocks byte-identical (`lib/links.js`).
- **Installer test suite** — Added `test/install.test.js` (13 `node:test` cases, no test dependencies) covering install, link pinning, overwrite protection, entrypoint never-overwrite, global+entrypoints refusal, `doctor` pass/fail, `update` re-sync, and `--dry-run`.
- **npm publish and release `.zip` automation** — Added `.github/workflows/publish.yml` (`npm publish --provenance --access public` on `v*.*.*` tags, gated by an `NPM_TOKEN` secret and a tag↔`package.json` version check) and extended `.github/workflows/release.yml` to build `how-i-work-<version>.zip` through the CLI's own `init` and attach it to the GitHub Release.

### Changed

- **Upgraded `AGENTS.md` into the master hub and router** — Preserved all 8 Core Governance Rules while adding the `Model / Runtime Redirect` table and `"Where Does X Live?"` quick lookup matrix so agents read `AGENTS.md` first and branch to model-specific cues.
- **Standardized release automation and changelog structure** — Updated `.github/workflows/release.yml`, `.github/release.yml`, and `CHANGELOG.md` to emit `Adopt`, `What's Changed` (`Added` / `Changed` / `Fixed`), and `Full Changelog` compare links cleanly on tagged releases.
- **Updated `README.md` navigation and Star History** — Added links to all governance, context, versioning, testing, and model-entrypoint docs plus the adaptive light/dark Star History chart for `jhaabhijeet864/how-i-work`.
- **Adoption now leads with `npx` instead of manual copying** — Added a `## Install` section to `README.md` and rewrote `docs/adoption-guide.md` around `npx how-i-work init` / `doctor` / `update` / `info`, keeping the release `.zip` and clone-and-copy paths as documented fallbacks and stating the installer's overwrite-safety rules.
- **Scoped the project to skill + handbook + installer** — `CONTEXT.md` no longer lists an npm package/CLI installer as a non-goal; it now documents terminal distribution as a fourth architectural layer and records the shippable surface as skill, handbook, and installer only (still no web app, hooks, or MCP server).
- **CI now validates the npm package, not just the docs** — `.github/workflows/ci.yml` requires `package.json`, `package-lock.json`, `bin/`, `lib/`, and `test/` files, parses `package.json`/`package-lock.json` as JSON, checks `*.js` for CRLF, runs `npm ci` + `npm test`, and fails if `npm pack --dry-run` would ship without the CLI/skill entry points or leak `.planning/`, `test/`, `.github/`, or `package-lock.json`.
- **CodeRabbit now reviews the installer** — `.coderabbit.yaml` gained `path_instructions` for `bin/**` (thin dispatch, explicit exit codes), `lib/**` (dependency-free, overwrite and link-pinning invariants), and `test/**` (safety-rule coverage over happy paths).

### Fixed

- **Resolved 103 Markdown spacing lint issues across 18 files** — Added missing blank lines around headings (`MD022`) and lists (`MD032`) and normalized all text files to `LF` so `markdownlint-cli2` and CI line-ending checks pass with zero issues.
