// Placeholder guard: fails a production build while any {{PLACEHOLDER}} remains,
// so an unconfirmed phone number, fee or claim can never go live.
// Runs after `astro build`. Only enforced when SITE_ENV=production.
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const PATTERN = /\{\{[^}]+\}\}/g;
const ROOT = new URL("..", import.meta.url).pathname;
const DIST = join(ROOT, "dist");
const TEXT_EXT = /\.(html|xml|txt|json|js|css|webmanifest)$/;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (TEXT_EXT.test(entry.name)) yield path;
  }
}

const findings = [];
const business = await readFile(join(ROOT, "src/data/business.json"), "utf8");
for (const match of new Set(business.match(PATTERN) ?? [])) {
  findings.push(`src/data/business.json: ${match}`);
}
try {
  for await (const file of walk(DIST)) {
    const text = await readFile(file, "utf8");
    for (const match of new Set(text.match(PATTERN) ?? [])) {
      findings.push(`${relative(ROOT, file)}: ${match}`);
    }
  }
} catch (err) {
  if (err.code !== "ENOENT") throw err;
}

const production = process.env.SITE_ENV === "production";
if (findings.length === 0) {
  console.log("Placeholder guard: no placeholders found.");
} else if (production) {
  console.error(
    `Placeholder guard: ${findings.length} unfilled placeholder(s). Production build blocked.\n`,
  );
  for (const f of findings) console.error(`  ${f}`);
  console.error("\nFill these in src/data/business.json (see GitHub issue #1).");
  process.exit(1);
} else {
  console.warn(
    `Placeholder guard: ${findings.length} placeholder(s) remain. Allowed outside production (set SITE_ENV=production to enforce).`,
  );
}
