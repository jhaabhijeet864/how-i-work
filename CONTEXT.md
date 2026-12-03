# CONTEXT.md

> High-signal living architectural and project context for **How I Work**.  
> For onboarding and navigation, see [README.md](README.md). For agent governance and file lookup, see [AGENTS.md](AGENTS.md).

## Architectural Rationale

**How I Work** is intentionally designed as two synchronized layers over one source of truth:

1. **Single Agent Skill + Progressive References (`.agents/skills/how-i-work/`):** Instead of splitting into separate debugging, UI, or refactoring skills, one primary skill (`how-i-work`, `/how-i-work`) acts as a concise router that loads only task-relevant reference modules (`references/*.md`). This minimizes token bloat and preserves cross-model portability.
2. **Human-Readable Handbook (`methodology/` + `docs/` + `examples/` + `evaluations/`):** Developers can read and adopt the same gates, anti-slop rules, and verification standards without installing any AI tool.
3. **Model-Redirected Entrypoints (`AGENTS.md` → `GEMINI.md` / `CLAUDE.md` / `.clinerules`):** Shared governance lives once in `AGENTS.md`, while model-specific reasoning and tooling cues live in dedicated, concise entrypoints.
4. **Terminal Distribution (`how-i-work` npm package):** The same skill ships as an npm package with a zero-dependency installer CLI, so adoption is `npx how-i-work init` instead of cloning and copying files by hand.

## Active Boundaries & Non-Goals

- **Skill + Handbook + Installer Only:** The shippable surface is the `how-i-work` Agent Skill, the Markdown handbook, and the `how-i-work` npm installer CLI (`init` / `update` / `doctor` / `info`) that copies the skill into a target. No web app, hooks, MCP server, or build/bundle toolchain.
- **Single-Skill Rule:** Exactly one custom skill (`how-i-work`) and one custom slash command (`/how-i-work`).
- **Zero Fabrication:** Only `[CONFIRMED]` and `[OBSERVED]` practices are promoted as personal methodology; `[INFERRED]` and `[PROPOSED]` ideas remain explicitly labeled.
- **Explicit Tool Exclusions:** Antigravity `Swarm` and the `rea` MCP server are intentionally excluded.
- **Local-Only Planning:** `.planning/` (GSD local state) is `.gitignore`d and never committed to Git.

## Settled Decisions

- **Open-Questions Hard Gate:** Agents must never begin implementation while open-ended questions remain unanswered in a `/plan` artifact or phase plan.
- **Feature-Branch & `main` Guard:** Work always happens on feature branches; never push directly to `main` or auto-commit/push without explicit turn-level permission.
- **`DESIGN.md` Before UI Code:** UI tasks lacking `DESIGN.md` require design discussion, visual references, and `DESIGN.md` creation before CSS/JSX, enforcing the anti-slop ban list.
- **Two-Step Verification:** Passing unit/CI tests alone is insufficient—every interactive control and output must be verified end-to-end before handoff.
- **Pre-1.0 SemVer & MIT License:** Licensed under MIT (`LICENSE`) and versioned under `v0.x.y` per [VERSIONING.md](VERSIONING.md).

## Current Maturity & Milestone Snapshot

- **Established:** Core skill router and 7 methodology references, human handbook (`methodology/`), sanitized structural examples (`examples/`), behavioral evaluations (`evaluations/`), starter templates (`templates/`), GitHub CI/release automation (`.github/`), MIT `LICENSE`, hygiene configs (`.editorconfig`, `.gitattributes`, `.base64scanignore`, `.coderabbit.yaml`, `.markdownlint.json`), multi-agent entrypoints (`AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `.clinerules`), living context/versioning/testing governance (`CONTEXT.md`, `VERSIONING.md`, `TESTING_STANDARDS.md`), and terminal distribution (`package.json`, `bin/`, `lib/`, `test/`, `.github/workflows/publish.yml`, release `.zip` asset).
- **In Progress (Current Milestone):** Publishing the first `v0.1.0` npm release and attaching its `.zip` asset.

## Update Cadence

Update `CONTEXT.md` **only** at milestone completions or major architectural shifts so it remains a stable, high-signal orientation anchor rather than a noisy per-PR log.
