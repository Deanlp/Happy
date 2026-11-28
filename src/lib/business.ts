import data from "../data/business.json";

/** Matches an owner-supplied value that has not been filled in yet, e.g. "{{CALL_OUT_FEE_ZAR}}". */
export const PLACEHOLDER_PATTERN = /\{\{[^}]+\}\}/;

export function isPlaceholder(value: unknown): boolean {
  return typeof value === "string" && PLACEHOLDER_PATTERN.test(value);
}

export interface OpeningHours {
  days: string;
  opens: string;
  closes: string;
}

export interface Business {
  legalName: string;
  tradingName: string;
  registrationNumber: string;
  vatNumber: string;
  phone: { display: string; e164: string };
  whatsapp: { display: string; e164: string };
  email: string;
  address: {
    serviceAreaOnly: string | boolean;
    streetAddress: string;
    suburb: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  hours: OpeningHours[];
  callOutFee: {
    amountZar: string | number;
    includesVat: string | boolean;
    deductedFromRepair: string | boolean;
  };
  guaranteeMonths: string | number;
  foundedYear: string | number;
  technicianCount: string | number;
  smeg: { authorisedSince: string; authLabel: string; logoApproved: boolean };
  brandsServiced: string[];
  informationOfficer: { name: string; email: string };
  googleBusinessProfileUrl: string;
  sameAs: string[];
}

export const business: Business = data;

/** `tel:` link in international format, e.g. tel:+27211234567. */
export function telHref(): string {
  return `tel:${business.phone.e164}`;
}

/** wa.me link (digits only, no "+"), optionally with a prefilled message. */
export function whatsappHref(message?: string): string {
  const number = whatsappNumber();
  return message
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${number}`;
}

/** wa.me number only, for client-side scripts that build their own message. */
export function whatsappNumber(): string {
  const raw = business.whatsapp.e164;
  // Keep a placeholder intact so the production guard still sees it in the built HTML.
  return isPlaceholder(raw) ? raw : raw.replace(/\D/g, "");
}

export function mailHref(): string {
  return `mailto:${business.email}`;
}

/** "Mon to Fri 08:00 to 17:00, Sat 08:00 to 12:00" */
export function hoursText(): string {
  return business.hours.map((h) => `${h.days} ${h.opens} to ${h.closes}`).join(", ");
}

/** Legal disclosure line required when trading under a name other than the registered one. */
export function tradingAsLine(): string {
  return `${business.tradingName} is a trading name of ${business.legalName}`;
}

/** Prefilled WhatsApp text that carries the page context, e.g. "Hi Happy Appliances, I need help with my oven in Claremont." */
export function whatsappMessage(ctx: { appliance?: string; suburb?: string } = {}): string {
  const what = ctx.appliance ? `my ${ctx.appliance}` : "an appliance";
  const where = ctx.suburb ? ` in ${ctx.suburb}` : "";
  return `Hi ${business.tradingName}, I need help with ${what}${where}.`;
}
