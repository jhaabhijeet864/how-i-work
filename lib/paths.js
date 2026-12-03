import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** Canonical identity of the shipped skill. */
export const SKILL_NAME = "how-i-work";
export const REPO_URL = "https://github.com/jhaabhijeet864/how-i-work";

/** Repo-relative location of the skill, used for messages and detection. */
export const SKILL_REPO_PATH = ".agents/skills/how-i-work";

/** Model/runtime entrypoints shipped alongside the skill (opt-in install). */
export const ENTRYPOINT_FILES = ["AGENTS.md", "CLAUDE.md", "GEMINI.md", ".clinerules"];

/** The seven progressive reference modules the skill router loads. */
export const SKILL_REFERENCE_FILES = [
  "engineering-principles.md",
  "problem-solving.md",
  "project-understanding.md",
  "feature-development.md",
  "debugging.md",
  "ui-engineering.md",
  "verification.md",
];

/**
 * Where each agent discovers skills, relative to its root.
 * `auto` prefers `.agents/skills/`, which Antigravity, OpenCode and other
 * `.agents`-scanning runtimes all honour.
 */
export const AGENT_SKILL_DIRS = {
  auto: ".agents/skills",
  antigravity: ".agents/skills",
  opencode: ".agents/skills",
  claude: ".claude/skills",
};

export const AGENT_CHOICES = Object.keys(AGENT_SKILL_DIRS);

/** Absolute path to the unpacked npm package root. */
export const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** The skill source this package ships. */
export const sourceSkillDir = join(packageRoot, ".agents", "skills", SKILL_NAME);

/** Read the packaged package.json (name, version, ...). */
export function readPackage() {
  return JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
}

/**
 * Git ref used for absolute links written into an install.
 * Published versions pin to their tag; dev versions fall back to `main`.
 */
export function refFor(version) {
  return version.includes("-") ? "main" : `v${version}`;
}

/**
 * Resolve where a command should read from / write to.
 * @param {{agent?: string, global?: boolean, cwd?: string}} options
 */
export function resolveTarget({ agent = "auto", global: isGlobal = false, cwd = process.cwd() } = {}) {
  const relative = AGENT_SKILL_DIRS[agent];
  if (relative === undefined) {
    throw new Error(`Unknown agent "${agent}". Choose one of: ${AGENT_CHOICES.join(", ")}`);
  }

  const root = isGlobal ? homedir() : resolve(cwd);
  const skillDir = join(root, ...relative.split("/"), SKILL_NAME);

  return {
    root,
    skillDir,
    entrypointDir: root,
    global: Boolean(isGlobal),
    agent,
    label: isGlobal ? `user-global (${root})` : `project (${root})`,
  };
}
