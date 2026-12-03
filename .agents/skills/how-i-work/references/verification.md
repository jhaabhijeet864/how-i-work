# Verification

## Purpose

Define the mandatory Two-Step Verification process and evidence standards required before any task can be declared complete or ready for PR.

## Status

`POPULATED (CONFIRMED & OBSERVED)` — Extracted from workflow interview Rounds 2–5 and anonymized `AGENTS.md` verification gates.

## Methodology

### Two-Step Verification (MANDATORY) `[CONFIRMED]`

Never stop at green CI/CD or passing unit test files—hundreds of green tests can still hide a broken feature or slop UI `[CONFIRMED]`.

1. **Step 1 — Automated Gates & DevTools:**
   - Run the repository's ordered validation commands (e.g., typecheck → lint → narrowest relevant test tier → build) `[OBSERVED]`.
   - For UI work, run `modern-web-guidance` alignment and autonomous Chrome DevTools (`chrome-devtools-mcp`) inspection `[CONFIRMED]`.
2. **Step 2 — Interactive End-to-End Re-Verification:**
   - Before claiming completion or preparing to push, **re-verify every actionable item** (buttons, sliders, forms, inline features) by actually triggering it and checking that it produces the expected real output and output type `[CONFIRMED]`.
   - The user should never have to return with screenshots of dead buttons or broken interactions `[CONFIRMED]`.

### Manual Check Handoff & Review Readiness `[CONFIRMED]`

- Prioritize user manual verification for runtime/UI changes by providing exact localhost/terminal run commands `[CONFIRMED]`.
- Report file counts and changed files clearly on handoff so the user can review scope before PR/push `[CONFIRMED]`.
- Never claim a feature is built or working without observed evidence from both Step 1 and Step 2 `[CONFIRMED]`.

## Procedure

1. Run repo-defined typecheck, lint, test, and build gates in order.
2. For UI changes, inspect live DOM, console, and network via `chrome-devtools-mcp`.
3. Exercise every interactive control and verify real output + output type end-to-end.
4. Check `git status` / changed file count and confirm the branch is not `main`.
5. Report exact checks run, observed results, any remaining manual check commands for the user, and any caveats.

## Deferred / Open Items

- Automated skill evaluation checks in [evaluations/README.md](../../../../evaluations/README.md).
