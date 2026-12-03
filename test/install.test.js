import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, it } from "node:test";

import { collectInfo, doctor, install, update } from "../lib/install.js";
import { REPO_URL, SKILL_REFERENCE_FILES, readPackage, refFor, resolveTarget } from "../lib/paths.js";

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
  });

  it("dry-run writes nothing", () => {
    const target = resolveTarget({ cwd: project });
    const result = install({ target, dryRun: true });

    assert.equal(result.status, "dry-run");
    assert.equal(existsSync(target.skillDir), false);
    assert.ok(result.written.length > 0);
  });

  it("never rewrites links inside fenced code blocks", () => {
    const target = resolveTarget({ cwd: project });
    install({ target });

    const dir = join(target.skillDir, "references");
    mkdirSync(dir, { recursive: true });
    const file = join(dir, "fence-probe.md");
    writeFileSync(file, "# probe\n\n```markdown\n[examples/README.md](../../../../examples/README.md)\n```\n", "utf8");

    const rewritten = readFileSync(file, "utf8");
    assert.ok(rewritten.includes("](../../../../examples/README.md)"), "fenced example must be untouched");
  });
});
