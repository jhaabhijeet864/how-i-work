import { resolve } from "node:path";
import { collectInfo, doctor, install, update } from "./install.js";
import { AGENT_CHOICES, readPackage, resolveTarget } from "./paths.js";

const HELP = `how-i-work — install the how-i-work Agent Skill into an AI coding agent.

Usage:
  how-i-work <command> [path] [options]

Commands:
  init [path]     Install the skill into a project (default: current directory)
  update [path]   Re-sync an installed skill with this package's bundled copy
  doctor [path]   Verify an installation (skill, references, frontmatter, links)
  info            Print the version, package location, and detected installs
  help            Show this message

Options:
  --global            Use the user-global skills directory instead of a project
  --agent <name>      Target agent: ${AGENT_CHOICES.join(", ")} (default: auto)
  --entrypoints       Also install AGENTS.md, CLAUDE.md, GEMINI.md, .clinerules
                      (never overwrites files that already exist)
  --force             Overwrite an existing skill installation
  --dry-run           Print the file operations without writing anything
  -h, --help          Show this message
  -v, --version       Print the package version

Examples:
  npx how-i-work init                     Install into the current project
  npx how-i-work init --global            Install for every project on this machine
  npx how-i-work init --agent claude --global  Install into ~/.claude/skills/
  npx how-i-work init --entrypoints       Also add AGENTS.md / CLAUDE.md / GEMINI.md / .clinerules
  npx how-i-work doctor                   Verify an installation
  npx how-i-work update                   Refresh an existing install

Read AGENTS.md after installing: it is the master governance hub that redirects
each model/runtime to its own entrypoint.`;

const KNOWN_COMMANDS = new Set(["init", "update", "doctor", "info", "help"]);

function splitOnce(value, separator) {
  const index = value.indexOf(separator);
  return index === -1 ? [value, undefined] : [value.slice(0, index), value.slice(index + 1)];
}

function parse(argv) {
  const flags = {};
  const positional = [];
  let command = null;

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--") {
      positional.push(...argv.slice(index + 1));
      break;
    }

    if (arg === "-h") {
      flags.help = true;
      continue;
    }
    if (arg === "-v") {
      flags.version = true;
      continue;
    }
    if (!arg.startsWith("--")) {
      if (arg.startsWith("-") && arg.length > 1) {
        throw new Error(`Unknown option "${arg}". Run \`how-i-work help\`.`);
      }
      if (command === null) command = arg;
      else positional.push(arg);
      continue;
    }

    const [name, inline] = splitOnce(arg.slice(2), "=");

    switch (name) {
      case "global":
        flags.global = true;
        break;
      case "entrypoints":
        flags.entrypoints = true;
        break;
      case "force":
        flags.force = true;
        break;
      case "dry-run":
        flags.dryRun = true;
        break;
      case "help":
        flags.help = true;
        break;
      case "version":
        flags.version = true;
        break;
      case "agent": {
        const value = inline ?? argv[(index += 1)];
        if (!value || value.startsWith("--")) throw new Error("--agent requires a value");
        flags.agent = value;
        break;
      }
      default:
        throw new Error(`Unknown option "${arg}". Run \`how-i-work help\`.`);
    }
  }

  return { command, positional, flags };
}

const mark = (ok) => (ok ? "✓" : "✗");

function printInstallReport(result, target) {
  const heading =
    result.status === "dry-run"
      ? "Dry run — no files written."
      : result.status === "installed"
        ? `Installed how-i-work v${result.version} into ${target.label}.`
        : "Already installed — nothing changed.";

  console.log(`\n${heading}`);
  console.log(`  Skill: ${result.skillDir}`);

  if (result.written.length > 0) {
    console.log(`\n  Written (${result.written.length}):`);
    for (const path of result.written) console.log(`    + ${path}`);
  }

  if (result.skipped.length > 0) {
    console.log(`\n  Skipped (${result.skipped.length}):`);
    for (const entry of result.skipped) console.log(`    - ${entry.path}  [${entry.reason}]`);
  }

  if (result.rewrites > 0) {
    console.log(`\n  ${result.rewrites} cross-repository link(s) pinned to ${result.ref}.`);
  }

  if (result.status === "unchanged") {
    console.log("\n  Next: run `how-i-work update` to re-sync, or `--force` to reinstall.");
  } else if (result.status === "installed" || result.status === "dry-run") {
    console.log("\n  Next: open AGENTS.md in the target repository — it is the master hub.");
  }
}

function printDoctor(report) {
  console.log(`\nhow-i-work doctor — ${report.ok ? "OK" : "PROBLEMS FOUND"} (v${report.version})`);
  console.log(`  Target: ${report.target.label}`);
  for (const check of report.checks) {
    console.log(`  ${mark(check.ok)} ${check.name}`);
    console.log(`      ${check.detail}`);
  }
}

function printInfo(info) {
  console.log(`\n${info.name} v${info.version}  (git ref ${info.ref})`);
  console.log(`  Package:  ${info.packageRoot}`);
  console.log(`  Source:   ${info.repository}`);

  console.log("\n  Detected installations:");
  for (const install of info.installs) {
    const suffix = install.installed ? `${install.fileCount} files` : "not installed";
    console.log(`    ${mark(install.installed)} ${install.label.padEnd(22)} ${install.path}  (${suffix})`);
  }

  const anyInstalled = info.installs.some((entry) => entry.installed);
  if (!anyInstalled) {
    console.log("\n  No installation found. Run `npx how-i-work init`.");
  }
}

/**
 * Entry point. Returns a process exit code.
 * @param {string[]} argv
 */
export async function main(argv) {
  let parsed;
  try {
    parsed = parse(argv);
  } catch (error) {
    console.error(`how-i-work: ${error.message}`);
    console.error("Run `how-i-work help` for usage.");
    return 1;
  }

  const { command, positional, flags } = parsed;

  if (flags.version) {
    console.log(readPackage().version);
    return 0;
  }

  if (flags.help || command === "help") {
    console.log(HELP);
    return 0;
  }

  if (command === null) {
    console.log(HELP);
    return 0;
  }

  if (!KNOWN_COMMANDS.has(command)) {
    console.error(`how-i-work: unknown command "${command}". Run \`how-i-work help\`.`);
    return 1;
  }

  const cwd = positional[0] ? resolve(positional[0]) : process.cwd();

  if (command === "info") {
    printInfo(collectInfo({ cwd }));
    return 0;
  }

  let target;
  try {
    target = resolveTarget({ agent: flags.agent, global: flags.global, cwd });
  } catch (error) {
    console.error(`how-i-work: ${error.message}`);
    return 1;
  }

  if (command === "init") {
    const result = install({ target, entrypoints: flags.entrypoints, force: flags.force, dryRun: flags.dryRun });
    printInstallReport(result, target);
    return 0;
  }

  if (command === "update") {
    const result = update({ target, dryRun: flags.dryRun });
    printInstallReport(result, target);
    return 0;
  }

  const report = doctor({ target });
  printDoctor(report);
  return report.ok ? 0 : 1;
}
