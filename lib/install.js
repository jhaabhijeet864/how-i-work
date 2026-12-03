import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, normalize, relative } from "node:path";
import { collectLinks, rewriteLinks } from "./links.js";
import {
  ENTRYPOINT_FILES,
  REPO_URL,
  SKILL_REFERENCE_FILES,
  packageRoot,
  readPackage,
  refFor,
  resolveTarget,
  sourceSkillDir,
} from "./paths.js";

const EXTERNAL_RE = /^(?:https?:|mailto:|#)/i;

const ADOPTION_AGENTS_MD = `# AGENTS.md

> Read this file first. This is the shared governance and workflow hub for AI coding agents working in this repository via \`/how-i-work\`.

## Core Workflow Gates

1. **Feature Branch & \`main\` Guard:** Check the active Git branch before acting. Always work on a feature branch, never push directly to \`main\`, and never run \`git commit\` or \`git push\` without explicit user permission in that exact turn.
2. **Open-Questions Hard Gate:** Never start implementation while open-ended questions remain unanswered in a \`/plan\` artifact or phase plan. Wait for the user to answer, update the artifact, and approve.
3. **Smallest Complete Change ("Lazy Senior Dev"):** Solve the root cause once in shared code with the least new code. Reuse existing utilities and never monkey-patch callers.
4. **Dependency Approval Gate:** Ask the user before installing any brand-new or unfamiliar package.
5. **Surface Downsides:** Explain risks, trade-offs, and downsides before making substantial or architectural changes.
6. **\`DESIGN.md\` Before UI Code:** Require a \`DESIGN.md\` (with concrete tokens and anti-slop rules) before writing UI code when one does not yet exist.
7. **Two-Step Verification:** Never claim completion from unit/CI tests alone—run project validation checks and verify interactive controls and real outputs end-to-end.

## Model / Runtime Redirect

Read this file first for shared rules, then read your model/runtime-specific file for tailored reasoning and tooling cues:

| Model / Runtime | Dedicated Entrypoint | Focus |
| :--- | :--- | :--- |
| **Claude / Claude Code** | [CLAUDE.md](CLAUDE.md) | Thinking-first & downside analysis, Open-Questions stop gate, progressive reference loading |
| **Antigravity / Gemini** | [GEMINI.md](GEMINI.md) | \`/plan\` vs. GSD routing, \`chrome-devtools-mcp\` & \`modern-web-guidance\`, Two-Step Verification |
| **Cline / IDE Agents** | [.clinerules](.clinerules) | Slim gate wrapper redirecting to \`AGENTS.md\` |

## Installed Skill & Methodology References

- **Primary Skill (\`/how-i-work\`):** [.agents/skills/how-i-work/SKILL.md](.agents/skills/how-i-work/SKILL.md)
- **Full Handbook:** [methodology/README.md](methodology/README.md)
`;

/** Recursively list files under `dir` as POSIX-relative paths. */
function listFiles(dir, prefix = "") {
  const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  const files = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    files.push(rel);
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    files.push(...listFiles(join(dir, entry.name), rel));
  }

  return files;
}

/**
 * Every file an install may write: the whole skill, plus the model/runtime
 * entrypoints when `--entrypoints` is requested.
 */
function buildManifest({ target, entrypoints }) {
  const manifest = listFiles(sourceSkillDir).map((rel) => ({
    source: join(sourceSkillDir, rel),
    dest: join(target.skillDir, rel),
    repoRel: `.agents/skills/how-i-work/${rel}`,
    kind: "skill",
  }));

  if (entrypoints) {
    for (const name of ENTRYPOINT_FILES) {
      const source = join(packageRoot, name);
      if (name === "AGENTS.md") {
        manifest.push({
          source,
          content: ADOPTION_AGENTS_MD,
          dest: join(target.entrypointDir, name),
          repoRel: name,
          kind: "entrypoint",
        });
      } else if (existsSync(source)) {
        manifest.push({ source, dest: join(target.entrypointDir, name), repoRel: name, kind: "entrypoint" });
      }
    }
  }

  return manifest;
}

/**
 * Install the bundled skill (and optionally the entrypoints) into a target.
 *
 * Safety rules:
 * - The skill is only overwritten with `force` (use `update` to re-sync).
 * - Entrypoints are never overwritten: `AGENTS.md` and friends are the
 *   adopting repository's own governance.
 *
 * @param {{target: object, entrypoints?: boolean, force?: boolean, dryRun?: boolean}} options
 */
