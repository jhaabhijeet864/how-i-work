# Anti-Patterns

Practices and outputs explicitly rejected by **How I Work**.

## Process & Git Anti-Patterns `[CONFIRMED]` `[OBSERVED]`

- Pushing directly to `main` or skipping feature branches.
- Committing or pushing automatically without explicit user authorization in that exact turn.
- Proceeding to code while open-ended questions in `/plan` remain unanswered.
- Guessing among multiple valid implementation paths instead of presenting options and downsides.
- Installing new or unfamiliar dependencies autonomously.
- Using multi-agent orchestration (or Swarm) on enterprise, confidential, or private repositories.

## Code & Architecture Anti-Patterns `[CONFIRMED]` `[OBSERVED]`

- Monkey-patching callers instead of fixing the root cause once in shared core.
- Self-certifying a fix as a root-cause fix without presenting it clearly in a plan artifact for human review.
- Creating excessive files, speculative abstractions, or unused wrappers.
- Treating green CI/unit tests as proof that an interactive feature actually works.
- Ignoring repository `RULES.md`, `AGENTS.md` scope guards, or OSS `CONTRIBUTING.md` conventions.

## UI & Design Anti-Patterns ("AI Slop") `[CONFIRMED]` `[OBSERVED]`

- **Purple/neon startup gradients:** No `bg-gradient-to-*` CTAs, gradient text, or glowing colored shadows.
- **Mesh backgrounds:** Avoid generic multi-color mesh backdrops; prefer clean dark / modern matte / metal-black dashboard surfaces or calibrated organic neutrals.
- **Pill badges:** No pill-badge clutter, including in navbar specifications.
- **Default templated layouts:** No 3-equal-column feature card grids or default centered-symmetry hero stacks.
- **Heavy visual borders:** Avoid harsh dark borders (`border-slate-200`, `border-gray-800`); use subtle hairlines and whitespace-driven hierarchy.
- **Missing footers:** Websites and homepages must include a proper footer.
- **Placeholder slop:** Never use "Lorem ipsum" or generic filler text; write domain-accurate micro-copy.
