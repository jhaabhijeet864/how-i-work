# Contributing to How I Work

Thank you for your interest in contributing to **How I Work**.

## Governance & Core Rules

Before making any changes, read [AGENTS.md](AGENTS.md) and follow these non-negotiable rules:

1. **Preserve Personal Methodology Fidelity:** Never invent or fabricate Abhijeet Jha's personal workflows. New practices must be backed by real evidence using [templates/workflow-extraction-record.md](templates/workflow-extraction-record.md) and reviewed before promotion.
2. **Evidence Classification:** Keep `[CONFIRMED]`, `[OBSERVED]`, `[INFERRED]`, and `[PROPOSED]` labels accurate. Propose improvements as `[PROPOSED]` rather than presenting them as established methodology.
3. **Single-Skill Rule:** Keep `how-i-work` as the **only** Agent Skill (`.agents/skills/how-i-work/`) and `/how-i-work` as the **only** custom command.
4. **Keep It Minimal:** This is a documentation and skill repository. Do not add scripts, packages, apps, hooks, MCP servers, or unnecessary files unless explicitly requested.
5. **No Confidential Leaks:** Never commit proprietary project names, credentials, internal URLs, or private company details into examples or references.

## Pull Request Workflow

1. **Open or Link an Issue:** For bugs or non-trivial changes, open or reference a GitHub issue first.
2. **Work on a Feature Branch:** Always create a feature branch—never push directly to `main`.
3. **Validate Locally Before Raising a PR:**
   - Verify `.agents/skills/how-i-work/SKILL.md` exists with valid YAML frontmatter and is the only `SKILL.md`.
   - Verify all relative Markdown links resolve cleanly.
   - Run `npm ci && npm test` after touching `bin/`, `lib/`, or `test/`.
   - Run `npx markdownlint-cli2 --config .markdownlint.json "**/*.md" "#.planning/**"`.
   - Update [CHANGELOG.md](CHANGELOG.md) under `[Unreleased]` for meaningful changes.
4. **Open a Pull Request:** Fill out [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md) and ensure the CI workflow passes.

## Releasing

Publishing is covered in [VERSIONING.md](VERSIONING.md). In short: `package.json` `version`, the `v*.*.*` git tag, and the `CHANGELOG.md` section must agree; pushing the tag runs [.github/workflows/publish.yml](.github/workflows/publish.yml) (requires the `NPM_TOKEN` repository secret) and [.github/workflows/release.yml](.github/workflows/release.yml) (attaches `how-i-work-<version>.zip`).

Manual fallback when the secret is not configured:

```bash
npm test
npm publish --access public
```
