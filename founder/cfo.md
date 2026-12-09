---
type: finance
area: business/strategy
date: 2026-12-09
source: founder-cfo skill; Zoho Books (live, read only) for Dec 2025 to Nov 2026
status: incomplete (fixed costs and parts cost need the owner)
tags: [founder-pack, cfo, unit-economics]
---

# CFO: Happy Appliances

**Status: incomplete.** Revenue comes from Zoho Books and is real. Costs are not complete enough in Zoho Books to compute a margin, break-even or profit, so the pack's `unit_economics.py` tool has **not** been run. It refuses to guess a missing input, and so does this note. The figures still needed are listed at the end.

All amounts are rand. Invoices are zero-rated (the business is treated as not VAT-registered on each invoice), so invoice totals are revenue. Not financial, tax or legal advice: have your accountant check the structure, payroll and tax before acting.

## Revenue: the last 12 months (Zoho Books invoices by invoice date)

| Month | Invoices | Invoiced | Per invoice | Unpaid now |
|---|---|---|---|---|
| Dec 2025 | 162 | R 221 640 | R 1 368 | R 565 |
| Jan 2026 | 171 | R 242 853 | R 1 420 | R 21 452 |
| Feb 2026 | 145 | R 243 824 | R 1 682 | R 745 |
| Mar 2026 | 132 | R 207 928 | R 1 575 | R 0 |
| Apr 2026 | 85 | R 127 689 | R 1 502 | R 5 612 |
| May 2026 | 137 | R 186 445 | R 1 361 | R 6 468 |
| Jun 2026 | 101 | R 176 512 | R 1 748 | R 3 188 |
| Jul 2026 | 140 | R 200 000 | R 1 429 | R 30 367 |
| Aug 2026 | 85 | R 133 512 | R 1 571 | R 1 702 |
| Sep 2026 | 125 | R 162 365 | R 1 299 | R 5 916 |
| Oct 2026 | 115 | R 162 740 | R 1 415 | R 4 567 |
| Nov 2026 | 99 | R 151 008 | R 1 525 | R 16 699 |
| **12 months** | **1 497** | **R 2 216 516** | **R 1 481** | **R 97 281** |

The figures include 4 draft invoices worth R 7 838. There are no void invoices.

**What the numbers say:**

- **The seasonal swing is large.** December to March averaged **R 229 000 a month**. April to November averaged **R 162 500 a month**, about 29% lower. The marketing plan's December to February peak shows up in the books.
- **November 2026 (R 151 008) was 32% below December 2025 (R 221 640).** If December 2026 doesn't recover to last year's level, that is the first sign the base is shrinking rather than just seasonal. Compare December 2026 against December 2025 as soon as the month closes.
- **150 invoices were exactly R 700**, worth R 105 000, or 10% of invoices. These are most likely call-out-only visits where the customer didn't go ahead with the repair. *This is an inference; confirm it in Bigin.* Without them, the average repair invoice is **R 1 568**.
- **R 97 281 was still unpaid** on these invoices on 9 Dec 2026, 4.4% of the year's invoicing. R 30 367 of it dates from July and R 21 452 from January, so collect those first.
- **One invoice can be one job, or one job can have two invoices** (the call-out, then the repair). Treat invoices as a ceiling on job count, not the job count.

## Costs: what Zoho Books shows, and why it can't be used yet

Expense account balances for **1 Jan to 9 Dec 2026**:

| Account | 2026 to date |
|---|---|
| Cost of goods sold (parts) | R 279 677 |
| Fuel / mileage | R 47 197 |
| Salaries and wages | R 34 829 |
| Consultant | R 4 900 |
| Meals and entertainment | R 2 811 |
| IT and internet | R 2 036 |
| Office supplies | R 1 881 |
| Repairs and maintenance | R 1 371 |
| Uncategorised | R 1 056 |
| Automobile | R 552 |
| Travel | R 66 |
| Rent, advertising, insurance, telephone, bank fees | R 0 |

On R 1 994 876 invoiced from January to November, **parts were 14% of revenue**. That is plausible for labour-heavy repair work. But it may also mean SMEG parts or some supplier bills are not captured in Zoho Books, so check it.

**Salaries of R 34 829 for the year cannot be the full payroll** for a business invoicing about R 2 million with an office team (invoices are created by at least two staff) and technicians. Payroll, vehicles, insurance, phones and rent are clearly paid and recorded somewhere else, or not recorded. **No margin, break-even or profit figure is given here until they are added.** Putting a number on it now would be a guess.

## What the CFO tool needs from you (`numbers.json`)

| Input | What to give | Why |
|---|---|---|
| Monthly payroll | Every salary, wage and owner draw, plus UIF and SDL, per month | The biggest fixed cost; decides the break-even |
| Vehicles | Instalments, insurance, tracking, services, per vehicle per month (fuel is in Books) | Second biggest fixed cost for a mobile trade |
| Other fixed costs | Premises if any, phones, software (Zoho, Bigin, website), insurance (public liability), accountant | Completes the monthly fixed cost |
| Parts cost check | Are all SMEG and supplier parts invoices in Zoho Books? | Confirms the 14% parts share |
| SMEG warranty pay | What SMEG pays per warranty ticket, and how it is paid (invoice to SMEG? credit note?) | Splits SMEG work from direct work |
| Jobs | Completed jobs per month from Bigin, or confirmation that one invoice ≈ one job | Turns revenue into "per job" economics |
| Capacity | Technicians, and the most jobs each can do in a day | Tests whether break-even fits capacity |

Once these are in, the tool reports the contribution per job, monthly break-even in jobs a day, the margin, the year month by month, and what happens if prices fall 10%, volume falls 20% or costs rise 15%.

## Flags found in the books (act on these whatever the CFO result)

1. **VAT status is inconsistent.** The Zoho Books organisation is set as *tax registered*, but invoices are issued as *zero-rated* to customers marked "VAT not registered", and the website shows the call-out "excl. VAT" while `business.json` says the business is not VAT-registered. A non-vendor should not issue zero-rated tax lines. Your accountant should confirm the VAT position this month. The 12 months to Nov 2026 invoiced **R 2.2 million**. The compulsory VAT registration threshold has long been R 1 million of taxable supplies in 12 months, so check this urgently. *(The threshold is from general knowledge of the VAT Act s23, and there have been proposals to raise it. Your accountant must confirm the threshold in force and the business's position.)*
2. **The terms on every invoice need a lawyer's review.** They say electronic parts are covered "only if there is a reliable surge protector in place", and they limit liability to "the cost of the service provided". Under the CPA, a supplier cannot contract out of the s56/s57 implied warranty on repairs, and s51 voids terms that waive consumer rights. As written, these terms may be unenforceable and contradict the 3-month guarantee the website states. *(From statute, not verified by a lawyer.)*
3. **R 97 281 is unpaid**, including R 30 367 from July 2026 and R 21 452 from January 2026.
4. **Bookkeeping categories:** "Uncategorised" and zero-balance standard accounts (rent, advertising, insurance) suggest costs are not coded consistently. That makes the profit-and-loss statement unreliable for decisions or for SARS.

## The board's money conditions (`board.md`)

- [x] Revenue and average ticket for the last 12 months: **done above.**
- [ ] Margin on parts and labour: blocked on the full cost inputs.
- [ ] SMEG ticket share and pay per ticket: blocked on the owner.
- [ ] Cost to deliver one plan visit: blocked on payroll and vehicle costs.
- [ ] Cost to win a customer: no advertising spend recorded. Measure it from the first ad test.
