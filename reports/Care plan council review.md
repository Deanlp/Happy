---
type: review
area: business/website
status: on-hold
date: 2026-12-06
tags: [care-plans, pricing, compliance, website]
---

# Care plan council review: monthly subscription

> [!note] On hold, 7 Dec 2026
> The owner dropped the care plans from the website and now offers a one-off cleaning and service visit. A monthly subscription is being reworked; this review is kept as input for that.

The care plans on the homepage (`/#plans`) were reviewed by a five-seat council, each seat reading the section as a different stakeholder would. The owner's brief: make the messaging clearer and move the plans to a **monthly subscription**. This note records what each seat found, what was changed on the site, and what the owner still has to decide before prices go live.

## What changed on the site

The plans live on `/appliance-care/#plans` and `/landlords-and-hosts/`, from `src/lib/care.ts` and `carePricing.plans` in `src/data/business.json`.

| Before | After |
|---|---|
| "Yearly care plans", priced R 1 250 / R 2 100 / R 2 400 **a year** | "Monthly care plans", priced **R 105 / R 175 / R 200 a month** (the yearly price ÷ 12, rounded up; owner to confirm) |
| No explanation of how a plan works | Three steps: choose a plan, pay monthly, we book your visits |
| "Health report" (jargon) | "A written condition report after each visit" |
| "1 visit a year" and "Up to 2 appliances" as separate lines | "1 service visit a year, for up to 2 appliances" |
| "Ask about Essentials" scrolled to the form | "Join Essentials" opens WhatsApp with the plan name filled in |
| Nothing saying what a plan is not | Small print on both pages: not insurance, an extended warranty or a SMEG warranty; repairs quoted first and paid separately at the member rate |
| FAQ "Care plans can be paid yearly upfront" | "Care plans are paid monthly", plus "Is a care plan insurance?" |
| Menu "Deep cleans and yearly plans, from R 850" | "Deep cleans from R 850, and monthly care plans" |

## The council

### 1. Customer (Cape Town homeowner, owns a SMEG range)

The old section did not answer the three questions a buyer asks: *what do I get, what does it cost, and what happens if something breaks?* "Set it and forget it" sounded nice but was empty. "Health report" read as medical. A yearly price sat badly next to the household budget; a monthly figure is easier to say yes to, and matches how people already pay for gym, DStv and medical aid.

**Still missing:** a price. "Price on request" on a subscription costs conversions, because people treat it as "expensive". Publish prices as soon as the lawyer has seen the terms.

### 2. Legal and compliance (CPA, insurance boundary, POPIA)

- **Insurance boundary.** "The full kitchen and laundry, covered" was the riskiest line on the old card, because selling breakdown *cover* for a regular fee looks like short-term insurance (FSCA territory). It is gone. The new small print says outright that a plan is not insurance or a warranty, and that repairs are quoted and paid separately. Keep the words "cover", "covered" and "protection" out of all plan copy, WhatsApp scripts and ads.
- **CPA s14 (fixed-term agreements).** A month-to-month plan with no minimum term largely sits outside s14. A 12-month minimum brings in s14: 24-month cap, cancellation on 20 business days' notice with only a "reasonable" penalty, and a renewal notice 40 to 80 business days before expiry (from the statute, not yet verified by a lawyer). **Recommendation:** month to month, no minimum term. Use the visit timing below to handle early cancellers rather than a lock-in.
- **CPA s48 / s51.** Whatever the terms are, they must be in plain language and shown before sign-up. The `termsLine` placeholder exists for that one sentence, with full terms on `/terms/`.
- **Debit orders.** New debit order mandates in South Africa go through DebiCheck (the customer approves on their banking app). Card-recurring through a payment provider avoids that step. Either way, the mandate wording and the right to cancel must be clear.
- **POPIA.** Visit reminders to members are service messages, not marketing. Upsell offers to members are marketing and need the consent box or the existing-customer exception.
- **Rule in this repo:** a "member rate" is shown until the owner sets a percentage. Check that the SMEG authorisation agreement allows a discount on SMEG genuine parts before publishing a figure.

