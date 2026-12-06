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
  carePricing: CarePricing;
  guaranteeMonths: string | number;
  foundedYear: string | number;
  technicianCount: string | number;
  smeg: { authorisedSince: string; authLabel: string; logoApproved: boolean };
  /** Brands named on the site, only as out-of-warranty repairs (owner, 5 Dec 2026). Never as authorised. */
  brandsServiced: string[];
  /** We repair every brand once the manufacturer's warranty has ended (owner, 5 Dec 2026). */
  allBrandsOutOfWarranty: boolean;
  informationOfficer: { name: string; email: string };
  googleBusinessProfileUrl: string;
  surgeReport: { feeZar: string | number; turnaround: string };
  referral: { friendRewardZar: string | number; referrerRewardZar: string | number };
  sameAs: string[];
}

export interface CareServicePrice {
  fromZar: number;
  time: string;
  note: string;
  extra?: { label: string; minZar: number; maxZar: number };
}

export interface CarePricing {
  services: Record<"oven" | "dishwasher" | "washer" | "dryer", CareServicePrice>;
  plans: Record<
    "essentials" | "family" | "landlord",
    { monthlyFromZar: number; yearlyFromZar: number; note?: string }
  >;
  notes: string[];
}

export const business: Business = data;

/** Rand amount in house style: "R 850", "R 1,250". */
export function zar(amount: number): string {
  return `R ${amount.toLocaleString("en-US")}`;
}

/** The call-out fee, e.g. "R 700". Empty while the fee is a placeholder. */
export function callOutFeeText(): string {
  const { amountZar } = business.callOutFee;
  return isPlaceholder(amountZar) ? "" : zar(Number(amountZar));
}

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

/** True once the owner has said the business is not VAT-registered (vatNumber is an empty string). */
export function notVatRegistered(): boolean {
  return business.vatNumber === "";
}

/**
 * The approved SMEG wording (issue #2) for use inside a sentence: "authorised by Smeg South Africa".
 * Empty while the wording has not been supplied.
 */
export function smegAuthPhrase(): string {
  const label = business.smeg.authLabel;
  if (isPlaceholder(label)) return "";
  return label.charAt(0).toLowerCase() + label.slice(1);
}

/** "As well as SMEG, we repair all other major brands once they're out of warranty." Empty if not confirmed. */
export function allBrandsLine(): string {
  return business.allBrandsOutOfWarranty
    ? "As well as SMEG, we repair all other major brands once they're out of warranty."
    : "";
}
