import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Files starting with "_" (e.g. _README.md) are ignored by every collection.
const md = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: "**/[!_]*.md" });

/** Service pages (#19). One Markdown file per service; the body is the page copy. */
const appliances = defineCollection({
  loader: md("appliances"),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().max(155),
    applianceName: z.string(),
    /** The page's H1. Defaults to the title without the business name. */
    heading: z.string().optional(),
    /** "repair" pages show the warranty and repair process; "care" pages show what a visit includes. */
    kind: z.enum(["repair", "care"]).default("repair"),
    /** Plain-language summary that opens the page (who, what, where, cost) — see #54. */
    summary: z.string(),
    smegProductLines: z.array(z.string()).default([]),
    /** Repair pages: faults we fix. Care pages: what a visit includes. */
    commonFaults: z.array(z.string()).default([]),
    /** Only codes supplied by the owner or SMEG service documentation. Never invented. */
    faultCodes: z.array(z.object({ code: z.string(), meaning: z.string() })).default([]),
    heroImage: z.string().optional(),
    faqTags: z.array(z.string()).default([]),
    /** Suburb file names (ids) from src/content/suburbs. */
    relatedSuburbs: z.array(z.string()).default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

/** Areas we serve (#20). Individual suburb pages publish only with real local content. */
const suburbs = defineCollection({
  loader: md("suburbs"),
  schema: z.object({
    name: z.string(),
    region: z.enum([
      "Atlantic Seaboard",
      "Constantia & surrounds",
      "Southern Suburbs",
      "City Bowl",
      "Northern Suburbs",
      "West Coast",
      "Helderberg",
      "Deep South",
      "Winelands",
    ]),
    /** One line for cards and the areas hub. */
    summary: z.string(),
    /** Real places in or beside the suburb. Facts only. */
    landmarks: z.array(z.string()).default([]),
    /** Typical homes and streets, as they affect a visit. */
    homes: z.string().optional(),
    /** Practical notes for visits, e.g. access, parking, gates. */
    visitNotes: z.array(z.string()).default([]),
    neighbours: z.array(z.string()).default([]),
    /**
     * Completed jobs in this suburb since 2023, from Bigin ("Closed Job Complete").
     * Shown on the page only from MIN_JOBS_TO_SHOW upwards. Owner confirms before publishing.
     */
    jobsCompleted: z.number().int().nonnegative().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

/** FAQs (#22). The question is in frontmatter; the Markdown body is the answer. */
const faqs = defineCollection({
  loader: md("faqs"),
  schema: z.object({
    question: z.string(),
    topic: z.enum(["booking", "pricing", "warranty", "smeg", "parts", "areas", "services"]),
    /** Extra tags used to pull FAQs onto other pages, e.g. an appliance slug. */
    tags: z.array(z.string()).default([]),
    order: z.number().default(100),
    /** Draft FAQs are not published. Used for answers that wait on an owner decision. */
    draft: z.boolean().default(false),
  }),
});

/** Other brands serviced (#21). Only brands the owner confirms. */
const brands = defineCollection({
  loader: md("brands"),
  schema: z.object({
    name: z.string(),
    /** True only for brands with a written authorisation (SMEG). */
    authorised: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { appliances, suburbs, faqs, brands };
