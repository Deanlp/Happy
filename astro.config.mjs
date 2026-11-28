// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Pages that must never appear in the sitemap (thank-you pages, style guide, 404).
const EXCLUDED = ["/thank-you/", "/styleguide/", "/404"];
const builtAt = new Date();

export default defineConfig({
  // Replaced with the custom .co.za domain in #40. Set SITE_URL in the build environment to override.
  site: process.env.SITE_URL ?? "https://happyhome.workers.dev",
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
