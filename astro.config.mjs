// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Pages that must never appear in the sitemap (thank-you pages, style guide, 404).
const EXCLUDED = ["/thank-you/", "/styleguide/", "/404"];
const builtAt = new Date();

export default defineConfig({
  // The one canonical host (apex, HTTPS) for canonicals, Open Graph, the sitemap and robots.txt (#40).
  // Set SITE_URL in the build environment only to override it, e.g. for a staging domain.
  site: process.env.SITE_URL ?? "https://happyappliances.co.za",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [
    sitemap({
      filter: (page) => !EXCLUDED.some((part) => page.includes(part)),
      lastmod: builtAt,
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
