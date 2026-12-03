import { existsSync } from "node:fs";
import { dirname, join, normalize, relative, sep } from "node:path";

/** Markdown link/image with an optional title: `![alt](target "title")`. */
const LINK_RE = /(!?)\[([^\]]*)\]\(([^()\s]+)(?:\s+"[^"]*")?\)/g;

/** Absolute URLs, mailto: and pure anchors are never rewritten. */
const EXTERNAL_RE = /^(?:[a-z][a-z0-9+.-]*:|#)/i;

const FENCE_RE = /(```[\s\S]*?```)/g;

/**
 * Apply `transform` only to text outside fenced code blocks so example
 * Markdown inside ``` fences is left byte-for-byte intact.
 */
function outsideFences(content, transform) {
  return content
    .split(FENCE_RE)
    .map((segment, index) => (index % 2 === 1 ? segment : transform(segment)))
    .join("");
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
