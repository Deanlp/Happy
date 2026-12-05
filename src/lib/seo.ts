import { business, isPlaceholder } from "./business";

/** Search results cut titles and descriptions beyond these lengths. scripts/check-seo.mjs enforces them on the built site. */
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;

/**
 * Page title (issue #29): the page's keyword first, then the brand when it still fits in 60 characters.
 * e.g. "Dishwasher repairs in Cape Town | Happy Appliances".
 */
export function pageTitle(name: string): string {
  const withBrand = `${name} | ${business.tradingName}`;
  return withBrand.length <= TITLE_MAX ? withBrand : name;
}

/**
 * Homepage title: keyword plus the approved SMEG wording (issue #2) when it fits, otherwise keyword plus brand.
 * e.g. "Appliance Repairs Cape Town, Authorised by Smeg South Africa".
 */
export function homeTitle(): string {
  const keyword = `Appliance Repairs ${business.address.city}`;
  const label = business.smeg.authLabel;
  const withSmeg = `${keyword}, ${label}`;
  return !isPlaceholder(label) && withSmeg.length <= TITLE_MAX ? withSmeg : pageTitle(keyword);
}

/** The first candidate that fits the description limit, else the last one cut at a word boundary. */
export function fitDescription(...candidates: (string | false | null | undefined)[]): string {
  const options = candidates.filter((c): c is string => typeof c === "string" && c.length > 0);
  const fit = options.find((c) => c.length <= DESCRIPTION_MAX);
  if (fit) return fit;
  const last = options[options.length - 1] ?? "";
  return `${last.slice(0, DESCRIPTION_MAX - 1).replace(/\s+\S*$/, "")}…`;
}
