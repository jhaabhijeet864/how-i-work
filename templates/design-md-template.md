# `DESIGN.md` Starter Template

Reusable skeleton reflecting Abhijeet Jha's `[CONFIRMED]` & `[OBSERVED]` anti-slop UI governance. Create this **before** writing CSS/JSX whenever a UI project lacks `DESIGN.md`.

```markdown
# DESIGN.md — <Project Name>

Treat this file, along with any provided screenshots or reference URLs, as hard rules. Do not approximate tokens or invent rogue styles.

## 1. Explicit Anti-Slop Ban List

- **NO Startup Gradients or Glows:** No purple/neon gradients, no `bg-gradient-to-*` CTAs, no gradient text, no colored glow shadows.
- **NO Mesh Backgrounds:** Avoid generic multi-color mesh backdrops.
- **NO Pill Badges:** Avoid pill-badge clutter, including inside navbar specifications.
- **NO 3-Equal-Column Feature Grids or Centered Symmetry:** Use asymmetric layouts, split views, or numbered typographic rows.
- **NO Heavy Dark Borders:** Use subtle hairlines and whitespace-driven hierarchy instead of dark boxed borders.
- **NO Placeholder Slop:** Never use "Lorem ipsum"; write domain-accurate micro-copy.
- **Footer Required:** Websites and homepages must include a proper footer.

## 2. Palette & Visual Direction

- **Surface Mode:** `<e.g., clean matte/metal-black dark dashboard or calibrated warm neutral>`
- **Background / Stage:** `<hex>`
- **Panels / Surfaces:** `<hex>`
- **Hairlines:** `<hex / alpha>`
- **Text (Primary / Muted):** `<hex / hex>`
- **Single Solid Accent:** `<hex>`

## 3. Typography & Components

- **Display Font:** `<font>` (left-anchored headlines)
- **Body / Mono Font:** `<font>`
- **UI Library / Primitives:** `<e.g., shadcn/ui>`
- **Border Radius:** `<e.g., rounded-lg>`

## 4. Scope Guard & Copy Freeze

- **Scope Guard:** `<elements/surfaces explicitly excluded from this UI>`
- **Copy Freeze:** `<exact UI strings that must remain byte-identical>`
```
