import { existsSync } from "node:fs";
import { dirname, join, normalize, relative, sep } from "node:path";

/** Markdown link/image with an optional title: `![alt](target "title")`. */
const LINK_RE = /(!?)\[([^\]]*)\]\(([^()\s]+)(?:\s+"[^"]*")?\)/g;

/** Absolute URLs, mailto: and pure anchors are never rewritten. */
const EXTERNAL_RE = /^(?:[a-z][a-z0-9+.-]*:|#)/i;

/** Match an opening fence: optional up to 3 spaces, then 3+ backticks or tildes. */
const OPEN_FENCE_RE = /^ {0,3}(`{3,}|~{3,})(.*)$/;

/**
 * Apply `transform` only to text outside fenced code blocks so example
 * Markdown inside ``` or ~~~ fences (of any length >= 3) is left byte-identical.
 */
function outsideFences(content, transform) {
  const parts = content.split(/(\r?\n)/);
  const out = [];
  let activeFence = null; // { char: '`' | '~', length: number }
  let buffer = [];

  const flushOutside = () => {
    if (buffer.length > 0) {
      out.push(transform(buffer.join("")));
      buffer = [];
    }
  };

  for (let i = 0; i < parts.length; i += 2) {
    const line = parts[i];
    const eol = parts[i + 1] ?? "";

    if (activeFence) {
      out.push(line, eol);
      const closeMatch = line.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
      if (closeMatch && closeMatch[1][0] === activeFence.char && closeMatch[1].length >= activeFence.length) {
        activeFence = null;
      }
      continue;
    }

    const openMatch = line.match(OPEN_FENCE_RE);
    if (openMatch) {
      const fence = openMatch[1];
      const info = openMatch[2];
      // Backtick info strings cannot contain backticks per CommonMark.
      if (!(fence[0] === "`" && info.includes("`"))) {
        flushOutside();
        activeFence = { char: fence[0], length: fence.length };
        out.push(line, eol);
        continue;
      }
    }

    buffer.push(line, eol);
  }

  flushOutside();
  return out.join("");
}

/**
 * Collect every link/image target found outside fenced code blocks.
 * @param {string} content
 * @returns {string[]}
 */
export function collectLinks(content) {
  const targets = [];
  outsideFences(content, (segment) => {
    for (const match of segment.matchAll(LINK_RE)) targets.push(match[3]);
    return segment;
  });
  return targets;
}

/**
 * Rewrite relative Markdown links that cannot resolve in the installed tree
 * into version-pinned absolute GitHub URLs.
 *
 * Links that resolve in the target (skill-internal references, entrypoints
 * installed next to each other) are preserved exactly as written.
 *
 * @param {{content: string, sourceFile: string, packageRoot: string, targetFile: string, repoUrl: string, ref: string, willExist: (path: string) => boolean}} input
 * @returns {{content: string, rewrites: number}}
 */
export function rewriteLinks({ content, sourceFile, packageRoot, targetFile, repoUrl, ref, willExist }) {
  const sourceDir = dirname(sourceFile);
  const targetDir = dirname(targetFile);
  let rewrites = 0;

  const next = outsideFences(content, (segment) =>
    segment.replace(LINK_RE, (match, bang, text, target) => {
      if (EXTERNAL_RE.test(target)) return match;

      const sourceAbs = normalize(join(sourceDir, target));
      const repoRel = relative(packageRoot, sourceAbs).split(sep).join("/");

      // Link escapes the packaged repository; nothing canonical to point at.
      if (repoRel === "" || repoRel.startsWith("..")) return match;

      if (willExist(join(targetDir, target))) return match;

      rewrites += 1;
      return `${bang}[${text}](${repoUrl}/blob/${ref}/${repoRel})`;
    }),
  );

  return { content: next, rewrites };
}
