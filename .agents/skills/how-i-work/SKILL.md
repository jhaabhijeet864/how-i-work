---
name: how-i-work
description: Apply Abhijeet Jha's personal, model-agnostic software engineering methodologies, workflow gates, anti-slop UI standards, and two-step verification. Invoke with /how-i-work or when planning, investigating repos, building features, debugging, designing UI, or verifying changes.
---

# How I Work (`/how-i-work`)

Central router for Abhijeet Jha's personal agentic engineering methodology. Works across any model or coding agent (Antigravity, OpenCode, Claude, etc.).

## Non-Negotiable Standing Rules

1. **Feature Branch & `main` Guard:** Check the current Git branch at every stage. Never push directly to `main`, never auto-commit/push without explicit permission in that exact turn, and always remind the user to work on a feature branch.
2. **Open-Questions Hard Gate:** Never start implementation while open-ended questions remain unanswered in a `/plan` artifact or phase plan. Wait for the user to answer them, update the artifact, and approve execution.
3. **Never Invent Practices:** Only apply documented `[CONFIRMED]` / `[OBSERVED]` practices. Do not fabricate personal habits for items marked as deferred.
4. **Respect Existing Repo Governance:** Read and obey `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `RULES.md`, `DESIGN.md`, and `CONTRIBUTING.md` (for OSS) before making decisions. Never override or duplicate repo rules.
5. **No Unapproved Dependencies:** Never install brand-new or unfamiliar packages autonomously—ask the user first. (Re-running an already-approved install command in the same setup is permitted.)

## Step 1: Inspect & Classify the Task

1. **Inspect Context First:** Read `AGENTS.md` (the repository map) plus any `GEMINI.md`, `CLAUDE.md`, `RULES.md`, `DESIGN.md`, `README.md`, `PRD`, `ARCHITECTURE.md`, and `CONTRIBUTING.md`.
2. **Identify Repo Context:**
   - *Personal / Portfolio / Hobby:* Full end-to-end proposals allowed; multi-agent bulk work permitted only when owned solely by the user (never use Swarm).
   - *Enterprise / Confidential / Closed-Source:* Single-IDE workflow only, strict `RULES.md`, keep `.planning/` and working docs out of GitHub if configured, explicitly surface downsides of every action.
   - *Open Source:* When creating OSS, include `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md` upfront. When contributing to OSS, inspect `CONTRIBUTING.md`, open issues, and open/closed PRs before coding.
3. **Classify Scope & Load References Progressively** (load *only* what the task needs):
   - Always apply core principles → [engineering-principles.md](references/engineering-principles.md)
   - Unclear scope or architecture → [problem-solving.md](references/problem-solving.md)
   - Unfamiliar codebase or docs lookup → [project-understanding.md](references/project-understanding.md)
   - Building or extending functionality → [feature-development.md](references/feature-development.md)
   - Investigating or fixing defects → [debugging.md](references/debugging.md)
   - Any frontend, styling, or visual work → [ui-engineering.md](references/ui-engineering.md)
   - Before claiming any task is done → [verification.md](references/verification.md)

## Step 2: Route Planning & GSD Detection

- **Quick / Routine Changes:** Use `/plan` (or equivalent) to produce a review artifact. Put any ambiguities into **Open Questions** and stop until answered and approved.
- **Large / Multi-Phase Projects or Complex Issues:** Check if GSD Core is installed (e.g., `.planning/` or `/gsd-*` commands). If available, let GSD manage lifecycle (`/gsd-new-project`, milestones, phases, `/gsd-plan-phase`, `/gsd-execute-phase`, `/gsd-progress`, `/gsd-code-review`) while `how-i-work` governs engineering rigor. Never recreate or blindly replace GSD, and never auto-install it.

## Step 3: When Implementation Must NOT Begin

Stop and ask the user if:

- Open-ended questions in the plan artifact are still unanswered.
- Multiple valid implementation paths exist with meaningful trade-offs.
- A UI task is requested and no `DESIGN.md` exists yet (create `DESIGN.md` with tokens + anti-slop rules and confirm design samples first).
- A brand-new dependency must be installed.
- The active branch is `main` on a repository requiring feature branches.

## Step 4: Two-Step Verification Before Handoff

Never mark work complete from green unit/CI tests alone. Run **Step 1** (repo typecheck/lint/tests/build + Chrome DevTools for UI) and **Step 2** (exercise every interactive button, slider, form, and output end-to-end), then give the user exact commands to verify locally.
