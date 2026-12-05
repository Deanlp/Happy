import { getCollection, type CollectionEntry } from "astro:content";

export type Suburb = CollectionEntry<"suburbs">;

/** A job count is only shown on a page from this many completed jobs, so small numbers don't undersell an area. */
export const MIN_JOBS_TO_SHOW = 5;

/**
 * The regions we serve, in display order. Each has a short intro for the areas page and the nearby
 * suburbs we also cover there (no page of their own). Owner added Athlone, Century City and Bellville
 * on 5 Dec 2026 with their surrounding suburbs (Milnerton, Durbanville and their surrounds were
 * added, then withdrawn the same day).
 */
export const FOCUS_REGIONS: {
  region: Suburb["data"]["region"];
  slug: string;
  intro: string;
  also: string[];
}[] = [
  {
    region: "Atlantic Seaboard",
    slug: "atlantic-seaboard",
    intro:
      "From Green Point to Camps Bay, mostly apartments and hillside homes. Access, lifts and parking are what we plan around.",
    also: ["Mouille Point", "Three Anchor Bay", "Bakoven"],
  },
  {
    region: "Constantia & surrounds",
    slug: "constantia",
    intro:
      "The Constantia Valley and its neighbours: large homes, estates and several kitchens under one roof.",
    also: ["Tokai", "Bergvliet", "Diep River", "Kirstenhof", "Alphen"],
  },
  {
    region: "Southern Suburbs",
    slug: "southern-suburbs",
    intro:
      "Claremont, Newlands, Rondebosch, Wynberg, Plumstead and Athlone: family houses, older Cape homes and apartments along the Main Road and across to the Cape Flats side.",
    also: [
      "Kenilworth",
      "Harfield Village",
      "Mowbray",
      "Rosebank",
      "Observatory",
      "Kenwyn",
      "Lansdowne",
      "Rondebosch East",
      "Crawford",
      "Gatesville",
      "Rylands",
      "Pinelands",
    ],
  },
  {
    region: "Northern Suburbs",
    slug: "northern-suburbs",
    intro:
      "Bellville, Century City and around: family houses, townhouse complexes and apartments in managed buildings, from Tyger Valley to the canals.",
    also: ["Tyger Valley", "Welgemoed", "Plattekloof", "Parow", "Goodwood", "Edgemead"],
  },
];

/** Every nearby suburb without a page of its own, across all regions. */
export const ALSO_COVERED = FOCUS_REGIONS.flatMap((r) => r.also);

export async function getSuburbs(): Promise<Suburb[]> {
  const all = await getCollection("suburbs", ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export function suburbsInRegion(all: Suburb[], region: Suburb["data"]["region"]): Suburb[] {
  return all.filter((s) => s.data.region === region);
}

export function showJobs(s: Suburb): number | null {
  const n = s.data.jobsCompleted;
  return n !== undefined && n >= MIN_JOBS_TO_SHOW ? n : null;
}

export const suburbPath = (s: Suburb) => `/areas-we-serve/${s.id}/`;
