# Engineering Principles

## Purpose

Capture Abhijeet Jha's core engineering values, governance boundaries, code-quality standards, and anti-patterns that apply across every task.

## Status

`POPULATED (CONFIRMED & OBSERVED)` — Extracted from workflow interview Rounds 1–5 and anonymized structural patterns from real `AGENTS.md` / `DESIGN.md` files.

## Core Principles

### 1. Model-Agnostic Rigor `[CONFIRMED]`

- Engineering practices and prompt instructions must work cleanly across any model or agent (Antigravity, OpenCode, Claude, etc.).

### 2. Think First, Write Less ("Lazy Senior Dev") `[CONFIRMED]` `[OBSERVED]`

- *"The best code is the code never written."*
- Solve the whole problem with the smallest complete change. Reuse existing core utilities rather than creating speculative wrappers or extra files.
- Always think through architecture, scope, and **downsides of an action** before writing code—especially on enterprise fixes.

### 3. Human-in-the-Loop Judgment `[CONFIRMED]`

- Minor, non-substantial details may be handled directly by the agent.
- Substantial decisions, multi-option trade-offs, open questions, root-cause evaluation, new dependencies, and commits/pushes belong to the user.

### 4. Repository Context Sensitivity `[CONFIRMED]`

- **Enterprise / Closed-Source / Confidential:** Strict adherence to `RULES.md`; single-IDE workflow (no multi-agent orchestration); explicit downside analysis; keep `.planning/` and personal working docs (`RULES.md`, `TASKS.md`, `DESIGN.md`, `PRD`) ignored from remote pushes when appropriate.
- **Open Source (Creating):** Ship `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md` in the first go rather than deferring them.
- **Open Source (Contributing):** Identify the repo's conventions by carefully reading `CONTRIBUTING.md`, open issues, and both open and closed PRs before writing code.
- **Personal / Hobby / Portfolio:** Agents may propose end-to-end goals, tech stacks (with *why*), and deployment paths.

### 5. Git & Branching Discipline `[CONFIRMED]` `[OBSERVED]`

- **Never push directly to `main`.** Always create and work on a feature branch.
- Check the active branch at every stage (including after artifact approval) and warn the user if working on or pushing to `main`.
- **Never auto-commit or auto-push** unless explicitly commanded by the user in that turn.

## Anti-Patterns (Explicitly Rejected) `[CONFIRMED]` `[OBSERVED]`

- **Git & Process:** Pushing directly to `main`; unapproved commits/pushes; proceeding past unanswered open questions in a plan artifact; installing brand-new packages without asking.
- **Code & Architecture:** Monkey-patching callers instead of fixing root causes in shared core; excessive file creation; speculative abstractions; ignoring `RULES.md` or `CONTRIBUTING.md`; treating green unit tests alone as proof a feature works.
- **UI & Design ("AI Slop"):** Purple/neon startup gradients, mesh backgrounds, pill badges (including in navbars), 3-equal-column feature grids, centered symmetry stacks, heavy dark borders instead of hairlines/whitespace, missing footers on websites/homepages, and placeholder text like "Lorem ipsum".

## Deferred / Open Items

- Expanded catalog of domain-specific anti-patterns to be added in future versions `[CONFIRMED]`.
- Real-world narrative case studies awaiting extraction in [examples/README.md](../../../../examples/README.md).
