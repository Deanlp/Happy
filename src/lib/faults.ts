import { z } from "astro/zod";
import codes from "../data/fault-codes.json";
import finder from "../data/fault-finder.json";
import { business } from "./business";

/**
 * Fault Finder (HH-028): the fault code library and the troubleshooter's content.
 * Both JSON files are checked here at build time, so a typo in a new entry fails the build.
 */

const Fix = z.enum(["repair", "part", "either"]);
export type Fix = z.infer<typeof Fix>;

const Fault = z.object({
  brand: z.string(),
  appliance: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  /** The code as the display shows it, e.g. "E5". Absent on symptom pages. */
  code: z.string().optional(),
  /** Other ways the same code is written on other models, e.g. "E05", "Er 05". */
  aka: z.array(z.string()).default([]),
  /** Symptom pages only: "not draining". */
  symptom: z.string().optional(),
  /** Short phrase: for a code, what it means ("water isn't coming in"); for a symptom, the page name. */
  headline: z.string(),
  meaning: z.string(),
  checks: z.array(z.string()).min(1),
  callWhen: z.string(),
  likelyCause: z.string(),
  fix: Fix,
  status: z.enum(["verified", "sourced", "to-verify"]),
  sources: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
});
export type FaultEntry = z.infer<typeof Fault>;

const Library = z.object({
  brands: z.record(z.string(), z.object({ name: z.string() })),
  appliances: z.record(
    z.string(),
    z.object({ name: z.string(), plural: z.string(), booking: z.string() }),
  ),
  sources: z.record(z.string(), z.object({ title: z.string(), url: z.url() })),
  faults: z.array(Fault),
});

const Symptom = z.object({
  id: z.string(),
  label: z.string(),
  gas: z.boolean().optional(),
  checks: z.array(z.string()).optional(),
  cause: z.string().optional(),
  fix: Fix.optional(),
  /** Library page per brand id, as "appliance/slug". */
  pages: z.record(z.string(), z.string()).optional(),
});

const Finder = z.object({
  appliances: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      booking: z.string(),
      /** The library has error codes for this appliance, so offer the code box. */
      codes: z.boolean().optional(),
      symptoms: z.array(Symptom).min(1),
    }),
  ),
});

export const library = Library.parse(codes);
export const finderData = Finder.parse(finder);

// Every source and related page named in the library must exist.
for (const f of library.faults) {
  for (const s of f.sources) {
    if (!library.sources[s])
      throw new Error(`fault-codes.json: ${f.slug} cites unknown source "${s}"`);
  }
  if (f.status !== "to-verify" && f.code && f.sources.length === 0) {
    throw new Error(`fault-codes.json: ${f.brand}/${f.appliance}/${f.slug} has no source`);
  }
  if (!library.brands[f.brand] || !library.appliances[f.appliance]) {
    throw new Error(`fault-codes.json: ${f.slug} has an unknown brand or appliance`);
  }
}

/**
 * Entries this build publishes. Production (SITE_ENV=production) leaves "to-verify" out; previews and
 * local builds show them with a warning and noindex, so the owner can check them.
 */
export const IS_PRODUCTION = process.env.SITE_ENV === "production";
export function publishedFaults(): FaultEntry[] {
  return library.faults.filter((f) => !IS_PRODUCTION || f.status !== "to-verify");
}

export const brandName = (id: string) => library.brands[id]?.name ?? id;
/** Build-time lookup; the data check above guarantees every fault's appliance exists. */
export function applianceInfo(id: string) {
  const info = library.appliances[id];
  if (!info) throw new Error(`fault-codes.json: unknown appliance "${id}"`);
  return info;
}

export const faultPath = (f: Pick<FaultEntry, "brand" | "appliance" | "slug">) =>
  `/fault-codes/${f.brand}/${f.appliance}/${f.slug}/`;
export const brandPath = (brand: string) => `/fault-codes/${brand}/`;
export const appliancePath = (brand: string, appliance: string) =>
  `/fault-codes/${brand}/${appliance}/`;

/** "SMEG dishwasher E5" or "SMEG dishwasher not draining". */
export function faultName(f: FaultEntry): string {
  const a = applianceInfo(f.appliance)?.name ?? f.appliance;
  return f.code
    ? `${brandName(f.brand)} ${a} ${f.code}`
    : `${brandName(f.brand)} ${a} ${f.symptom}`;
}

/** Plain words for the repair-or-part guide. */
export const FIX_TEXT: Record<Fix, string> = {
  repair: "Usually fixed on the visit, without a new part.",
  part: "Often needs a new part. We quote before fitting it.",
  either:
    "Could be a simple repair or a new part. The technician tells you which, and quotes first.",
};

/** Codes match however they're typed: "e 05", "Er05", "E5" all become "e5". */
export function normaliseCode(raw: string): string {
  const s = raw
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .replace(/^er(?=\d)/, "e");
  return s.replace(/^([a-z]+)0+(\d)/, "$1$2");
}

/** The booking link for a fault: the /book/ form, filled in, marked as coming from the fault finder. */
export function faultBookHref(opts: { booking: string; brand?: string; note: string }): string {
  const q = new URLSearchParams({
    appliance: opts.booking,
    note: opts.note,
    source: "fault-finder",
  });
  if (opts.brand) q.set("brand", opts.brand);
  return `/book/?${q.toString()}`;
}

/** The WhatsApp message for a fault, so the office doesn't have to ask again. */
export function faultWhatsappText(opts: {
  appliance: string;
  brand?: string;
  fault: string;
}): string {
  const brand = opts.brand && !/not sure/i.test(opts.brand) ? `${opts.brand} ` : "";
  return `Hi ${business.tradingName}, I'd like to book a technician. My ${brand}${opts.appliance.toLowerCase()}: ${opts.fault}. (From the fault finder)`;
}

/** Brands offered in step 2: SMEG first, then the brands the business lists, then "Other / not sure". */
export function finderBrands(): string[] {
  return ["SMEG", ...business.brandsServiced, "Other / not sure"];
}
