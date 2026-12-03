# Getting Started

Welcome to **How I Work** — Abhijeet Jha's personal agentic workflow and methodologies for better software engineering.

## Two Ways to Use It

1. **Read as a Handbook:** Browse [methodology/README.md](../methodology/README.md) and the seven reference documents under [.agents/skills/how-i-work/references/](../.agents/skills/how-i-work/SKILL.md) to adopt these engineering gates and anti-slop rules manually.
2. **Use as an Agent Skill:** Run `npx how-i-work@latest init` (add `--global` for every project, `--agent claude` for Claude Code, `--entrypoints` to also add `AGENTS.md`/`CLAUDE.md`/`GEMINI.md`/`.clinerules`) so your AI coding agent applies the workflow automatically or via `/how-i-work`. See the [Adoption Guide](adoption-guide.md) for the release `.zip` and clone-and-copy alternatives.

## Core Workflow at a Glance

1. **Inspect First:** Read `AGENTS.md` (docs/subsystem map), `GEMINI.md`/`CLAUDE.md`, `RULES.md`, `DESIGN.md`, and `CONTRIBUTING.md`.
2. **Branch Safely:** Create/check a feature branch; never push to `main`.
3. **Plan & Gate:** Use `/plan` for routine changes or GSD milestones/phases for large projects. **Never implement while open questions remain unanswered.**
4. **Build & Check UI Discipline:** Ask before new dependencies; require `DESIGN.md` before UI code.
5. **Two-Step Verify:** Pass automated checks *and* verify every interactive control and output end-to-end before handoff.

## Next Steps

- [Adoption Guide](adoption-guide.md) — Installation and invocation across agents
- [Antigravity Integration](integrations/antigravity.md) — Using `/how-i-work`, `/plan`, and Chrome DevTools in Antigravity
- [GSD Core Integration](integrations/gsd-core.md) — Combining `how-i-work` with optional GSD Core
