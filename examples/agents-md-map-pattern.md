# Example: `AGENTS.md` Master Map Pattern

**Classification:** `[OBSERVED]` (Sanitized structural pattern from real projects; confidential details removed)

In Abhijeet Jha's repositories, `AGENTS.md` is not a vague paragraph—it is a structured **master map and rulebook** so any model or agent immediately knows where subsystems live and what rules cannot be broken.

## Typical Section Skeleton

### 1. Non-Negotiable Rules of Engagement

- Explicit `git commit` / `git push` prohibition without turn-level user permission.
- Smallest complete change ("Lazy Senior Dev": reuse core utilities, fix root causes once, no monkey-patching callers).
- Workspace root confinement and environment-specific rules (e.g., strict context caps for local models vs. cloud models).
- Mandatory post-edit verification gate.

### 2. Ordered Validation Commands

Exact shell commands listed in execution order, running the narrowest tier first:

1. Typecheck (`tsc --noEmit` or monorepo check script)
2. Lint (`eslint` / formatter check)
3. Narrowest unit/component test tier covering the change
4. Build / bundle check (when applicable)

### 3. Hard Constraints & Scope Guards

- Explicit boundaries the agent must never cross (e.g., *"This public repo must stay zero-auth with no billing/DB code"* or *"This canvas stays single-object only—no scene tree or extra toolbars"*).

### 4. Architecture & Subsystem Map

- Directory tree + table of `Directory / File` → `Subsystem & Purpose` → `Files to Inspect First`.
- A **"Where Does X Live?" Quick Lookup Matrix** mapping common tasks directly to exact file paths.

### 5. Documentation Map

Links to `PRODUCT.md` / `PRD`, `GEMINI.md` / `CLAUDE.md`, `DESIGN.md`, `docs/ARCHITECTURE.md`, `docs/RULES.md`, and `TASKS.md`.
