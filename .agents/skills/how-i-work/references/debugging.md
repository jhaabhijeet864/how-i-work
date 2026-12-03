# Debugging

## Purpose

Define the systematic workflow for tracking, reproducing, diagnosing, and fixing software defects without band-aids or regressions.

## Status

`POPULATED (CONFIRMED & OBSERVED)` — Extracted from workflow interview Rounds 2–4 and anonymized `AGENTS.md` rules.

## Methodology

### 1. Issue-First Tracking `[CONFIRMED]`

- Always track bugs via GitHub issues.
- If a bug is discovered during work without an existing issue: research it properly and create a GitHub issue first `[CONFIRMED]`.
- If assigned an existing GitHub issue: start by **reproducing** the bug `[CONFIRMED]`.

### 2. Mandatory Diagnostics `[CONFIRMED]`

- Reading relevant logs is mandatory `[CONFIRMED]`.
- For UI or frontend bugs, inspecting live DOM, console, and network state via Chrome DevTools (`chrome-devtools-mcp`) is mandatory `[CONFIRMED]`.

### 3. Plan, Discuss & Root-Cause Evaluation `[CONFIRMED]` `[OBSERVED]`

- After reproducing, create a `/plan` artifact detailing the observed root cause, potential fix options (if multiple exist), and downsides `[CONFIRMED]`.
- Discuss the most effective approach with the user before editing code `[CONFIRMED]`.
- **Fix Root Cause, Never Monkey-Patch:** Address the root cause once in shared core rather than patching callers `[OBSERVED]`.
- **Human Evaluates Root-Cause Validity:** Never trust the agent alone to declare a fix "root-cause vs. band-aid"—the user evaluates this by reading the plan artifact `[CONFIRMED]`.

### 4. Feature Branch, Linked PR & Merge Conflicts `[CONFIRMED]`

- Implement the fix on a **feature branch** and link the resulting PR to the GitHub issue `[CONFIRMED]`.
- For merge conflicts: pull the specific branch/PR, inspect conflicts, create a plan artifact to resolve them cleanly, then apply and force-push `[CONFIRMED]`.

## Procedure

1. Confirm or create the tracking GitHub issue.
2. Reproduce the defect and capture evidence (logs + Chrome DevTools for UI).
3. Draft a `/plan` artifact with root cause, options, and downsides; wait for user answers/approval.
4. Apply the minimal root-cause fix on a feature branch.
5. Run Two-Step Verification ([verification.md](verification.md)) to prove the bug is resolved and nothing regressed.
6. Link the PR to the GitHub issue (commit/push only when authorized).

## Deferred / Open Items

- Concrete bug-fix post-mortems awaiting extraction in [examples/README.md](../../../../examples/README.md).