### 3. Finance (unit economics, cash flow)

Monthly billing changes the risk profile:

- **Front-loading risk.** If the included visit can be booked in month 1, a customer can pay one month, take a deep clean worth R 1 000+, and cancel. This is the biggest money leak in a monthly plan. Pick one of these:
  1. **Visits unlock over time** (recommended): repair perks start straight away; the first service visit is booked after the third monthly payment. Simple, no lock-in, no s14 problem.
  2. **Pay the difference if you leave early**: cancelling within 12 months of a visit means paying the standard price of the visit less what was paid. Workable, but must be written carefully and is harder to explain.
  3. **12-month minimum term**: cleanest for cash flow, but brings in s14 and puts people off.
- **Price build.** Price each plan from the standalone price of its visits over 12 months, discounted 10% to 20%, then divide by 12. Round to a clean number (R 149, R 249, not R 163.33). Check margin after the repair discount on SMEG parts.
- **Failed payments.** Budget for 3% to 8% of monthly collections bouncing or being disputed (no local benchmark found; treat as an assumption). Decide the rule now: for example, perks pause after one missed payment and the plan ends after two.
- **VAT.** If the company is VAT-registered, prices on the site must include VAT. Set `priceIncludesVat` in `business.json`.
- **SARS.** Monthly fees are earned as each month's service obligation runs, so a recurring invoice per month in Zoho Books is the cleanest record.

### 4. Operations (scheduling, systems)

- Two visits a year per Family Home member, clustered by suburb, keep fuel costs down. Book plan visits in quiet months (April to May, September) where possible.
- Billing: Zoho Books recurring invoices with a card payment link, or a payment provider's subscription product for automatic card billing. Avoid manual EFT for subscriptions; it fails silently.
- Bigin needs a "Plan member" tag, plan type, start date, next visit due, and payment status, so technicians see member status on the job card.
- The technician sells the plan at the repair visit. "Join Family Home" via WhatsApp means the customer can sign up from their phone before the technician leaves.

### 5. SMEG relationship

- Nothing in the plan copy implies SMEG backs or runs the plan. Keep it that way: no SMEG name or logo near the plans.
- Ask SMEG South Africa whether the authorisation agreement restricts selling own-brand service plans on SMEG appliances, or discounting SMEG parts and labour. If it does, the member rate on SMEG repairs may need to be labour only.
- A plan visit must never be described as warranty work on an appliance still under SMEG warranty.

## Owner decisions before prices go live

- [ ] Confirm the monthly prices (`carePricing.plans.*.monthlyFromZar`): R 105, R 175, R 200. Many subscriptions price monthly slightly above yearly ÷ 12
- [ ] Keep 10% / 15% off repairs only if SMEG parts margins and the agreement allow it (`src/lib/care.ts`)
- [ ] Early-cancel rule: visits unlock after 3 payments (recommended), pay the difference, or 12-month minimum
- [ ] One-line terms for the plan cards, e.g. "Month to month. Cancel any time before your next payment. Your first service visit is booked after your third payment."
- [ ] Confirm plan contents: 1 visit / 2 appliances, 2 visits / 5 appliances, and how the Landlord plan is priced
- [ ] Payment method: card recurring via a provider, or DebiCheck debit order
- [ ] Missed-payment rule
- [ ] Lawyer reviews plan terms (insurance boundary, CPA s14/s48) in the session already planned in the marketing action plan
- [ ] Ask SMEG SA about own-brand plans and parts discounts

## Likely questions

- **Customers:** "What if it breaks between visits?" Answer: you get priority booking and the member rate, and we quote first. It is not insurance.
- **Customers:** "Can I cancel?" The terms line must answer this on the card, not in the small print of a PDF.
- **SMEG:** "Are you selling an extended warranty on our products?" No: it is a servicing plan.
- **SARS / accountant:** recurring monthly invoices, VAT on each.
