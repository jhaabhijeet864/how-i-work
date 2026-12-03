# How I Work

Abhijeet Jha's personal agentic workflow and methodologies for better software engineering.

This is a personal engineering knowledge repository, independent of Pathixo or any company or organization.

## What Is How I Work?

**How I Work** captures how Abhijeet Jha actually works with AI coding agents—turning real development habits, quality gates, and anti-slop rules into a reproducible engineering methodology.

It serves two audiences:

1. **Developers (Handbook Mode):** Read the methodology directly to understand how planning, repository investigation, debugging, anti-slop UI engineering, and two-step verification fit together.
2. **AI Coding Agents (Agent Skill Mode):** Install ONE primary skill—[how-i-work](.agents/skills/how-i-work/SKILL.md) (invoked via `/how-i-work`)—which progressively loads only the reference docs relevant to the current task.

## Core Highlights of the Methodology

- **Model-Agnostic & Evidence-Based:** Works across Antigravity, OpenCode, Claude, and other coding agents. Every documented practice is traced to confirmed interview findings or observed `AGENTS.md` / `DESIGN.md` structures.
- **Open-Questions Hard Gate:** Agents must never start coding while open-ended questions remain unanswered in a `/plan` artifact or phase plan.
- **Feature-Branch & `main` Guard:** Always work on a feature branch; never push directly to `main` or auto-commit without explicit permission.
- **Anti-Slop UI Discipline:** Requires `DESIGN.md` before UI code (banning purple gradients, mesh backgrounds, pill badges, and placeholder slop), backed by `modern-web-guidance` and Chrome DevTools.
- **Two-Step Verification:** Automated checks (`typecheck`/`lint`/`tests`/`build`) are never enough—every interactive button, slider, and output must be verified end-to-end before handoff.

## Current Maturity & Scope

- **Populated:** Core engineering principles, problem solving, repository investigation, planning gates, feature development, bug investigation, UI engineering, two-step verification, Antigravity/GSD integration, sanitized structural examples ([examples/](examples/README.md)), behavioral evaluations ([evaluations/](evaluations/README.md)), and starter templates ([templates/](templates/workflow-extraction-record.md)).
- **Future Versions (v2+):** Expanded anti-slop catalog and additional narrative post-mortems from future sessions.

## Repository Navigation

- [AGENTS.md](AGENTS.md) — Governance rules and model/runtime router
- [CLAUDE.md](CLAUDE.md) — Claude-specific reasoning & execution cues
- [GEMINI.md](GEMINI.md) — Antigravity/Gemini-specific workflow & tooling cues
- [CONTEXT.md](CONTEXT.md) — Living architectural rationale, boundaries, and settled decisions
- [VERSIONING.md](VERSIONING.md) — SemVer (`v0.x.y`), changelog promotion, and release checklist
- [TESTING_STANDARDS.md](TESTING_STANDARDS.md) — CI gates, evaluations, and Two-Step Verification standard
- [CONTRIBUTING.md](CONTRIBUTING.md) — Contribution workflow and PR guidelines
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — Community standards and conduct expectations
- [SECURITY.md](SECURITY.md) — Security and confidential-exposure reporting policy
- [LICENSE](LICENSE) — MIT License
- [CHANGELOG.md](CHANGELOG.md) — Version history and notable changes
- [methodology/README.md](methodology/README.md) — Methodology architecture and index
- [.agents/skills/how-i-work/SKILL.md](.agents/skills/how-i-work/SKILL.md) — Primary `how-i-work` Agent Skill (`/how-i-work`)
- [docs/getting-started.md](docs/getting-started.md) — Quick orientation for readers and adopters
- [docs/adoption-guide.md](docs/adoption-guide.md) — Handbook, project-level, global Antigravity, manual invocation, and multi-agent usage
- [docs/integrations/antigravity.md](docs/integrations/antigravity.md) — Antigravity workflow (`/plan`, `GEMINI.md`, DevTools, exclusions)
- [docs/integrations/gsd-core.md](docs/integrations/gsd-core.md) — Optional GSD Core integration
- [templates/workflow-extraction-record.md](templates/workflow-extraction-record.md) — Template for recording future workflow observations
- [templates/agents-md-template.md](templates/agents-md-template.md) — Starter `AGENTS.md` map and ruleset template
- [templates/design-md-template.md](templates/design-md-template.md) — Starter `DESIGN.md` anti-slop template
- [examples/README.md](examples/README.md) — Sanitized structural patterns and workflow walkthroughs
- [evaluations/README.md](evaluations/README.md) — Behavioral gate evaluation scenarios

## Star History

<a href="https://www.star-history.com/#jhaabhijeet864/how-i-work&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=jhaabhijeet864/how-i-work&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=jhaabhijeet864/how-i-work&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=jhaabhijeet864/how-i-work&type=Date" />
  </picture>
</a>
