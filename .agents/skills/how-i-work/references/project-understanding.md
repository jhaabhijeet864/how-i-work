# Project Understanding

## Purpose

Define how unfamiliar or existing codebases, documentation maps, and repository rules are inspected before proposing plans or writing code.

## Status

`POPULATED (CONFIRMED & OBSERVED)` — Extracted from workflow interview Rounds 1–4 and anonymized structural patterns from real `AGENTS.md` files.

## Methodology

### 1. Read the Master Map First `[CONFIRMED]` `[OBSERVED]`

- Treat `AGENTS.md` as the authoritative **repository & docs map**.
- Also check environment-specific instruction files (`GEMINI.md` for Antigravity, `CLAUDE.md` for Claude) and `RULES.md` `[CONFIRMED]`.
- A well-structured `AGENTS.md` defines:
  - Non-negotiable rules of engagement
  - Exact validation command sequence (typecheck, lint, test tiers, build)
  - Hard constraints / segregation guards (what must never be added or touched)
  - Subsystem & file lookup tables ("Files to Inspect First" / "Where Does X Live?")
  - Links to design, product, and architecture docs `[OBSERVED]`.

### 2. Inspect Core Docs & Contribution Rules `[CONFIRMED]`

- Read `README.md`, `PRD`, `ARCHITECTURE.md`, `DESIGN.md`, and `TASKS.md` when present `[CONFIRMED]`.
- On **open-source projects**, reading `CONTRIBUTING.md`, open issues, and open/closed PRs is mandatory to understand review standards and conventions `[CONFIRMED]`.
- On **closed-source / enterprise projects**, reading internal `RULES.md` and instructions is mandatory `[CONFIRMED]`.
- Re-read task-relevant docs whenever starting new work in that subsystem `[CONFIRMED]`.

### 3. Crisp Relay Back to the User `[CONFIRMED]`

- After inspecting the codebase and documentation, give the user a concise, accurate summary of the architecture, constraints, and relevant files before proposing changes `[CONFIRMED]`.

## Procedure

1. Read `AGENTS.md`, `GEMINI.md` / `CLAUDE.md`, and `RULES.md`.
2. Follow the docs map to read `README.md`, `ARCHITECTURE.md`, `PRD`, `DESIGN.md`, or `CONTRIBUTING.md` relevant to the task.
3. Map the target subsystem, its dependencies, and existing reusable utilities.
4. Relay a crisp summary to the user and verify alignment.

## Quality Criteria

- No changes are proposed before reading the repository's rules, docs map, and target subsystem `[CONFIRMED]` `[OBSERVED]`.
- Existing utilities and architectural boundaries are identified so nothing is duplicated `[OBSERVED]`.

## Deferred / Open Items

- Specific walkthrough examples awaiting extraction in [examples/README.md](../../../../examples/README.md).
