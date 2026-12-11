/**
 * Website form leads into Bigin (owner, 11 Dec 2026: "Can you integrate with bigin?").
 *
 * POST /api/lead with the booking form's fields as JSON. The Worker swaps a Zoho refresh token for an
 * access token, finds or creates the Contact by mobile number, then creates a record in the Job
 * Pipeline. Credentials live only in Worker secrets (ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET,
 * ZOHO_REFRESH_TOKEN), never in the browser. Until they are set, the endpoint answers 503 and the
 * form falls back to WhatsApp, as before.
 */

export interface LeadEnv {
  ZOHO_CLIENT_ID?: string;
  ZOHO_CLIENT_SECRET?: string;
  ZOHO_REFRESH_TOKEN?: string;
  /** Where the Zoho account signs in, e.g. https://accounts.zoho.com (see README). */
  ZOHO_ACCOUNTS_URL?: string;
  BIGIN_PIPELINE_ID?: string;
  BIGIN_PIPELINE_NAME?: string;
  BIGIN_SUB_PIPELINE?: string;
  BIGIN_STAGE?: string;
  BIGIN_TAG?: string;
}

export interface Lead {
  name: string;
  phone: string;
  suburb: string;
  /** "appliance" or "service" form, and the option the visitor picked. */
  topic: string;
  choice: string;
  note: string;
  source: string;
  page: string;
  consentVersion: string;
  consentAt: string;
  marketing: string[];
}

type Fetch = typeof fetch;

const MAX_BODY = 10_000;
/** Text only, control characters (line breaks included) turned into spaces, trimmed and capped. */
const clean = (v: unknown, max = 500) =>
  typeof v === "string"
    ? [...v]
        .map((c) => (c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127 ? " " : c))
        .join("")
        .trim()
        .slice(0, max)
    : "";
/** Like clean, but keeps line breaks (for the notes box). */
const cleanText = (v: unknown, max: number) =>
  typeof v === "string"
    ? v
        .split(/\r?\n/)
        .map((l) => clean(l, max))
        .join("\n")
        .trim()
        .slice(0, max)
    : "";

/** South African numbers in +27 format (owner's Bigin rule); others kept as typed, digits and + only. */
export function normalisePhone(raw: string): string {
  const s = raw.replace(/[^\d+]/g, "");
  if (/^0\d{9}$/.test(s)) return `+27${s.slice(1)}`;
  if (/^27\d{9}$/.test(s)) return `+${s}`;
  if (/^\+27\d{9}$/.test(s)) return s;
  return s;
}

/** Validates and tidies the posted JSON. Returns a reason string when it can't be used. */
export function parseLead(body: unknown): Lead | string {
  if (!body || typeof body !== "object") return "bad_body";
  const b = body as Record<string, unknown>;
  if (clean(b.website)) return "spam"; // honeypot field, hidden from people
  if (b.privacy_consent !== true) return "no_consent";
  const lead: Lead = {
    name: clean(b.name, 120),
    phone: normalisePhone(clean(b.phone, 40)),
    suburb: clean(b.suburb, 120),
    topic: clean(b.topic, 20),
    choice: clean(b.choice, 120),
    note: cleanText(b.note, 2000),
    source: clean(b.source, 60),
    page: clean(b.page, 300),
    consentVersion: clean(b.consent_version, 20),
    consentAt: clean(b.consent_at, 40),
    marketing: Array.isArray(b.marketing)
      ? b.marketing
          .map((m) => clean(m, 20))
          .filter((m) => ["WhatsApp", "SMS", "Email", "Phone"].includes(m))
      : [],
  };
  if (!lead.name || !lead.suburb || !lead.choice) return "missing_field";
  if (lead.phone.replace(/\D/g, "").length < 9) return "bad_phone";
  return lead;
}

/** Bigin's appliance "Type" picklist. Ovens, stoves and hobs stay blank: gas or electric isn't known. */
export function applianceType(choice: string): string | undefined {
  const c = choice.toLowerCase();
  const map: [RegExp, string][] = [
    [/dishwasher/, "Dishwasher"],
    [/tumble|dryer/, "Tumble Dryer"],
    [/washing|washer/, "Washing Machine"],
    [/microwave/, "Microwave"],
    [/fridge|freezer/, "Fridge / Freezer"],
    [/extractor/, "Extractor Fan"],
    [/coffee/, "Coffee Machine"],
  ];
  return map.find(([re]) => re.test(c))?.[1];
}

/** Today in Cape Town, as Bigin's date format. */
export function todaySast(now = new Date()): string {
  return new Date(now.getTime() + 2 * 3600_000).toISOString().slice(0, 10);
}

