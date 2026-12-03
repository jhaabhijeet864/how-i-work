# Changelog

All notable changes to this repository will be documented in this file.

## [Unreleased]

### Added

- Initial repository scaffold (`README.md`, `AGENTS.md`, `docs/`, `methodology/`, `.agents/skills/how-i-work/`, `templates/`, `examples/`, `evaluations/`).
- Populated `how-i-work` skill router (`SKILL.md`) and all seven methodology reference documents from the personal workflow extraction interview (Rounds 1–5) and anonymized structural patterns from real `AGENTS.md` and `DESIGN.md` files:
  - Model-agnostic, "lazy senior dev" engineering principles and enterprise vs. OSS vs. personal context rules.
  - Open-Questions Hard Gate for `/plan` and phase plans.
  - Feature-branch & `main` guard, dependency approval gate, and single-IDE rule for confidential/enterprise repos.
  - GitHub-issue-first bug investigation and human-evaluated root-cause standard.
  - Mandatory `DESIGN.md` creation and anti-slop UI standards.
  - Two-Step Verification (automated/DevTools checks + interactive end-to-end proof).
  - Updated Antigravity and GSD Core integration guides.
- Added `.github/` automation and community templates:
  - CI validation workflow (`.github/workflows/ci.yml`) checking required files, single-skill rule, `SKILL.md` YAML frontmatter, and relative Markdown link integrity.
  - Automated release workflow (`.github/workflows/release.yml`) and release notes configuration (`.github/release.yml`).
  - Pull request template (`.github/PULL_REQUEST_TEMPLATE.md`).
- Added open-source governance Markdown files: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md`.
- Populated human-readable handbook docs under `methodology/` (`workflow-lifecycle.md`, `rules-and-gates.md`, `anti-patterns.md`).
- Populated sanitized structural examples under `examples/` (`agents-md-map-pattern.md`, `design-md-anti-slop-pattern.md`, `plan-open-questions-gate.md`).
- Populated behavioral evaluation suite under `evaluations/behavioral-checks.md`.
- Added starter templates (`templates/agents-md-template.md`, `templates/design-md-template.md`).
- Added MIT `LICENSE` and repository hygiene/review configs (`.gitignore`, `.editorconfig`, `.gitattributes`, `.base64scanignore`, `.coderabbit.yaml`, `.markdownlint.json`).
- Upgraded `AGENTS.md` as master governance hub with Model/Runtime Redirect and Quick Lookup tables, and added model-specific entrypoints (`CLAUDE.md`, `GEMINI.md`, `.clinerules`).
- Added `CONTEXT.md`, `VERSIONING.md`, `TESTING_STANDARDS.md`, and `README.md` Star History section.
- Expanded `.github/workflows/ci.yml` with PyYAML, redirect, LF line-ending, empty-link, and `markdownlint-cli2` checks.
