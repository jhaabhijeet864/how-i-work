# Adoption Guide

You can use **How I Work** as a human-readable engineering handbook or as a single installable Agent Skill (`how-i-work`, command `/how-i-work`).

> **Note:** There is no automated installer yet. Installation is done manually by copying or linking `.agents/skills/how-i-work/`.

---

## 1. Reading Without Installing Anything

Browse the repository directly:

- Start with [README.md](../README.md) and [methodology/README.md](../methodology/README.md).
- Read the reference files in `.agents/skills/how-i-work/references/` (`engineering-principles.md`, `problem-solving.md`, `project-understanding.md`, `feature-development.md`, `debugging.md`, `ui-engineering.md`, `verification.md`).

---

## 2. Installing the Primary Skill into a Project

Copy `.agents/skills/how-i-work/` into your target repository's `.agents/skills/` directory:

```text
your-project/
└── .agents/
    └── skills/
        └── how-i-work/
            ├── SKILL.md
            └── references/
```

---

## 3. Installing Globally in Antigravity

Copy `.agents/skills/how-i-work/` into your global Antigravity skills directory:

- **macOS / Linux:** `~/.agents/skills/how-i-work/`
- **Windows:** `%USERPROFILE%\.agents\skills\how-i-work\`

---

## 4. Invoking It Manually

Once installed, Antigravity discovers `how-i-work` via its `SKILL.md` YAML frontmatter. To invoke it explicitly, use the `/how-i-work` command or ask the agent directly (e.g., *"Use `/how-i-work` to plan and implement this change."*).

---

## 5. Using with Other Supported Coding Agents

**How I Work** is model-agnostic and works across other coding agents (such as OpenCode, Claude Code, etc.):

- **Agents supporting Agent Skills (`SKILL.md`):** Place `.agents/skills/how-i-work/` in your project or global skills directory.
- **Agents using project instruction files:** Ensure your project has `AGENTS.md` (always), plus `GEMINI.md` (for Antigravity) or `CLAUDE.md` (for Claude), and point them to `methodology/README.md` or the relevant `.agents/skills/how-i-work/references/*.md` files.