export function install({ target, entrypoints = false, force = false, dryRun = false } = {}) {
  if (entrypoints && target.global) {
    throw new Error("Entrypoints are project-level governance files; run `init --entrypoints` inside a project, not with `--global`.");
  }

  const pkg = readPackage();
  const ref = refFor(pkg.version);
  const skillExists = existsSync(target.skillDir);
  const manifest = buildManifest({ target, entrypoints });

  const destinations = new Set(manifest.map((file) => normalize(file.dest)));
  const willExist = (path) => destinations.has(normalize(path)) || existsSync(path);

  const written = [];
  const skipped = [];
  let rewrites = 0;

  for (const file of manifest) {
    const display = relative(target.root, file.dest).split("\\").join("/") || file.repoRel;

    if (file.kind === "entrypoint" && existsSync(file.dest)) {
      skipped.push({ path: display, reason: "exists (entrypoints are never overwritten)" });
      continue;
    }

    if (file.kind === "skill" && skillExists && !force) {
      skipped.push({ path: display, reason: "already installed (use `update` or `--force`)" });
      continue;
    }

    if (!dryRun) {
      mkdirSync(dirname(file.dest), { recursive: true });

      if (file.dest.endsWith(".md")) {
        const source = file.content ?? readFileSync(file.source, "utf8");
        const result = rewriteLinks({
          content: source,
          sourceFile: file.source,
          packageRoot,
          targetFile: file.dest,
          repoUrl: REPO_URL,
          ref,
          willExist,
        });
        writeFileSync(file.dest, result.content, "utf8");
        rewrites += result.rewrites;
      } else {
        copyFileSync(file.source, file.dest);
      }
    }

    written.push(display);
  }

  const status = dryRun ? "dry-run" : written.length > 0 ? "installed" : "unchanged";

  return { status, skillDir: target.skillDir, written, skipped, rewrites, ref, version: pkg.version };
}

/** Re-sync an existing skill install to the copy bundled with this package. */
export function update({ target, dryRun = false } = {}) {
  if (!existsSync(target.skillDir)) {
    throw new Error(`No how-i-work installation found at ${target.skillDir}. Run \`how-i-work init\` first.`);
  }
  return install({ target, force: true, dryRun });
}

/** Verify an installation: presence, frontmatter, references, and links. */
export function doctor({ target } = {}) {
  const checks = [];
  const add = (name, ok, detail) => checks.push({ name, ok, detail });

  add("skill directory", existsSync(target.skillDir), target.skillDir);

  const skillFile = join(target.skillDir, "SKILL.md");
  const hasSkill = existsSync(skillFile);
  add("SKILL.md", hasSkill, skillFile);

  if (hasSkill) {
    const text = readFileSync(skillFile, "utf8");
    const frontmatter = text.startsWith("---") ? text.split("---", 3)[1] ?? "" : "";
    const hasName = frontmatter.includes("name: how-i-work");
    const hasDescription = /description:\s*\S/.test(frontmatter);
    add("SKILL.md frontmatter (name + description)", hasName && hasDescription, "name: how-i-work, non-empty description");
  }

  const missingReferences = SKILL_REFERENCE_FILES.filter(
    (name) => !existsSync(join(target.skillDir, "references", name)),
  );
  add(
    `progressive references (${SKILL_REFERENCE_FILES.length - missingReferences.length}/${SKILL_REFERENCE_FILES.length})`,
    missingReferences.length === 0,
    missingReferences.length ? `missing: ${missingReferences.join(", ")}` : "all present",
  );

  const broken = [];
  if (existsSync(target.skillDir)) {
    for (const rel of listFiles(target.skillDir)) {
      if (!rel.endsWith(".md")) continue;
      const file = join(target.skillDir, rel);
      for (const link of collectLinks(readFileSync(file, "utf8"))) {
        if (EXTERNAL_RE.test(link)) continue;
        if (!existsSync(join(dirname(file), link))) broken.push(`${rel} -> ${link}`);
      }
    }
  }
  add("links resolve in the installed tree", broken.length === 0, broken.length ? broken.join("; ") : "no broken relative links");

  const pkg = readPackage();
  return {
    ok: checks.every((check) => check.ok),
    checks,
    version: pkg.version,
    target,
  };
}

/** Report the package version, its on-disk location, and any installs found. */
export function collectInfo({ cwd = process.cwd() } = {}) {
  const pkg = readPackage();

  const candidates = [
    { label: "current project", target: resolveTarget({ cwd }) },
    { label: "project (claude)", target: resolveTarget({ agent: "claude", cwd }) },
    { label: "user-global (.agents)", target: resolveTarget({ global: true }) },
    { label: "user-global (claude)", target: resolveTarget({ agent: "claude", global: true }) },
  ];

  return {
    name: pkg.name,
    version: pkg.version,
    ref: refFor(pkg.version),
    packageRoot,
    repository: pkg.repository?.url ?? REPO_URL,
    installs: candidates.map(({ label, target }) => ({
      label,
      path: target.skillDir,
      installed: existsSync(join(target.skillDir, "SKILL.md")),
      fileCount: existsSync(target.skillDir) ? listFiles(target.skillDir).length : 0,
    })),
  };
}

export { listFiles };
