# Adoption Guide

You can use **How I Work** as a human-readable engineering handbook or as a single installable Agent Skill (`how-i-work`, command `/how-i-work`).

---

## 1. Reading Without Installing Anything

Browse the repository directly:

- Start with [README.md](../README.md) and [methodology/README.md](../methodology/README.md).
- Read the reference files in `.agents/skills/how-i-work/references/` (`engineering-principles.md`, `problem-solving.md`, `project-understanding.md`, `feature-development.md`, `debugging.md`, `ui-engineering.md`, `verification.md`).

---

## 2. Install with npx (Recommended)

The `how-i-work` npm package ships the skill plus a small installer CLI. Requires Node.js 18+.

```bash
# Into the current project
npx how-i-work@latest init

# For every project on this machine (user-global skills directory)
npx how-i-work@latest init --global

# Into a specific agent's skills directory (global)
npx how-i-work@latest init --agent claude --global      # ~/.claude/skills/how-i-work
npx how-i-work@latest init --agent antigravity --global # ~/.agents/skills/how-i-work (same as auto)

# Or into the current project's agent-specific directory
npx how-i-work@latest init --agent claude               # ./.claude/skills/how-i-work

# Target a project other than the current directory
npx how-i-work@latest init path/to/your-project
```

### Install the multi-agent entrypoints too

By default only the skill is installed. Add `--entrypoints` to also place an adoption-ready `AGENTS.md` (with core workflow gates and redirects, without `how-i-work`-maintainer commands like `npm test`) alongside `CLAUDE.md`, `GEMINI.md`, and `.clinerules` in the target repository:

```bash
npx how-i-work@latest init --entrypoints
```

**Safety rules the installer enforces:**

- Existing entrypoint files are **never** overwritten — your repository keeps its own `AGENTS.md`.
- An existing skill install is not overwritten unless you pass `--force` (or run `update`).
- `--entrypoints` is refused with `--global`, because entrypoints are project-level governance.
- Cross-repository links inside installed files are pinned to the installed version's GitHub tag, so nothing dead-ends in your project.

### Verify, refresh, inspect

```bash
npx how-i-work doctor    # checks skill presence, frontmatter, 7 references, and link integrity
npx how-i-work update    # re-syncs an installed skill with the published copy
npx how-i-work info      # version, package location, and every install it can detect
npx how-i-work --help    # full command reference
```

Install into a project and run `doctor` there; a non-zero exit code means something is wrong.

---

## 3. Install from the Release `.zip` (No npm)

Every GitHub release attaches `how-i-work-<version>.zip`, containing the skill folder with links already normalized.

1. Download and extract the zip.
2. Move the extracted `how-i-work/` folder into your project's `.agents/skills/` directory:

```text
your-project/
└── .agents/
    └── skills/
        └── how-i-work/
            ├── SKILL.md
            └── references/
```

For a global install, use `~/.agents/skills/how-i-work/` (macOS/Linux) or `%USERPROFILE%\.agents\skills\how-i-work\` (Windows).

---

## 4. Install by Copying From a Clone

```bash
git clone https://github.com/jhaabhijeet864/how-i-work.git
mkdir -p your-project/.agents/skills
cp -r how-i-work/.agents/skills/how-i-work your-project/.agents/skills/
```

> **Note:** a raw copy keeps the repository's relative cross-links (for example `../../../../examples/README.md`), which only resolve inside this repository. The `npx` installer and the release `.zip` rewrite those to version-pinned GitHub URLs instead.

---

## 5. Invoking It

Once installed, agents discover `how-i-work` through its `SKILL.md` YAML frontmatter. To invoke it explicitly, use the `/how-i-work` command or ask the agent directly (e.g., *"Use `/how-i-work` to plan and implement this change."*).

---

## 6. Using with Other Supported Coding Agents

**How I Work** is model-agnostic and works across other coding agents (such as OpenCode, Claude Code, and Cline):

- **Agents supporting Agent Skills (`SKILL.md`):** install with `npx how-i-work init` (default `.agents/skills/`) or `--agent claude` for Claude Code.
- **Agents using project instruction files:** run `npx how-i-work init --entrypoints`, or add `AGENTS.md` (always), plus `GEMINI.md` (for Antigravity) or `CLAUDE.md` (for Claude), pointing them to [methodology/README.md](../methodology/README.md) or the relevant `.agents/skills/how-i-work/references/*.md` files.

---

## 7. Standalone System Prompt (`SYSTEMPROMPT.md` — Planned)

A standalone `SYSTEMPROMPT.md` for direct copy-paste into web chat or custom system-prompt environments is planned for a future release.
