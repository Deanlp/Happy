/**
 * Google Analytics 4 measurement ID (issue #37, HH-070), read from the PUBLIC_GA4_ID build variable.
 * Set it for the production build only, so previews and local builds load no tracking at all.
 * Returns "" when unset or not a GA4 ID, and then no banner, footer link or tag is rendered.
 */
export function ga4Id(): string {
  const raw = String(import.meta.env.PUBLIC_GA4_ID ?? "").trim();
  return /^G-[A-Z0-9]{4,20}$/.test(raw) ? raw : "";
}