export function describe(lead: Lead): string {
  const at = lead.consentAt || new Date().toISOString();
  return [
    `Website ${lead.topic === "service" ? "service" : "repair"} request`,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Suburb: ${lead.suburb}`,
    `${lead.topic === "service" ? "Service" : "Appliance"}: ${lead.choice}`,
    lead.note && `Notes: ${lead.note}`,
    "",
    `Privacy notice agreed: yes (wording ${lead.consentVersion}, ${at})`,
    `Reminders and offers: ${lead.marketing.length ? `yes, by ${lead.marketing.join(", ")} (wording ${lead.consentVersion}, ${at})` : "no"}`,
    lead.source && `Source: ${lead.source}`,
    lead.page && `Page: ${lead.page}`,
  ]
    .filter((l) => l !== "")
    .join("\n")
    .replace(/\n\n+/g, "\n\n");
}

async function zohoToken(env: LeadEnv, f: Fetch): Promise<{ token: string; api: string }> {
  const accounts = (env.ZOHO_ACCOUNTS_URL || "https://accounts.zoho.com").replace(/\/$/, "");
  const q = new URLSearchParams({
    refresh_token: env.ZOHO_REFRESH_TOKEN ?? "",
    client_id: env.ZOHO_CLIENT_ID ?? "",
    client_secret: env.ZOHO_CLIENT_SECRET ?? "",
    grant_type: "refresh_token",
  });
  const r = await f(`${accounts}/oauth/v2/token`, { method: "POST", body: q });
  const j = (await r.json().catch(() => ({}))) as { access_token?: string; api_domain?: string };
  if (!r.ok || !j.access_token) throw new Error(`zoho_token_${r.status}`);
  return {
    token: j.access_token,
    api: (j.api_domain || "https://www.zohoapis.com").replace(/\/$/, ""),
  };
}

type BiginResult = { data?: { code?: string; details?: { id?: string }; message?: string }[] };

async function bigin(
  f: Fetch,
  auth: { token: string; api: string },
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  return f(`${auth.api}/bigin/v2/${path}`, {
    ...init,
    headers: {
      Authorization: `Zoho-oauthtoken ${auth.token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
}

async function createOne(
  f: Fetch,
  auth: { token: string; api: string },
  module: string,
  record: Record<string, unknown>,
): Promise<string> {
  const r = await bigin(f, auth, module, {
    method: "POST",
    body: JSON.stringify({ data: [record] }),
  });
  const j = (await r.json().catch(() => ({}))) as BiginResult;
  const row = j.data?.[0];
  if (!r.ok || row?.code !== "SUCCESS" || !row.details?.id)
    throw new Error(`bigin_${module}_${r.status}_${row?.code ?? ""}`);
  return row.details.id;
}

/** Finds the Contact by mobile number, or creates one. */
async function contactId(f: Fetch, auth: { token: string; api: string }, lead: Lead) {
  const r = await bigin(f, auth, `Contacts/search?phone=${encodeURIComponent(lead.phone)}`);
  if (r.status === 200) {
    const j = (await r.json().catch(() => ({}))) as { data?: { id?: string }[] };
    const id = j.data?.[0]?.id;
    if (id) return id;
  }
  const parts = lead.name.split(/\s+/).filter(Boolean);
  const last = parts.length > 1 ? parts[parts.length - 1] : lead.name;
  const first = parts.length > 1 ? parts.slice(0, -1).join(" ") : undefined;
  return createOne(f, auth, "Contacts", {
    ...(first ? { First_Name: first } : {}),
    Last_Name: last,
    Mobile: lead.phone,
    Description: `First contact through the website (${lead.source || "form"}).`,
  });
}

export function isConfigured(env: LeadEnv): boolean {
  return Boolean(env.ZOHO_CLIENT_ID && env.ZOHO_CLIENT_SECRET && env.ZOHO_REFRESH_TOKEN);
}

/** Saves the lead in Bigin and returns the new pipeline record's id. */
export async function saveLead(lead: Lead, env: LeadEnv, f: Fetch = fetch): Promise<string> {
  const auth = await zohoToken(env, f);
  const contact = await contactId(f, auth, lead);
  const type = applianceType(lead.choice);
  return createOne(f, auth, "Pipelines", {
    Deal_Name: `Website: ${lead.choice}, ${lead.suburb} (${lead.name})`.slice(0, 120),
    Contact_Name: { id: contact },
    Pipeline: {
      id: env.BIGIN_PIPELINE_ID || "5699932000000091023",
      name: env.BIGIN_PIPELINE_NAME || "Job Pipeline",
    },
    Sub_Pipeline: env.BIGIN_SUB_PIPELINE || "Sales Pipeline Standard",
    Stage: env.BIGIN_STAGE || "Ready for scheduling",
    Closing_Date: todaySast(),
    Description: describe(lead),
    ...(type ? { Type: type } : {}),
    ...(env.BIGIN_TAG ? { Tag: [{ name: env.BIGIN_TAG }] } : {}),
  });
}

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

export async function handleLead(
  request: Request,
  env: LeadEnv,
  f: Fetch = fetch,
): Promise<Response> {
  // The form asks this first, so it can go straight to WhatsApp while Bigin isn't set up.
  if (request.method === "GET") return json(200, { ready: isConfigured(env) });
  if (request.method !== "POST") return json(405, { ok: false, reason: "method" });
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin)
    return json(403, { ok: false, reason: "origin" });
  if (!isConfigured(env)) return json(503, { ok: false, reason: "not_configured" });
  const text = await request.text();
  if (text.length > MAX_BODY) return json(413, { ok: false, reason: "too_large" });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json(400, { ok: false, reason: "bad_json" });
  }
  const lead = parseLead(body);
  if (lead === "spam") return json(200, { ok: true });
  if (typeof lead === "string") return json(400, { ok: false, reason: lead });
  try {
    await saveLead(lead, env, f);
    return json(200, { ok: true });
  } catch (err) {
    // Logged for Workers Logs; the visitor gets the WhatsApp fallback. No personal details in the log.
    console.error("lead_failed", err instanceof Error ? err.message : "unknown");
    return json(502, { ok: false, reason: "crm" });
  }
}
