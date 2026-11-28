import { getCollection, type CollectionEntry } from "astro:content";

export type Suburb = CollectionEntry<"suburbs">;

/** A job count is only shown on a page from this many completed jobs, so small numbers don't undersell an area. */
export const MIN_JOBS_TO_SHOW = 5;

/** The regions we focus on, in display order. Each has a short intro for the areas page. */
export const FOCUS_REGIONS: { region: Suburb["data"]["region"]; slug: string; intro: string }[] = [
  {
    region: "Atlantic Seaboard",
    slug: "atlantic-seaboard",
    intro:
      "From Green Point to Hout Bay, mostly apartments and hillside homes. Access, lifts and parking are what we plan around.",
  },
  {
    region: "Constantia & surrounds",
    slug: "constantia",
    intro:
      "The Constantia Valley and its neighbours: large homes, estates and several kitchens under one roof.",
  },
  {
    region: "Southern Suburbs",
    slug: "southern-suburbs",
    intro:
      "Claremont, Newlands, Rondebosch, Wynberg and Plumstead: family houses, older Cape homes and apartments along the Main Road.",
  },
];

/** Suburbs that are close to our focus areas but don't have their own page. Listed on the areas page. */
export const ALSO_COVERED = [
  "Tokai",
  "Bergvliet",
  "Kenilworth",
  "Diep River",
  "Llandudno",
  "Bakoven",
  "Mouille Point",
];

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
