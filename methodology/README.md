# Methodology Architecture

This directory explains how Abhijeet Jha's engineering methodology is organized across **How I Work**.

## Single-Skill, Progressive-Disclosure Design

Instead of splitting into many small skills, **How I Work** uses **one primary skill** ([how-i-work](../.agents/skills/how-i-work/SKILL.md), invoked via `/how-i-work`) backed by seven focused reference files loaded only when relevant:

1. [Engineering Principles](../.agents/skills/how-i-work/references/engineering-principles.md) — Model-agnostic rigor, "lazy senior dev" minimalism, repo context sensitivity, Git/branch rules, and explicit anti-patterns.
2. [Problem Solving](../.agents/skills/how-i-work/references/problem-solving.md) — Full-scope prompting, challenging missing requirements upfront, presenting options/downsides, and triggering research when uncertain.
3. [Project Understanding](../.agents/skills/how-i-work/references/project-understanding.md) — Reading `AGENTS.md` as the master docs map, `GEMINI.md`/`CLAUDE.md`/`RULES.md`/`DESIGN.md`/`CONTRIBUTING.md`, and relaying a crisp summary.
4. [Feature Development](../.agents/skills/how-i-work/references/feature-development.md) — `/plan` vs. GSD sizing, the Open-Questions Hard Gate, dependency approval, feature branches, and code review (`gsd-code-review`, `ponytail`, CodeRabbit).
5. [Debugging](../.agents/skills/how-i-work/references/debugging.md) — GitHub-issue-first tracking, reproduction, logs + Chrome DevTools diagnostics, root-cause plan artifacts, and linked PRs.
6. [UI Engineering](../.agents/skills/how-i-work/references/ui-engineering.md) — Mandatory `DESIGN.md` creation before UI code, anti-slop ban list, `modern-web-guidance`, and Chrome DevTools checks.
7. [Verification](../.agents/skills/how-i-work/references/verification.md) — Mandatory Two-Step Verification (automated/DevTools gates + interactive end-to-end proof) and manual check handoff.

## Evidence Traceability

- Practices marked `[CONFIRMED]` come directly from Abhijeet Jha's workflow extraction interview.
- Practices marked `[OBSERVED]` come from anonymized structural patterns in his real `AGENTS.md` and `DESIGN.md` files.
- Deferred items (detailed case studies, automated skill evals) remain clearly separated in [examples/](../examples/README.md) and [evaluations/](../evaluations/README.md).
