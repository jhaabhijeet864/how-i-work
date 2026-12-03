# Example: `DESIGN.md` Anti-Slop Pattern

**Classification:** `[OBSERVED]` (Sanitized structural pattern from real UI projects; confidential product details removed)

When a project has UI scope, `DESIGN.md` serves as a hard specification that prevents model-agnostic AI agents from falling back to generic "AI Slop" templates.

## Typical Section Skeleton

### 1. Explicit Ban List ("AI Slop" Tropes)

- **No Startup Gradients or Glows:** No purple/indigo/neon gradients, no `bg-gradient-to-*` CTAs, no gradient text, no colored glow shadows.
- **No Mesh Backgrounds:** Avoid multi-color mesh backdrops.
- **No Pill Badges:** Avoid decorative pill badges, including inside navbars.
- **No 3-Equal-Column Feature Rows or Centered Symmetry:** Use asymmetric layouts, numbered typographic rows, or split views.
- **No Heavy Dark Borders or Lazy Copy:** Prefer subtle hairlines (`white/[0.06–0.08]`) and whitespace; never use "Lorem ipsum".

### 2. Replacement Mandates

- Calibrated monochromatic or organic neutral palettes (e.g., clean dark / modern matte / metal-black for dashboards, warm paper/charcoal for editorial surfaces).
- Clear typographic pairing (one display font + monospace labels/HUD) with left-anchored headlines.
- Proper footer required on websites/homepages.

### 3. Annex: Concrete Tokens (Hard Rules)

- Exact hex values for surfaces, hairlines, primary/secondary text, and single solid accent.
- Exact border radius (`rounded-lg` across components) and button hierarchy (solid primary, hairline secondary).

### 4. Scope Guard & Copy Freeze

- Explicit list of UI surfaces or elements that must **not** be added (e.g., keeping a viewport minimal).
- Exact test-asserted UI strings marked **byte-identical** so styling edits never break copy assertions.
