/**
 * POPIA consent wording for every form (issue #34). The version goes into each lead with the time the
 * person ticked the box, so a record shows exactly which words they agreed to. Change the version
 * whenever the wording changes. Wording follows the template in the marketing action plan; a lawyer
 * should confirm it before launch.
 */
import { business } from "./business";

export const CONSENT_VERSION = "2026-12-11";

/** Required: lets us use the details to answer this request. */
export const privacyConsent = {
  before: "I agree that you may use these details to contact me about this request, as the",
  link: "privacy notice",
  after: "explains.",
  error: "Tick this box so we can contact you about your request.",
};

/** Optional and unticked: electronic direct marketing under POPIA s69. */
export const marketingConsent = {
  legend: "Service reminders and offers (optional)",
  text: `Yes, ${business.legalName} may send me appliance service reminders, maintenance tips and offers on its own repair, cleaning and service visits by:`,
  channels: ["WhatsApp", "SMS", "Email", "Phone"],
  optOut: `I can opt out at any time by replying STOP to a message, or by emailing ${business.email}.`,
};
