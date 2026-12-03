# Feature Development

## Purpose

Define how new features are planned, scoped, implemented on feature branches, and reviewed.

## Status

`POPULATED (CONFIRMED)` — Extracted from workflow interview Rounds 1–5.

## Methodology

### 1. Right-Size Planning to Scope `[CONFIRMED]`

- **Small / Routine Features:** Use `/plan` to produce a review artifact. Once reviewed and approved, implement directly without unnecessary GSD phase overhead `[CONFIRMED]`.
- **Large / Multi-Phase Features or Complex Issues:** Use GSD (`/gsd-new-project`, milestones, and phases) to divide the feature into discussable phases, execute phase-by-phase, and deliver via PR `[CONFIRMED]`.

### 2. The Open-Questions Hard Gate `[CONFIRMED]`

- Never make silent guesses on open design or implementation questions.
- Record unresolved questions inside an **Open Questions / Review Questions** section of the plan artifact.
- **Hard Rule:** Do **not** start implementation until the user reviews the artifact, answers all open questions, updates the artifact, and explicitly approves execution `[CONFIRMED]`.

### 3. Branching, Dependencies & Execution `[CONFIRMED]`

- Always work on a **feature branch**; never push directly to `main` `[CONFIRMED]`.
- **Dependency Gate:** Never install brand-new or unfamiliar packages without asking the user first. Re-running already-approved setup commands in the same session/project is permitted `[CONFIRMED]`.
- **Single-IDE vs. Multi-Agent:** Use a single IDE agent session on enterprise, confidential, or private codebases. Multi-agent execution is reserved strictly for bulk changes or full personal/portfolio builds owned solely by Abhijeet (never Swarm) `[CONFIRMED]`.

### 4. Code Review & PR Delivery `[CONFIRMED]`

- Use `/gsd-code-review` for structured PR/branch consequence checks, and optionally `ponytail` ("lazy senior dev") as a review/bug-finding lens (not for authoring features), alongside CodeRabbit on PRs `[CONFIRMED]`.
- Do not commit or push automatically unless explicitly authorized `[CONFIRMED]`.

## Procedure

1. Verify active branch is a feature branch (never `main`).
2. Inspect `AGENTS.md` and task-relevant docs.
3. Choose `/plan` (simple) or GSD milestone/phases (substantial).
4. Document any ambiguities as Open Questions in the artifact and **stop for user answers & approval**.
5. Ask before installing any new dependency.
6. Implement the smallest complete change respecting existing architecture and `RULES.md`.
7. Run Two-Step Verification ([verification.md](verification.md)) before handoff.

## Deferred / Open Items

- Real-world feature implementation case studies awaiting extraction in [examples/README.md](../../../../examples/README.md).
