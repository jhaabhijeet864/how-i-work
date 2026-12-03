# `AGENTS.md` Starter Template

Reusable skeleton reflecting Abhijeet Jha's `[CONFIRMED]` & `[OBSERVED]` repository map and ruleset structure.

```markdown
# <Project Name> — AGENTS.md

> Read this file first. This is the authoritative map and ruleset for `<Project Name>`.

## 1. Non-Negotiable Rules of Engagement

1. **Git & Branching:** Always work on a feature branch. Never push directly to `main`, and never run `git commit` or `git push` without explicit user permission in that exact turn.
2. **Open-Questions Gate:** Never start implementation while open-ended questions remain unanswered in a `/plan` artifact or phase plan.
3. **Smallest Complete Change ("Lazy Senior Dev"):** Solve the root cause once in shared core with the least new code. Reuse existing utilities; never monkey-patch callers.
4. **Dependency Gate:** Ask the user before installing any brand-new or unfamiliar package.
5. **Surface Downsides:** Explain risks, trade-offs, and downsides before making substantial or architectural changes.
6. **Two-Step Verification:** Never claim completion from green unit tests alone—run ordered validation gates and verify interactive behavior end-to-end.

## 2. Validation Commands (Run in Order)

- Typecheck: `<command>`
- Lint: `<command>`
- Narrowest test tier: `<command>`
- Build: `<command>`

## 3. Hard Constraints & Scope Guards

- `<List anything that must NEVER be added, modified, or exposed in this repo>`

## 4. Architecture & Subsystem Map

| Directory / File | Subsystem & Purpose | Files to Inspect First |
| :--- | :--- | :--- |
| `<path>` | `<purpose>` | `<entry files>` |

### "Where Does X Live?" Quick Lookup

| If you want to modify... | Go to: |
| :--- | :--- |
| `<feature/concern>` | `<exact path>` |

## 5. Documentation Map

- `README.md` — Project overview
- `DESIGN.md` — Authoritative UI tokens & anti-slop rules (if UI exists)
- `docs/RULES.md` — Coding & testing conventions
- `docs/ARCHITECTURE.md` — System architecture
- `CONTRIBUTING.md` — Contribution guidelines (for OSS)
```
