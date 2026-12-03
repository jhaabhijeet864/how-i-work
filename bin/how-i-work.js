#!/usr/bin/env node
/**
 * how-i-work — install the how-i-work Agent Skill from your terminal.
 * https://github.com/jhaabhijeet864/how-i-work
 */
import { main } from "../lib/cli.js";

main(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code;
  },
  (error) => {
    console.error(`how-i-work: ${error?.message ?? error}`);
    process.exitCode = 1;
  },
);
