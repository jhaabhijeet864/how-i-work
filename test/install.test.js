import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, it } from "node:test";

import { collectInfo, doctor, install, update } from "../lib/install.js";
import { rewriteLinks } from "../lib/links.js";
import { main } from "../lib/cli.js";
import { REPO_URL, SKILL_REFERENCE_FILES, packageRoot, readPackage, refFor, resolveTarget } from "../lib/paths.js";

const version = readPackage().version;
const ref = refFor(version);

describe("how-i-work installer", () => {
  let project;

  beforeEach(() => {
    project = mkdtempSync(join(tmpdir(), "how-i-work-"));
  });

  afterEach(() => {
    rmSync(project, { recursive: true, force: true });
  });

  it("installs the skill and all seven progressive references", () => {
    const target = resolveTarget({ cwd: project });
    const result = install({ target });

    assert.equal(result.status, "installed");
    assert.ok(existsSync(join(target.skillDir, "SKILL.md")));

    for (const name of SKILL_REFERENCE_FILES) {
      assert.ok(existsSync(join(target.skillDir, "references", name)), `missing ${name}`);
    }
  });

  it("pins cross-repository links and keeps skill-internal links relative", () => {
    const target = resolveTarget({ cwd: project });
    install({ target });

    const installed = readFileSync(join(target.skillDir, "references", "verification.md"), "utf8");

    assert.ok(
      installed.includes(`(${REPO_URL}/blob/${ref}/evaluations/README.md)`),
      "escape link should be rewritten to a pinned absolute URL",
    );
    assert.ok(!installed.includes("](../../../../"), "no unresolved escape links should remain");

    const router = readFileSync(join(target.skillDir, "SKILL.md"), "utf8");
    assert.ok(router.includes("](references/engineering-principles.md)"), "internal links must stay relative");
  });

  it("does not overwrite an existing installation without --force", () => {
    const target = resolveTarget({ cwd: project });
    install({ target });

    writeFileSync(join(target.skillDir, "SKILL.md"), "local edits", "utf8");

    const second = install({ target });
    assert.equal(second.status, "unchanged");
    assert.equal(readFileSync(join(target.skillDir, "SKILL.md"), "utf8"), "local edits");

    const forced = install({ target, force: true });
    assert.ok(forced.status === "installed");
    assert.notEqual(readFileSync(join(target.skillDir, "SKILL.md"), "utf8"), "local edits");
  });

  it("adds entrypoints only when asked, and never overwrites existing ones", () => {
    const target = resolveTarget({ cwd: project });

    const withoutFlag = install({ target });
    assert.equal(withoutFlag.written.includes("AGENTS.md"), false);

    const withFlag = install({ target, entrypoints: true, force: true });
    for (const name of ["AGENTS.md", "CLAUDE.md", "GEMINI.md", ".clinerules"]) {
      assert.ok(withFlag.written.includes(name), `${name} should be written`);
    }

    writeFileSync(join(project, "AGENTS.md"), "# My own governance", "utf8");

    const again = install({ target, entrypoints: true, force: true });
    assert.equal(readFileSync(join(project, "AGENTS.md"), "utf8"), "# My own governance");
    assert.ok(again.skipped.some((entry) => entry.path === "AGENTS.md"));
  });

  it("keeps entrypoint cross-links relative because both files are installed", () => {
    const target = resolveTarget({ cwd: project });
    install({ target, entrypoints: true });

    const agents = readFileSync(join(project, "AGENTS.md"), "utf8");
    assert.ok(agents.includes("](CLAUDE.md)"), "CLAUDE.md link stays relative");
    assert.ok(agents.includes(`(${REPO_URL}/blob/${ref}/methodology/README.md)`), "missing target is pinned");
    assert.equal(agents.includes("npm test"), false, "adoption AGENTS.md must not ship maintainer npm test instructions");
  });

  it("refuses entrypoints on a global install", () => {
    const target = resolveTarget({ cwd: project, global: true });
    assert.throws(() => install({ target, entrypoints: true }), /project-level governance/);
  });

  it("rejects an unknown agent", () => {
    assert.throws(() => resolveTarget({ agent: "cursor" }), /Unknown agent/);
  });

  it("reports a healthy install through doctor and fails when missing", () => {
    const target = resolveTarget({ cwd: project });

    assert.equal(doctor({ target }).ok, false, "doctor must fail before install");

    install({ target });
    const report = doctor({ target });

    assert.equal(report.ok, true, JSON.stringify(report.checks, null, 2));
    assert.equal(report.version, version);
  });

  it("update re-syncs a locally edited install", () => {
    const target = resolveTarget({ cwd: project });
    install({ target });

    writeFileSync(join(target.skillDir, "SKILL.md"), "drifted", "utf8");
    const result = update({ target });

    assert.ok(result.status === "installed");
    assert.notEqual(readFileSync(join(target.skillDir, "SKILL.md"), "utf8"), "drifted");
  });

  it("update refuses when nothing is installed", () => {
    const target = resolveTarget({ cwd: project });
    assert.throws(() => update({ target }), /No how-i-work installation found/);
  });

  it("collectInfo reports the package and detected installations", () => {
    const info = collectInfo({ cwd: project });

    assert.equal(info.name, "how-i-work");
    assert.equal(info.version, version);
    assert.ok(info.installs.length >= 2);

    install({ target: resolveTarget({ cwd: project }) });
    const after = collectInfo({ cwd: project });
    assert.equal(after.installs[0].installed, true);
    assert.ok(after.installs[0].fileCount > 7);

    install({ target: resolveTarget({ agent: "claude", cwd: project }) });
    const withClaude = collectInfo({ cwd: project });
    const projectClaude = withClaude.installs.find((entry) => entry.label === "project (claude)");
    assert.ok(projectClaude, "project (claude) candidate must be included");
    assert.equal(projectClaude.installed, true);
  });

  it("dry-run writes nothing", () => {
    const target = resolveTarget({ cwd: project });
    const result = install({ target, dryRun: true });

    assert.equal(result.status, "dry-run");
    assert.equal(existsSync(target.skillDir), false);
    assert.ok(result.written.length > 0);
  });

  it("never rewrites links inside fenced code blocks", () => {
    const fencedOuter = [
      "````markdown",
      "```",
      "[inner](../../../../examples/README.md)",
      "```",
      "[still-fenced](../../../../examples/README.md)",
      "````",
      "~~~markdown",
      "[tilde-fenced](../../../../examples/README.md)",
      "~~~",
    ].join("\n");
    const fixture = `# probe\n\n${fencedOuter}\n\nOutside: [examples/README.md](../../../../examples/README.md)\n`;

    const result = rewriteLinks({
      content: fixture,
      sourceFile: join(packageRoot, ".agents", "skills", "how-i-work", "references", "verification.md"),
      packageRoot,
      targetFile: join(project, ".agents", "skills", "how-i-work", "references", "verification.md"),
      repoUrl: REPO_URL,
      ref,
      willExist: () => false,
    });

    assert.ok(result.content.includes(fencedOuter), "fenced blocks must be preserved byte-identically");
    assert.ok(
      result.content.includes(`Outside: [examples/README.md](${REPO_URL}/blob/${ref}/examples/README.md)`),
      "outside-fence link must be rewritten",
    );
    assert.equal(result.rewrites, 1);
  });

  it("CLI rejects unknown short options and honors --version before write commands", async () => {
    assert.equal(await main(["-x"]), 1);

    const target = resolveTarget({ cwd: project });
    install({ target });
    writeFileSync(join(target.skillDir, "SKILL.md"), "local edits", "utf8");

    assert.equal(await main(["update", project, "--version"]), 0);
    assert.equal(readFileSync(join(target.skillDir, "SKILL.md"), "utf8"), "local edits");

    const prevCwd = process.cwd();
    process.chdir(project);
    try {
      assert.equal(await main(["init", "--", "-dash-dir"]), 0);
      assert.ok(existsSync(join(project, "-dash-dir", ".agents", "skills", "how-i-work", "SKILL.md")));
    } finally {
      process.chdir(prevCwd);
    }
  });
});
