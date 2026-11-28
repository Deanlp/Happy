import { getCollection } from "astro:content";
import nav from "../data/navigation.json";

export interface NavLink {
  label: string;
  href: string;
  enabled: boolean;
  dropdown?: string;
}

export const mainLinks: NavLink[] = nav.main.filter((l: NavLink) => l.enabled);
export const footerLinks: NavLink[] = nav.footer.filter((l: NavLink) => l.enabled);

let cachedServiceLinks: Promise<{ label: string; href: string }[]> | undefined;

/** Service pages for the Services dropdown, built from the appliances collection (published entries only). */
export function serviceLinks(): Promise<{ label: string; href: string }[]> {
  // Cached so the content layer is queried once per build, not once per page.
  cachedServiceLinks ??= getCollection("appliances", ({ data }) => !data.draft).then((entries) =>
    entries
      .sort((a, b) => a.data.order - b.data.order)
      .map((e) => ({ label: e.data.applianceName, href: `/services/${e.id}/` })),
  );
  return cachedServiceLinks;
}
