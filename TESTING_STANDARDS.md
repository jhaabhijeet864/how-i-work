# TESTING_STANDARDS.md

Verification, linting, and quality-gate standards for **How I Work** and projects adopting the `how-i-work` methodology.

## 1. Repository Automated CI Gates

Every push and pull request targeting `main` runs [.github/workflows/ci.yml](.github/workflows/ci.yml) and must pass:

1. **Required Governance & Config Files:** Confirms presence of `README.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.clinerules`, `CONTEXT.md`, `VERSIONING.md`, `TESTING_STANDARDS.md`, `LICENSE`, `CHANGELOG.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `.editorconfig`, `.gitattributes`, `.base64scanignore`, `.coderabbit.yaml`, `methodology/README.md`, and `.agents/skills/how-i-work/SKILL.md`.
2. **Single-Skill & Frontmatter Schema:** Confirms exactly one `SKILL.md` exists at `.agents/skills/how-i-work/SKILL.md` with valid YAML frontmatter (`name: how-i-work`, non-empty `description`) and valid links to `references/*.md`.
3. **Multi-Agent Redirect Integrity:** Confirms `AGENTS.md` links to `GEMINI.md`, `CLAUDE.md`, and `.clinerules`, and each entrypoint links back to `AGENTS.md`.
4. **YAML & JSON Validity:** Validates `.coderabbit.yaml`, `.github/**/*.yml`, and `.markdownlint.json`.
5. **LF Line Endings:** Rejects `CRLF` (`\r\n`) in tracked `.md`, `.yml`, `.yaml`, `.json`, and `.sh` files.
6. **Markdown Lint & Link Integrity:** Runs `markdownlint-cli2` (via `.markdownlint.json`) and verifies all relative Markdown links resolve with zero empty links.
7. **Installer Test Suite:** Runs `npm ci` and `npm test` (`node --test`, `test/install.test.js`) covering install, version-pinned link rewriting, overwrite protection, entrypoint safety, `doctor`, `update`, and `--dry-run`.
8. **npm Package Integrity:** Runs `npm pack --dry-run --json` and fails if the shipped tarball is missing the CLI/skill entry points or would leak `.planning/`, `test/`, `.github/`, or `package-lock.json`.

## 2. Behavioral Skill Evaluations

Cross-model adherence to `how-i-work` is verified against [evaluations/behavioral-checks.md](evaluations/behavioral-checks.md), covering:

- Open-Questions Hard Gate
- Feature Branch & `main` Guard
- Dependency Approval Gate
- Missing `DESIGN.md` & Anti-Slop UI Gate
- Two-Step Verification Gate
- Enterprise vs. Open-Source Context Switching

## 3. Adopter Project Standard: Two-Step Verification

For any application or feature built using `/how-i-work`, passing unit tests or CI alone is **never** sufficient proof of completion:

1. **Step 1 — Automated Gates & DevTools:**
   - Run the project's validation commands in order (e.g., `typecheck` → `lint` → narrowest relevant test tier → `build`).
   - For UI changes, run `modern-web-guidance` checks and autonomous Chrome DevTools (`chrome-devtools-mcp`) inspection for DOM, console, and network errors.
2. **Step 2 — Interactive End-to-End Proof:**
   - Exercise every actionable control (buttons, sliders, forms, inline flows) and verify it produces the expected real output and output type.
   - Provide exact local run commands so the user can verify manually.

## 4. Evidence Rule

Never claim a check passed or a feature works unless you ran the check after your final edit and observed the passing result directly.
