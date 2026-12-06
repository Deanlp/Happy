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
  carePlans: CarePlans;
}

export interface CarePlan {
  id: string;
  name: string;
  forWho: string;
  monthlyPriceZar: string | number;
  priceUnit?: string;
  repairDiscountPercent: string | number;
  featured: boolean;
  includes: string[];
}

export interface CarePlans {
  billing: string;
  priceIncludesVat: string | boolean;
  termsLine: string;
  plans: CarePlan[];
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

/** "12+" from `foundedYear`, or the placeholder text while the year has not been supplied. */
export function yearsInBusiness(now: Date = new Date()): string {
  const year = Number(business.foundedYear);
  if (!Number.isInteger(year) || year < 1900 || year > now.getFullYear()) {
    return String(business.foundedYear);
  }
  return `${now.getFullYear() - year}+`;
}

/** "R 1 250" for a supplied amount, or null while the owner has not set it. */
export function formatZar(value: string | number): string | null {
  if (isPlaceholder(value)) return null;
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return null;
  return `R ${Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ")}`;
}
