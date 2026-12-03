# CLAUDE.md

> Read [AGENTS.md](AGENTS.md) first for shared repository governance, the Model/Runtime Redirect, and the Quick Lookup map.

## Claude-Specific Reasoning & Execution Cues

1. **Think First & Surface Downsides:** Before proposing edits—especially on architectural or substantial changes—explicitly analyze edge cases, trade-offs, and downsides of each option.
2. **Open-Questions Hard Gate:** Never infer or silently choose among multiple valid paths. Place unresolved ambiguities in an **Open Questions** section of the plan artifact and **stop** until the user answers and approves.
3. **Progressive Reference Loading:** Load [SKILL.md](.agents/skills/how-i-work/SKILL.md) (`/how-i-work`) and read **only** the task-relevant files in `.agents/skills/how-i-work/references/` rather than loading everything upfront.
4. **Minimalist Diffs ("Lazy Senior Dev"):** Solve the root cause once with the smallest complete change. Never fabricate personal practices or alter unrelated documentation.
5. **Git & Verification:** Always verify the active branch is not `main`, never commit/push without explicit turn-level permission, and complete Two-Step Verification before claiming completion.
