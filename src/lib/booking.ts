import { getCollection } from "astro:content";

/**
 * The appliance choices on every repair booking form (home page and /book/), so a lead reads the
 * same in Bigin wherever it came from. Built from the published appliances collection, plus
 * extractor hoods (repaired, owner 12 Dec 2026, no service page yet), care visits and "Something
 * else". The fault finder's "booking" values must match one of these.
 */
export async function repairBookingOptions(): Promise<string[]> {
  const appliances = (await getCollection("appliances", ({ data }) => !data.draft))
    .sort((a, b) => a.data.order - b.data.order)
    .map((a) => a.data.applianceName);
  return [
    ...appliances,
    "Extractor or cooker hood",
    "Appliance care or deep clean",
    "Something else",
  ];
}
