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

/** Service pages for the Services dropdown, built from the appliances collection (published entries only). */
export async function serviceLinks(): Promise<{ label: string; href: string }[]> {
  const entries = await getCollection("appliances", ({ data }) => !data.draft);
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map((e) => ({ label: e.data.applianceName, href: `/services/${e.id}/` }));
}
