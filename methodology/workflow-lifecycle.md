# Workflow Lifecycle

How a task moves from initial prompt to verified pull request under **How I Work**.

## 1. Repository & Context Orientation `[CONFIRMED]` `[OBSERVED]`

1. Read `AGENTS.md` first as the master map of repository rules, subsystem paths, validation commands, and docs.
2. Read environment instruction files (`GEMINI.md` for Antigravity, `CLAUDE.md` for Claude) and `RULES.md` if present.
3. Read task-relevant docs (`README.md`, `PRD`, `ARCHITECTURE.md`, `DESIGN.md`, `TASKS.md`, or `CONTRIBUTING.md` for OSS) and re-read them whenever returning to that subsystem.
4. Relay a crisp summary back to the developer before proposing changes.

## 2. Problem Framing & Project Sizing `[CONFIRMED]`

- **New Projects:** Start with a complete-scope prompt. The agent must ask clarifying questions about architecture, project type (hobby, portfolio, or company/enterprise), end-to-end goals, tech stack + *why*, and deployment.
- **Routine / Focused Changes:** Use `/plan` to produce a review artifact.
- **Large / Multi-Phase Features or Complex Issues:** Use optional [GSD Core](../docs/integrations/gsd-core.md) (`/gsd-new-project`, milestones, phases) so each phase can be discussed and executed cleanly.

## 3. The Open-Questions Hard Gate `[CONFIRMED]`

- Any unresolved ambiguity or multi-option trade-off goes into an **Open Questions** section in the plan artifact.
- Implementation **must not begin** until the developer answers those questions, updates the artifact, and explicitly approves proceeding.

## 4. Implementation & Review `[CONFIRMED]` `[OBSERVED]`

- Work on a **feature branch**—never push directly to `main`.
- Ask before installing any brand-new or unfamiliar dependency.
- Solve the root cause with the smallest complete change ("Lazy Senior Dev": *the best code is the code never written*).
- For bugs: track with a GitHub issue first, reproduce using logs + Chrome DevTools (for UI), plan the root-cause fix for human evaluation, and link the PR to the issue.

## 5. Two-Step Verification & Handoff `[CONFIRMED]`

1. **Step 1 (Automated & DevTools):** Run ordered repo validation commands (typecheck → lint → narrowest test tier → build) plus `chrome-devtools-mcp` and `modern-web-guidance` for UI.
2. **Step 2 (Interactive End-to-End Proof):** Trigger every actionable UI control (buttons, sliders, forms) and verify real outputs and output types—never rely on green unit/CI tests alone.
3. Hand back changed-file summaries and exact local run commands for manual verification.
