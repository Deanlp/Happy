// SEO guard (issue #29): runs after `astro build` and fails the build when an indexable page has
// - no <title> or meta description, a title over 60 characters or a description over 155
// - the same title or description as another page
// - no canonical, or a canonical that isn't the page's own URL (with trailing slash) on the site host
// Pages marked noindex (style guide, thank-you pages, 404) are skipped.
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const TITLE_MAX = 60; // keep in step with src/lib/seo.ts
const DESCRIPTION_MAX = 155;

const ROOT = new URL("..", import.meta.url).pathname;
const DIST = join(ROOT, "dist");

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.name.endsWith(".html")) yield path;
  }
}

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const attr = (html, re) => {
  const m = html.match(re);
  return m ? decode(m[1]).trim() : null;
};

/** dist/areas-we-serve/sea-point/index.html -> /areas-we-serve/sea-point/ */
const pathFor = (file) => {
  const rel = relative(DIST, file).split(sep).join("/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"index.html".length)}`;
  return `/${rel}`;
};

const problems = [];
const seen = { title: new Map(), description: new Map() };
let checked = 0;

for await (const file of walk(DIST)) {
  const html = await readFile(file, "utf8");
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  checked++;
  const path = pathFor(file);
  const title = attr(html, /<title>([^<]*)<\/title>/i);
  const description = attr(html, /<meta name="description" content="([^"]*)"/i);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/i);

  if (!title) problems.push(`${path}: no <title>`);
  else if (title.length > TITLE_MAX)
    problems.push(`${path}: title is ${title.length} characters (max ${TITLE_MAX}): "${title}"`);
  if (!description) problems.push(`${path}: no meta description`);
  else if (description.length > DESCRIPTION_MAX)
    problems.push(
      `${path}: description is ${description.length} characters (max ${DESCRIPTION_MAX})`,
    );

  for (const [kind, value] of [
    ["title", title],
    ["description", description],
  ]) {
    if (!value) continue;
    const other = seen[kind].get(value);
    if (other) problems.push(`${path}: same ${kind} as ${other}`);
    else seen[kind].set(value, path);
  }

  if (!canonical) problems.push(`${path}: no canonical link`);
  else {
    const url = new URL(canonical);
    if (url.pathname !== path) problems.push(`${path}: canonical points elsewhere (${canonical})`);
    if (!url.pathname.endsWith("/"))
      problems.push(`${path}: canonical has no trailing slash (${canonical})`);
    if (process.env.SITE_ENV === "production" && url.hostname.endsWith(".workers.dev"))
      problems.push(`${path}: production canonical uses workers.dev (${canonical})`);
  }
}

if (problems.length > 0) {
  console.error(`SEO guard: ${problems.length} problem(s) on ${checked} indexable page(s).\n`);
  for (const p of problems) console.error(`  ${p}`);
  console.error(
    "\nTitle helpers live in src/lib/seo.ts; the tags in src/components/taste/TasteLayout.astro.",
  );
  process.exit(1);
}
console.log(`SEO guard: ${checked} indexable page(s) pass.`);
