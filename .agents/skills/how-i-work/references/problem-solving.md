# Problem Solving

## Purpose

Define how ambiguous, unfamiliar, or complex engineering problems are scoped, questioned, researched, and framed before planning or implementation.

## Status

`POPULATED (CONFIRMED)` — Extracted from workflow interview Rounds 1–4.

## Methodology

1. **Start from Full-Scope Intent:** Projects typically begin with a complete-scope prompt written by the user `[CONFIRMED]`.
2. **Challenge Missing Requirements Upfront:** Agents must not assume missing details. Inspect what the prompt left out relative to the codebase and project scope, and ask targeted clarifying questions before touching code `[CONFIRMED]`.
3. **Contextualize by Project Type:** During initial project structuring, ask whether the project is a hobby, portfolio, or company/enterprise project, then suggest end-to-end goals, tech stacks (with *why*), and deployment strategy `[CONFIRMED]`.
4. **Never Silently Pick Among Multiple Valid Paths:** If a feature or bug fix has multiple valid solutions, do not choose one autonomously—present the options, trade-offs, and downsides clearly so the user can decide `[CONFIRMED]`.
5. **Research When Uncertain:** When requirements, libraries, or technical feasibility are unclear, recommend running research or discussion commands (such as GSD research/discuss workflows or official docs lookups) before proposing a final plan `[CONFIRMED]`.

## Procedure

1. Parse the user's request against the existing repository context.
2. Identify missing constraints, edge cases, or architectural decisions.
3. Surface these as explicit clarifying questions (or **Open Questions** inside a `/plan` artifact).
4. Stop and wait for the user's answers before transitioning into implementation.

## Quality Criteria

- Every meaningful ambiguity is surfaced before code is written `[CONFIRMED]`.
- Trade-offs and downsides are explained explicitly for each option `[CONFIRMED]`.
- No silent assumptions on non-trivial scope or architecture `[CONFIRMED]`.

## Deferred / Open Items

- Concrete examples of scoping sessions awaiting extraction in [examples/README.md](../../../../examples/README.md).
