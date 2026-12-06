/**
 * The monthly care plans, shared by /appliance-care/ and /landlords-and-hosts/.
 * Prices come from business.json (carePricing.plans). A plan pays for scheduled servicing:
 * never describe it as cover, protection, insurance or a warranty.
 */
import { business, zar } from "./business";

const plans = business.carePricing.plans;

export const carePlans = [
  {
    id: "essentials",
    name: "Essentials",
    blurb: "For flats and smaller homes.",
    items: [
      "1 service visit a year, for up to 2 appliances",
      "A written condition report after each visit",
      "We remind you when a visit is due",
      "10% off repairs",
    ],
    price: plans.essentials,
    featured: false,
  },
  {
    id: "family",
    name: "Family Home",
    blurb: "For a full kitchen and laundry.",
    items: [
      "2 service visits a year, for up to 5 appliances",
      "A written condition report after each visit",
      "We remind you when a visit is due",
      "Priority booking if something needs repairing",
      "15% off repairs",
    ],
    price: plans.family,
    featured: true,
  },
  {
    id: "landlord",
    name: "Landlord and Airbnb",
    blurb: "For rentals and holiday lets.",
    items: [
      "Service visits timed around guest or tenant changeovers",
      "Several properties on one plan",
      "A photo condition report for your records",
      "Priority booking if something needs repairing",
      "A discount on repairs",
    ],
    price: plans.landlord,
    featured: false,
  },
];

/** "from R 105 a month" */
export function planPriceText(price: { monthlyFromZar: number }): string {
  return `from ${zar(price.monthlyFromZar)} a month`;
}

/** How a plan works, in three steps. */
export const planSteps = [
  { title: "Choose a plan", text: "Based on how many appliances you want looked after." },
  { title: "Pay monthly", text: "One fixed amount each month, so there's no big service bill." },
  {
    title: "We book your visits",
    text: "We contact you when a visit is due and find a time that suits you.",
  },
];

/** What a plan is, and what it is not. Shown with every plan list. */
export const planNote =
  "A care plan pays for scheduled servicing. It is not insurance, an extended warranty or a SMEG warranty. Repairs are quoted first and paid for separately, at the member rate.";
