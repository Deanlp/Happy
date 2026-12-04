import data from "../data/reviews.json";

export interface Review {
  name: string;
  /** Approximate month, "YYYY-MM". */
  date: string;
  rating: number;
  appliance?: string;
  smeg?: boolean;
  text: string;
  sourceUrl: string;
  copiedOn: string;
}

const reviews: Review[] = data.reviews;

// Reviews must be real and traceable: fail the build if any entry lacks its source or text.
for (const r of reviews) {
  if (!r.sourceUrl || !/^https:\/\//.test(r.sourceUrl)) {
    throw new Error(`Review from "${r.name}" has no sourceUrl in src/data/reviews.json`);
  }
  if (!r.text.trim()) throw new Error(`Review from "${r.name}" has no text`);
}

export const googleRating = data.googleRating;

/** Newest first. Optional filter by appliance (service page slug) or SMEG. */
export function getReviews(filter: { appliance?: string; smeg?: boolean } = {}): Review[] {
  return reviews
    .filter((r) => (filter.appliance ? r.appliance === filter.appliance : true))
    .filter((r) => (filter.smeg ? r.smeg === true : true))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** "November 2026" */
export function reviewMonth(date: string): string {
  const [y, m] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-ZA", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
