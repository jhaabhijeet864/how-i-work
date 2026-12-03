# GEMINI.md

> Read [AGENTS.md](AGENTS.md) first for shared repository governance, the Model/Runtime Redirect, and the Quick Lookup map.

## Antigravity / Gemini-Specific Cues

1. **Skill Activation:** Use [SKILL.md](.agents/skills/how-i-work/SKILL.md) (`/how-i-work`) as the single custom skill and load only task-relevant files from `.agents/skills/how-i-work/references/`.
2. **Planning & GSD Routing:**
   - Use `/plan` for focused or routine changes—always stop at **Open Questions** until answered and approved.
   - Use optional GSD (`/gsd-new-project`, `/gsd-plan-phase`, `/gsd-execute-phase`, `/gsd-progress`) only for large multi-phase milestones or full projects. Never recreate or auto-install GSD.
3. **Required Web/UI Tooling & Exclusions:**
   - `chrome-devtools-mcp` and `modern-web-guidance` are mandatory for UI/frontend tasks (and require `DESIGN.md` before writing UI code).
   - **Explicitly excluded:** Do **not** use Antigravity Swarm or the `rea` MCP server.
4. **Single-IDE Preference:** Work in a single-IDE session on enterprise, confidential, or private repositories (no multi-agent blasting).
5. **Two-Step Verification & Handoff:** Run automated checks + `chrome-devtools-mcp`, then exercise interactive controls/outputs end-to-end and provide exact local run commands for manual verification.
