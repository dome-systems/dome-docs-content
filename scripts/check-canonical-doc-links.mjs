import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const docsRoot = path.join(root, "content", "docs");
const legacyDocsRoots = [
  "api",
  "build",
  "cli",
  "concepts",
  "connect",
  "develop",
  "dome-assistant",
  "govern",
  "install",
  "introduction",
  "manage",
  "operate",
  "personas",
  "quickstart",
  "reference",
  "sdks",
  "setup-ai-assistant",
  "what-is-dome",
];

const linkPattern = new RegExp(
  String.raw`(?:\]\(|href=")(?:https://developer\.domesystems\.ai)?/(${legacyDocsRoots.join("|")})(?:[/#?\")])`,
  "g",
);
const redirectingCanonicalRoutePattern =
  /(?:\]\(|href=")(?:https:\/\/developer\.domesystems\.ai)?\/docs\/quickstart(?:[/#?\")])/g;

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const location = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(location);
    else if (entry.isFile() && /\.mdx?$/.test(entry.name)) {
      const content = fs.readFileSync(location, "utf8");
      if (linkPattern.test(content) || redirectingCanonicalRoutePattern.test(content)) {
        throw new Error(
          `Use a direct documentation URL: ${path.relative(root, location)}`,
        );
      }
      linkPattern.lastIndex = 0;
      redirectingCanonicalRoutePattern.lastIndex = 0;
    }
  }
}

walk(docsRoot);
console.log("Canonical documentation link check passed.");
