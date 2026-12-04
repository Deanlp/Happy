/** The yearly care plans, shared by /appliance-care/ and /landlords-and-hosts/. Prices come from business.json. */
import { business } from "./business";

const plans = business.carePricing.plans;

export const carePlans = [
  {
    id: "essentials",
    name: "Essentials",
    blurb: "For smaller homes and flats.",
    items: ["1 visit a year", "Up to 2 appliances", "Health report", "10% off repairs"],
    price: plans.essentials,
    featured: false,
  },
  {
    id: "family",
    name: "Family Home",
    blurb: "The full kitchen and laundry.",
    items: [
      "2 visits a year",
      "Up to 5 appliances",
      "Health report and reminders",
      "15% off repairs",
      "Priority booking",
    ],
    price: plans.family,
    featured: true,
  },
  {
    id: "landlord",
    name: "Landlord and Airbnb",
    blurb: "For rentals and holiday lets.",
    items: [
      "Visits between guests or tenants",
      "Several properties",
      "Photo report for your records",
      "Priority repair call-outs",
      "Repair discount",
      "Priced on portfolio size",
    ],
    price: plans.landlord,
    featured: false,
  },
];
