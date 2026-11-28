import { getCollection, type CollectionEntry } from "astro:content";

export type FaqEntry = CollectionEntry<"faqs">;

export const TOPIC_TITLES: Record<FaqEntry["data"]["topic"], string> = {
  booking: "Booking and visits",
  pricing: "Prices and payment",
  warranty: "Guarantee and warranty",
  smeg: "SMEG appliances",
  parts: "Parts",
  areas: "Areas we serve",
  services: "Services and maintenance",
};

/** Published FAQs, sorted by topic order then question order. Optional filter by tag or topic. */
export async function getFaqs(filter: { tag?: string; topic?: FaqEntry["data"]["topic"] } = {}) {
  const topics = Object.keys(TOPIC_TITLES);
  const all = await getCollection("faqs", ({ data }) => !data.draft);
  return all
    .filter((e) => (filter.tag ? e.data.tags.includes(filter.tag) : true))
    .filter((e) => (filter.topic ? e.data.topic === filter.topic : true))
    .sort(
      (a, b) =>
        topics.indexOf(a.data.topic) - topics.indexOf(b.data.topic) || a.data.order - b.data.order,
    );
}

/** Plain text of a Markdown answer, for the FAQPage structured data. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
