import { business, callOutFeeText, isPlaceholder } from "../../../lib/business";

/** Where the rebuilt homepage's images live (copied from happyappliances.co.za/wp-content/uploads). */
export const ASSET = "/sites/happyappliances";

/**
 * Pages that exist only on the WordPress site so far. Links keep pointing there until
 * those pages are rebuilt in this project.
 */
const ORIGIN = "https://happyappliances.co.za";
export const SOURCE = {
  about: `${ORIGIN}/about/`,
  services: `${ORIGIN}/services/`,
  contact: `${ORIGIN}/contact/`,
  quote: `${ORIGIN}/request-a-quote/`,
};

export const CARE = "/appliance-care/";

/** Main menu. The current page is worked out in SiteLayout from the URL. */
export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: SOURCE.about },
  { label: "Repair Services", href: SOURCE.services },
  { label: "Appliance Care", href: CARE },
  { label: "Contact Us", href: SOURCE.contact },
];

export const footerServices = [
  "Tumble Dryers",
  "Washing Machines",
  "Fridges",
  "Freezers",
  "Stoves",
  "Ovens",
  "Microwaves",
  "Dishwashers",
];

/** "08:00" -> "8am", "17:00" -> "5pm", "12:30" -> "12:30pm" */
function shortTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  if (h === undefined || m === undefined || Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${m ? `:${String(m).padStart(2, "0")}` : ""}${suffix}`;
}

/** Weekday hours in the source's style, "Mon-Fri: 8am - 5pm", from business.json. */
const weekday = business.hours[0];
export const hoursShort =
  weekday && !isPlaceholder(weekday.opens) && !isPlaceholder(weekday.closes)
    ? `${weekday.days.replace(" to ", "-")}: ${shortTime(weekday.opens)} - ${shortTime(weekday.closes)}`
    : "";

/** "Callout Fee: R 700 – waived if …" once the owner has supplied the fee in business.json; empty until then. */
const feeText = callOutFeeText();
export const calloutNote = feeText ? `Callout Fee: ${feeText}` : "";

/** Brand logos shown in the carousel, in the source's order. The SMEG logo only appears once approved. */
export const brandLogos = [
  { file: "frigidaire.png", alt: "Frigidaire", w: 300, h: 169 },
  ...(business.smeg.logoApproved ? [{ file: "smeg.png", alt: "Smeg", w: 300, h: 188 }] : []),
  { file: "asko.png", alt: "ASKO", w: 300, h: 168 },
  { file: "kenmore.png", alt: "Kenmore", w: 300, h: 86 },
  { file: "panasonic.png", alt: "Panasonic", w: 300, h: 46 },
  { file: "samsung.png", alt: "Samsung", w: 300, h: 169 },
  { file: "hisense.png", alt: "Hisense", w: 300, h: 169 },
  { file: "bosch.png", alt: "Bosch", w: 300, h: 169 },
  { file: "lg.png", alt: "LG", w: 300, h: 131 },
];
