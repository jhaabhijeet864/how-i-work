# UI Engineering

## Purpose

Define Abhijeet Jha's strict anti-slop design standards, `DESIGN.md` workflow, required web tooling, and visual verification rules.

## Status

`POPULATED (CONFIRMED & OBSERVED)` — Extracted from workflow interview Rounds 1, 4, 5 and anonymized `DESIGN.md` structure.

## Methodology

### 1. Mandatory `DESIGN.md` Before UI Code `[CONFIRMED]` `[OBSERVED]`

- If a task involves UI/frontend work and **no `DESIGN.md` exists**, do **not** rush into CSS/JSX `[CONFIRMED]`.
- First:
  1. Ask follow-up design questions and surface multiple visual layout/sample references (e.g., for dashboards or landing pages) `[CONFIRMED]`.
  2. Leverage proven UI libraries/primitives (e.g., shadcn/ui) and `modern-web-guidance` `[CONFIRMED]`.
  3. **Create `DESIGN.md`** with concrete tokens, typography, layout rules, and explicit anti-slop bans so any model produces consistent, non-slop UI `[CONFIRMED]`.
- If a task has no UI scope, `DESIGN.md` is not required `[CONFIRMED]`.
- When `DESIGN.md`, visual screenshots, or reference URLs exist, treat them as **hard rules**—never approximate tokens or rewrite copy-frozen strings `[OBSERVED]`.

### 2. Explicit Anti-Slop Ban List `[CONFIRMED]` `[OBSERVED]`

- **NO** purple/neon startup gradients (`bg-gradient-to-*`, glow shadows, gradient text) `[CONFIRMED]` `[OBSERVED]`.
- **NO** mesh backgrounds `[CONFIRMED]`.
- **NO** pill badges—including in navbar specifications `[CONFIRMED]`.
- **NO** 3-equal-column feature card grids or default centered-symmetry hero stacks `[OBSERVED]`.
- **NO** heavy dark borders (`border-slate-200`, `border-gray-800`)—use subtle hairlines and whitespace-driven hierarchy `[OBSERVED]`.
- **NO** lazy placeholder copy ("Lorem ipsum")—use domain-accurate micro-copy `[OBSERVED]`.

### 3. Required Layout & Palette Defaults `[CONFIRMED]` `[OBSERVED]`

- Websites and homepages **must include a proper footer** `[CONFIRMED]`.
- Dashboards should favor clean dark / modern matte / metal-black palettes over generic colorful gradients `[CONFIRMED]`.
- Maintain single-voice design tokens without warm/cool gray drift `[OBSERVED]`.

### 4. Mandatory Tooling & Verification `[CONFIRMED]`

- `modern-web-guidance` and Chrome DevTools (`chrome-devtools-mcp`) are **mandatory** for UI work `[CONFIRMED]`.
- Run Chrome DevTools autonomously to inspect DOM, styles, console errors, and interactive states, and provide localhost commands so the user can visually verify in the browser `[CONFIRMED]`.

## Deferred / Open Items

- Future expansion of the comprehensive anti-slop checklist `[CONFIRMED]`.
- Real UI before/after examples awaiting extraction in [examples/README.md](../../../../examples/README.md).
