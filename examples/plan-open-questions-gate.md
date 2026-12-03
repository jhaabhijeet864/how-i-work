# Example: Plan Artifact, Open-Questions Gate & Two-Step Verification

**Classification:** `[CONFIRMED]` (Derived from workflow extraction interview Rounds 1–5)

This walkthrough shows how Abhijeet Jha expects an agent to execute a typical bug fix or focused feature request.

## Scenario: Fixing a Reported UI Interaction Defect

1. **Branch & Issue Check:**
   - Agent verifies the current branch; if on `main`, it warns and prompts for a feature branch (e.g., `fix/slider-reset`).
   - If no GitHub issue exists yet, the agent researches the issue first so a tracking GitHub issue can be opened; if an issue already exists, it starts by reproducing it.

2. **Reproduce & Diagnose:**
   - Agent reads server/console logs and inspects live DOM, console errors, and network state using `chrome-devtools-mcp`.
   - Agent checks `AGENTS.md` and `DESIGN.md` to ensure no copy-frozen strings or scope guards will be violated.

3. **Create `/plan` Artifact with Open Questions:**
   - Suppose there are two ways to fix the state bug (e.g., resetting local component state vs. coalescing store history).
   - The agent **does not guess**. It writes a `/plan` artifact showing:
     - Root cause in shared core (no caller monkey-patching)
     - Option A vs. Option B with explicit **downsides and trade-offs**
     - **Open Questions** asking the user which trade-off they want
   - **Hard Stop:** The agent waits until the user answers the Open Questions, updates the artifact, and approves implementation.

4. **Implement & Two-Step Verify:**
   - Agent makes the smallest complete change on the feature branch (asking first if any new package were needed).
   - **Step 1:** Runs `typecheck` → `lint` → narrowest relevant tests → `chrome-devtools-mcp` inspection.
   - **Step 2:** Actually triggers the slider/button/reset flow end-to-end and verifies the real state and UI output—never claiming "fixed" from green unit tests alone.
   - Reports changed file count, verification results, and exact localhost command for manual verification, without auto-committing or pushing.
