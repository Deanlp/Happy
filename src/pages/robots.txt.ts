import type { APIRoute } from "astro";

/**
 * robots.txt is generated at build time:
 * - production build (SITE_ENV=production): allow everything except /api/ and thank-you pages, and point to the sitemap
 * - any other build (branch previews, local): block all crawling, so preview URLs never get indexed
 */
export const GET: APIRoute = ({ site }) => {
  const production = process.env.SITE_ENV === "production";
  const body = production
    ? [
        "User-agent: *",
        "Allow: /",
        "Disallow: /api/",
        "Disallow: /thank-you/",
        "Disallow: /book/thank-you/",
        "",
        `Sitemap: ${new URL("sitemap-index.xml", site).href}`,
        "",
      ]
    : ["# Preview build: not for indexing.", "User-agent: *", "Disallow: /", ""];
  return new Response(body.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
