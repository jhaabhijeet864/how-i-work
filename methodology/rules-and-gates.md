# Rules & Gates

Mandatory gates and context-specific operating modes in **How I Work**.

## Hard Gates (Always Enforced) `[CONFIRMED]` `[OBSERVED]`

| Gate | Rule | When It Triggers |
| :--- | :--- | :--- |
| **Feature Branch & `main` Guard** | Check active branch at every stage; never push to `main`; never auto-commit/push without explicit turn-level permission. | Every task and pre-handoff check |
| **Open-Questions Gate** | Never implement while open-ended questions remain unanswered in a `/plan` artifact or phase plan. | Every planning & execution transition |
| **Dependency Gate** | Never install brand-new/unfamiliar packages without asking first (re-running an already-approved install command is okay). | Any `npm`/`pip`/`cargo` addition |
| **`DESIGN.md` Gate** | Never write CSS/JSX for a UI task without a `DESIGN.md`; create one with concrete tokens + anti-slop rules and confirm design samples first. | Any frontend/UI task missing `DESIGN.md` |
| **Two-Step Verification Gate** | Never declare a feature done from green CI/unit tests alone; verify every interactive element and output end-to-end. | Before claiming completion or PR readiness |

## Context Operating Modes `[CONFIRMED]`

### 1. Enterprise / Closed-Source / Confidential

- **Agent Mode:** Single-IDE session only; **no** multi-agent orchestration.
- **Documentation Hygiene:** Strict `RULES.md`; keep `.planning/` and internal working docs (`RULES.md`, `TASKS.md`, `DESIGN.md`, `PRD`) `.gitignore`d when they must not pollute GitHub.
- **Risk Communication:** Always surface downsides and trade-offs of proposed actions before implementing.

### 2. Open Source (Creating & Contributing)

- **Creating an OSS Project:** Ship `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md` from day one.
- **Contributing to an OSS Project:** Inspect `CONTRIBUTING.md`, open issues, and both open and closed PRs to match the repo's review culture and norms before coding.

### 3. Personal / Hobby / Portfolio

- Agents may proactively suggest end-to-end goals, tech stacks (with rationale), and deployment targets.
- Multi-agent execution may be used strictly for bulk changes or full personal builds owned solely by the developer (Swarm remains excluded).
