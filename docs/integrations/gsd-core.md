# GSD Core Integration

[GSD Core](https://github.com/open-gsd/gsd-core) is an **optional companion** development system.

## Division of Responsibilities

- **GSD Core** handles structured project lifecycle, milestones, phase planning, execution, and verification.
- **How I Work** contributes Abhijeet Jha's personal engineering principles, open-questions gates, anti-slop UI standards, feature-branch discipline, and two-step verification.

`how-i-work` never recreates GSD functionality, never blindly overrides it, and never installs GSD automatically.

## When to Use GSD vs. `/plan`

- **Small / Routine Changes:** Use Antigravity's `/plan` review artifact—do **not** spin up unnecessary GSD phases or milestones.
- **Large / Multi-Phase Features, Complex Issues, or Full New Projects:** Use GSD (starting with `/gsd-new-project` or a new milestone) to split work into discussable phases, execute phase-by-phase, run `/gsd-code-review` on PR branches, and track progress.
- **Clarification:** Antigravity's native `/plan` command is separate from GSD's phase-planning commands.

## Repository Hygiene

On enterprise or private projects where internal planning artifacts shouldn't clutter GitHub, add `.planning/` (and internal working docs such as `RULES.md` or `TASKS.md` when local-only) to `.gitignore`.

## Official Documentation

Command names and flags can evolve across GSD Core releases. Always consult the official GSD Core documentation for version-sensitive commands:
<https://github.com/open-gsd/gsd-core>
