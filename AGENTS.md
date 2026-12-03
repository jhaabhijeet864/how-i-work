# AGENTS.md

Instructions for AI agents maintaining or contributing to `how-i-work`.

## Core Governance Rules

1. **Preserve Existing Content:** Never overwrite or delete existing documented practices, examples, or notes without explicit instruction.
2. **Never Invent Personal Practices:** Do not fabricate Abhijeet Jha's personal methodologies, preferences, or examples. Any unextracted or deferred area must remain clearly marked as awaiting workflow extraction.
3. **Separate Observed Behavior from Hypotheses:** Maintain evidence classification (`[CONFIRMED]`, `[OBSERVED]`, `[INFERRED]`, `[PROPOSED]`). Never present inferred or proposed ideas as established personal methodology.
4. **Require Evidence Before Promotion:** Use [templates/workflow-extraction-record.md](templates/workflow-extraction-record.md) and explicit human review before promoting any new practice into finalized methodology docs.
5. **Preserve Scope & Single-Skill Rule:** Keep `how-i-work` as the **only** custom skill (`.agents/skills/how-i-work/`) and `/how-i-work` as the **only** custom slash command. Do not create separate skills for debugging, UI, or other disciplines.
6. **Avoid Unnecessary Abstractions & Files:** Keep the repository small, intentional, and focused on documentation and the skill. Do not add scripts, packages, apps, hooks, MCP servers, or plugin manifests unless explicitly requested.
7. **Maintain Formatting & Relative Links:** Keep Markdown formatting consistent and ensure all relative Markdown links resolve cleanly.
8. **Git Discipline:** Never commit or push automatically without explicit user permission in that exact turn. Check the branch before major actions and never push directly to `main`.

## Maintenance Guidelines

- Keep `SKILL.md` concise as a central router; place detailed methodology in `.agents/skills/how-i-work/references/*.md`.
- Update [CHANGELOG.md](CHANGELOG.md) when meaningful changes are made.
- Run `npm test` after changing `bin/` or `lib/`; the installer is verified by `test/install.test.js`, not by inspection.

## Model / Runtime Redirect

Read this file first for shared governance. Then read your model/runtime-specific file for tailored reasoning, tooling, and workflow cues:

| Model / Runtime | Dedicated Entrypoint | Focus |
| :--- | :--- | :--- |
| **Claude / Claude Code** | [CLAUDE.md](CLAUDE.md) | Thinking-first & downside analysis, Open-Questions stop gate, progressive reference loading |
| **Antigravity / Gemini** | [GEMINI.md](GEMINI.md) | `/plan` vs. GSD routing, `chrome-devtools-mcp` & `modern-web-guidance`, single-IDE preference, exclusions |
| **Cline / IDE Agents** | [.clinerules](.clinerules) | Slim gate wrapper redirecting to `AGENTS.md` |

## "Where Does X Live?" Quick Lookup

| If you are looking for... | Go to this exact path: |
| :--- | :--- |
| **Primary Agent Skill (`/how-i-work`)** | [.agents/skills/how-i-work/SKILL.md](.agents/skills/how-i-work/SKILL.md) |
| **Skill reference modules** | `.agents/skills/how-i-work/references/*.md` |
| **Human-readable methodology handbook** | [methodology/README.md](methodology/README.md) |
| **Adoption & Antigravity / GSD guides** | [docs/adoption-guide.md](docs/adoption-guide.md), [docs/integrations/antigravity.md](docs/integrations/antigravity.md), [docs/integrations/gsd-core.md](docs/integrations/gsd-core.md) |
| **Sanitized real examples** | [examples/README.md](examples/README.md) |
| **Starter templates & extraction records** | [templates/workflow-extraction-record.md](templates/workflow-extraction-record.md), [templates/agents-md-template.md](templates/agents-md-template.md), [templates/design-md-template.md](templates/design-md-template.md) |
| **Behavioral gate evaluations** | [evaluations/README.md](evaluations/README.md) |
| **CI, release & npm publish configs** | [.github/workflows/ci.yml](.github/workflows/ci.yml), [.github/workflows/release.yml](.github/workflows/release.yml), [.github/workflows/publish.yml](.github/workflows/publish.yml), [.coderabbit.yaml](.coderabbit.yaml) |
| **Living context, versioning & testing** | [CONTEXT.md](CONTEXT.md), [VERSIONING.md](VERSIONING.md), [TESTING_STANDARDS.md](TESTING_STANDARDS.md) |
| **License & repo hygiene configs** | [LICENSE](LICENSE), [.editorconfig](.editorconfig), [.gitattributes](.gitattributes), [.base64scanignore](.base64scanignore), [.markdownlint.json](.markdownlint.json) |
| **npm installer CLI & its tests** | [package.json](package.json), [bin/how-i-work.js](bin/how-i-work.js), [lib/cli.js](lib/cli.js), [lib/install.js](lib/install.js), [test/install.test.js](test/install.test.js) |
