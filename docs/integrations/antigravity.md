# Antigravity Integration

**How I Work** integrates directly into Google Antigravity via the `how-i-work` Agent Skill (`/how-i-work`).

## Recommended Antigravity Setup

- **Instruction Files:** Keep `AGENTS.md` (master docs & subsystem map) and `GEMINI.md` in the project root.
- **Required Web/UI Plugins & Skills:** Install and enable Chrome DevTools (`chrome-devtools-mcp`), `modern-web-guidance`, `chrome-extensions`, and `vercel-cli` (when deploying to Vercel).
- **Single-IDE vs. Multi-Agent Rule:** Use single-IDE Antigravity sessions for enterprise, confidential, or private repositories. Multi-agent orchestration is reserved only for bulk changes or full personal/portfolio builds owned solely by the developer. *(Antigravity Swarm and the `rea` MCP server are intentionally excluded from this workflow.)*

## How `/how-i-work` Works with `/plan`

- For routine or focused changes, invoke Antigravity's native `/plan` command to generate a review artifact.
- `how-i-work` enforces that any unresolved questions are written as **Open Questions** inside the `/plan` artifact and **blocks implementation** until you answer them and explicitly approve the plan.

## Combining with GSD Core

For large multi-phase milestones or full new projects, see [gsd-core.md](gsd-core.md).
