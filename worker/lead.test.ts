// Run with: npm test (node's own test runner; no network, Zoho and Bigin are faked).
import assert from "node:assert/strict";
import { test } from "node:test";
import { applianceType, handleLead, normalisePhone, parseLead, type LeadEnv } from "./lead.ts";

const env: LeadEnv = {
  ZOHO_CLIENT_ID: "id",
  ZOHO_CLIENT_SECRET: "secret",
  ZOHO_REFRESH_TOKEN: "refresh",
  BIGIN_TAG: "Website",
};

const body = {
  name: "Thandi van Wyk",
  phone: "082 123 4567",
  suburb: "Constantia",
  topic: "appliance",
  choice: "Dishwasher",
  note: "Not draining.\nSmeg, about 5 years old.",
  website: "",
  source: "website",
  page: "/book/",
  consent_version: "2026-12-11",
  consent_at: "2026-12-11T10:00:00.000Z",
  privacy_consent: true,
  marketing: ["WhatsApp", "Fax"],
};

type Call = { url: string; init?: RequestInit };

/** Fakes Zoho: token, contact search (found or not), contact and pipeline creation. */
function fakeZoho(opts: { contactFound?: boolean; pipelineFails?: boolean } = {}) {
  const calls: Call[] = [];
  const reply = (status: number, j: unknown) =>
    new Response(status === 204 ? null : JSON.stringify(j), { status });
  const f = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, init });
    if (url.endsWith("/oauth/v2/token"))
      return reply(200, { access_token: "tok", api_domain: "https://www.zohoapis.com" });
    if (url.includes("/Contacts/search"))
      return opts.contactFound ? reply(200, { data: [{ id: "c-old" }] }) : reply(204, null);
    if (url.endsWith("/Contacts"))
      return reply(201, { data: [{ code: "SUCCESS", details: { id: "c-new" } }] });
    if (url.endsWith("/Pipelines"))
      return opts.pipelineFails
        ? reply(400, { data: [{ code: "INVALID_DATA", message: "bad" }] })
        : reply(201, { data: [{ code: "SUCCESS", details: { id: "p-1" } }] });
    return reply(404, {});
  }) as typeof fetch;
  return { f, calls };
}

const post = (b: unknown, origin = "https://happyappliances.co.za") =>
  new Request("https://happyappliances.co.za/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify(b),
  });

test("phone numbers go into Bigin in +27 format", () => {
  assert.equal(normalisePhone("082 123 4567"), "+27821234567");
  assert.equal(normalisePhone("27821234567"), "+27821234567");
  assert.equal(normalisePhone("+27 (82) 123-4567"), "+27821234567");
  assert.equal(normalisePhone("+44 7700 900123"), "+447700900123");
});

test("appliance names map to Bigin's Type list", () => {
  assert.equal(applianceType("Washing machine or tumble dryer"), "Tumble Dryer");
  assert.equal(applianceType("Washing machine"), "Washing Machine");
  assert.equal(applianceType("Fridge or freezer"), "Fridge / Freezer");
  assert.equal(applianceType("Oven or stove"), undefined);
});

test("leads without privacy consent, a name or a usable phone are refused", () => {
  assert.equal(parseLead({ ...body, privacy_consent: false }), "no_consent");
  assert.equal(parseLead({ ...body, name: " " }), "missing_field");
  assert.equal(parseLead({ ...body, phone: "123" }), "bad_phone");
  assert.equal(parseLead({ ...body, website: "spam.example" }), "spam");
  const ok = parseLead(body);
  assert.ok(typeof ok !== "string");
  assert.deepEqual(ok.marketing, ["WhatsApp"]);
  assert.equal(ok.note, "Not draining.\nSmeg, about 5 years old.");
});

test("GET says whether Bigin is set up", async () => {
  const r1 = await handleLead(new Request("https://x.test/api/lead"), {});
  assert.deepEqual(await r1.json(), { ready: false });
  const r2 = await handleLead(new Request("https://x.test/api/lead"), env);
  assert.deepEqual(await r2.json(), { ready: true });
});

test("without the secrets the endpoint answers 503 and calls nothing", async () => {
  const { f, calls } = fakeZoho();
  const r = await handleLead(post(body), {}, f);
  assert.equal(r.status, 503);
  assert.equal(calls.length, 0);
});

test("a post from another site is refused", async () => {
  const { f, calls } = fakeZoho();
  const r = await handleLead(post(body, "https://evil.example"), env, f);
  assert.equal(r.status, 403);
  assert.equal(calls.length, 0);
});

test("the honeypot answers ok but saves nothing", async () => {
  const { f, calls } = fakeZoho();
  const r = await handleLead(post({ ...body, website: "x" }), env, f);
  assert.equal(r.status, 200);
  assert.equal(calls.length, 0);
});

test("a new customer gets a Contact and a Job Pipeline record", async () => {
  const { f, calls } = fakeZoho();
  const r = await handleLead(post(body), env, f);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true });
  assert.equal(calls.length, 4);
  assert.match(calls[1].url, /Contacts\/search\?phone=%2B27821234567$/);
  const contact = JSON.parse(String(calls[2].init?.body)).data[0];
  assert.deepEqual(
    { First_Name: contact.First_Name, Last_Name: contact.Last_Name, Mobile: contact.Mobile },
    { First_Name: "Thandi van", Last_Name: "Wyk", Mobile: "+27821234567" },
  );
  const deal = JSON.parse(String(calls[3].init?.body)).data[0];
  assert.equal(deal.Contact_Name.id, "c-new");
  assert.equal(deal.Pipeline.name, "Job Pipeline");
  assert.equal(deal.Sub_Pipeline, "Sales Pipeline Standard");
  assert.equal(deal.Stage, "Ready for scheduling");
  assert.equal(deal.Type, "Dishwasher");
  assert.deepEqual(deal.Tag, [{ name: "Website" }]);
  assert.match(deal.Closing_Date, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(deal.Description, /Privacy notice agreed: yes \(wording 2026-12-11/);
  assert.match(deal.Description, /Reminders and offers: yes, by WhatsApp/);
  assert.equal(
    (calls[3].init?.headers as Record<string, string>).Authorization,
    "Zoho-oauthtoken tok",
  );
});

test("a returning customer is linked to their existing Contact", async () => {
  const { f, calls } = fakeZoho({ contactFound: true });
  const r = await handleLead(post(body), env, f);
  assert.equal(r.status, 200);
  assert.equal(calls.length, 3);
  assert.equal(JSON.parse(String(calls[2].init?.body)).data[0].Contact_Name.id, "c-old");
});

test("when Bigin refuses the record the visitor is told to use WhatsApp", async () => {
  const { f } = fakeZoho({ pipelineFails: true });
  const errors: unknown[] = [];
  const orig = console.error;
  console.error = (...a: unknown[]) => errors.push(a);
  try {
    const r = await handleLead(post(body), env, f);
    assert.equal(r.status, 502);
  } finally {
    console.error = orig;
  }
  assert.equal(errors.length, 1);
  assert.ok(!JSON.stringify(errors).includes("Thandi"), "no personal details in the log");
});
