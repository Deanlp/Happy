---
type: finance
area: business/strategy
date: 2026-12-09
source: founder-cfo skill; Zoho Books (live, read only) for Dec 2025 to Nov 2026; owner's monthly cost figures given 9 Dec 2026
status: run, but not reliable until the bank feed is coded (account overdrawn; 4 009 uncategorised transactions)
tags: [founder-pack, cfo, unit-economics]
---

# CFO: Happy Appliances

All amounts are rand. Revenue and parts come from Zoho Books. Fixed costs are the owner's own monthly figures. The tool's full output is in `cfo-tool-output.md`, with its inputs in `numbers.json`. Not financial, tax or legal advice: have your accountant check the structure, payroll, tax and VAT before acting.

## Update, 9 Dec 2026: the profit figure does not match the bank

The owner confirmed they take **no** salary, so the R 30 000 (R 45 000 now) is the full payroll. On the inputs, that leaves about **R 1.16 million a year** in the company.

The bank says otherwise. In Zoho Books on 9 Dec 2026, the business bank account's feed balance is **−R 86 296 (overdrawn)**, against a ledger balance of −R 95 200. There are **4 009 uncategorised bank transactions**. A business earning R 95 000 a month above its costs, with nobody drawing a salary, should be building cash, not running an overdraft.

So money is leaving the account that this note doesn't know about. Until those 4 009 transactions are coded, the profit, margin and what-if figures below are **not reliable**. They show what the business *would* make if the given costs were the only costs. Likely places for the gap (to check, not conclusions):

- Parts paid for but not recorded as cost of goods sold (the 14% may be too low).
- Wages, casual labour or the plumber paid outside the R 45 000.
- Vehicle, fuel or other costs higher than the round monthly figures.
- Loan or asset repayments, or SARS payments.
- Personal spending through the company account. If so, it is a loan to or from the director, and SARS treats that in specific ways.

**Next step:** have the bookkeeper or accountant code the bank feed for at least the last 3 months, then pull a real profit-and-loss statement from Zoho Books. That one report replaces most of the estimates here. Also ask the accountant how a director who takes no salary from a profitable company should be paid (salary, dividends or a loan account), and how the company's income tax is provided for.


## Update, 9 Dec 2026: parts margin

The owner says parts carry about a **25% margin**, so parts cost about **75% of what the customer pays for them**. (If it is a 25% *markup* instead, cost is 80% of the selling price, which is slightly worse.)

Zoho Books records **R 279 677** of parts cost for Jan to Nov 2026. At a 25% margin, that is only about **R 373 000 of parts sold, 19% of revenue**. That fits only if most invoices are mainly labour and call-outs. The one repair invoice checked (INV-004739) was **82% parts** (R 2 613 parts, R 590 labour). If that is typical, parts cost is under-recorded in Zoho Books, and this is probably a large part of the missing money.

The CFO tool, re-run at a 25% parts margin, for different parts shares of revenue:

| Parts as % of revenue | Parts cost per invoice | Year profit | Margin | Break-even a day | Parts cost missing from Books, per year |
|---|---|---|---|---|---|
| 19% (what Books implies) | R 211 | R 1 150 496 | 52% | 2.3 | about R 11 000 |
| 30% | R 333 | R 967 654 | 44% | 2.5 | about R 194 000 |
| 40% | R 444 | R 801 427 | 36% | 2.8 | about R 360 000 |
| 50% | R 555 | R 635 200 | 29% | 3.1 | about R 526 000 |
| 60% | R 666 | R 468 973 | 21% | 3.5 | about R 692 000 |

Even at 60% parts, the business is profitable on these inputs. **Parts alone probably don't explain an overdraft**, but they could explain several hundred thousand rand of it. The bank feed coding remains the real answer.

**What the 25% margin means for pricing:** on parts, the business keeps R 25 of every R 100. Labour and call-outs keep nearly all of it. A R 2 613 part earns about R 650; the R 590 labour line on the same invoice earns almost all of its R 590. So labour rate, call-out conversion and job volume move profit far more than parts do, and a low labour line on a big parts job (as on INV-004739) is where margin is thinnest.

**To pin the parts share down:** run Zoho Books' *Sales by Item* report for the last 12 months, or ask the bookkeeper to split "Labour Fee" from parts lines. One report gives the real share.

## The CFO's note (first run, parts at 14% of revenue)

**The margin.** Each invoice brings in **R 1 481** on average, and parts cost **R 208** of that. That leaves **R 1 273 (86%)** towards fixed costs. Fixed costs are **R 62 500 a month** from January (R 77 500 at today's R 45 000 salaries). If next year repeats this year's invoice volume, the business makes an operating profit of about **R 1.16 million on R 2.2 million**, a **52% margin**. At today's salaries it is **R 976 000 (44%)**.

**Treat that margin as a ceiling, not a result.** It is high for a two-vehicle repair trade, and the inputs leave out:

- **The owner's own pay.** R 30 000 a month in salaries (R 45 000 now) can't cover two technicians, two office staff whose names appear on invoices, and the plumber, so the owner's draw is probably excluded. Confirm whether it is. Whatever the owner takes comes straight off the R 1.16 million.
- **VAT.** If the business must register (see flag 1) and keeps today's prices, 15/115 of every invoice goes to SARS. Profit falls to about **R 866 000 (45%)**. The R 290 000 difference is the VAT.
- **Income tax.** Company income tax on the profit.
- **Smaller costs not given:** card or payment fees, bank charges, cleaning consumables, tools, UIF and SDL on wages, and public liability insurance (if the R 3 500 doesn't already include it).

**Break-even: 2.3 invoices a working day (about 49 a month).** The quietest months this year (April and August) had 85 invoices. Even the worst month cleared break-even comfortably, so the business is not fragile on volume.

**The line to watch: SMEG warranty calls at R 450.** At this year's volume, fixed costs come to **R 501 per invoice**. A warranty call paying R 450 earns less than its share of fixed costs before any fuel. The tool's what-if at R 450 a unit shows that a business made only of warranty calls would lose about **R 387 000 a year**. Warranty work pays only if it converts: into out-of-warranty repairs, cleans, plans and reviews from the same households. Measure that conversion (see below).

**Cash.** No start-up spend, and every month this year was above break-even, so the tool shows **R 0** extra cash needed. The real cash risk is the **R 97 281 unpaid**, not operations.

**Three ways to improve the margin, each run in the tool:**

| Change | Year profit | Change |
|---|---|---|
| Base (repeat of last 12 months, R 30 000 salaries) | R 1 155 585 | — |
| Salaries stay at R 45 000 | R 975 585 | −R 180 000 |
| Volume 20% lower | R 774 468 | −R 381 117 |
| Price 10% lower | R 933 959 | −R 221 626 |
| Must register for VAT, prices unchanged | R 866 496 | −R 289 089 |

Read the other way round: **volume is the biggest lever.** Each 10% more invoices is worth about **R 190 000 a year**, because 86% of each invoice is contribution. Second come price (10% up is worth about R 220 000) and turning the R 700-only call-outs into repairs. Cost cuts matter least: all non-salary fixed costs together are R 32 500 a month.

**The board's money conditions (`board.md`):**

- [x] Revenue and average ticket: R 2.2 million, R 1 481 an invoice.
- [x] Margin on parts and labour: parts are 14% of revenue, so contribution is 86%.
- [x] Break-even: 2.3 invoices a working day; every month this year cleared it.
- [ ] SMEG ticket share: what SMEG pays per call is known (R 450), but not how many calls there are. Count them in Bigin (deal names with a "T." ticket number, if that is SMEG's).
- [ ] Owner's pay and tax: add both before treating any profit figure as real.
- [ ] Cost to deliver one plan visit: about **R 501** of fixed cost per visit at today's volume, plus consumables. The Essentials plan at R 1 260 a year for one visit covers it. Check the Family plan (2 visits, up to 5 appliances, R 2 100 a year) against the actual visit time.
- [ ] Cost to win a customer: no ad spend yet. Measure it from the first ad test.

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

## Costs: what Zoho Books shows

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

**Salaries of R 34 829 for the year cannot be the full payroll** for a business invoicing about R 2 million with an office team (invoices are created by at least two staff) and technicians. Payroll, vehicles, insurance, phones and rent are clearly paid and recorded somewhere else, or not recorded. The owner's monthly figures (9 Dec 2026) are used below instead.

## The inputs (`numbers.json`)

| Input | Value | Source |
|---|---|---|
| Unit | One invoice (a job, or one part of a job) | Zoho Books |
| Price | R 1 480.64 | R 2 216 516 ÷ 1 497 invoices, Dec 2025 to Nov 2026 |
| Parts per invoice | R 207.59 (14.0%) | Zoho Books cost of goods sold ÷ revenue, Jan to Nov 2026 |
| Salaries | R 30 000 a month (R 45 000 until Dec 2026) | Owner |
| Fuel | R 13 000 a month (R 3 000 a week × 52 ÷ 12) | Owner |
| Vehicles (two) | R 8 000 a month | Owner |
| Insurance | R 3 500 a month | Owner |
| Software | R 3 000 a month | Owner |
| Accounting | R 2 500 a month | Owner |
| Phones | R 2 500 a month | Owner |
| Working days | 21.7 a month (Mon to Fri) | Business hours |
| Volume | This year's invoices per month, repeated (85 to 171 a month) | Zoho Books |
| SMEG warranty call | R 450 | Owner |

Fuel is treated as a fixed cost because it was given per week. In practice it rises and falls with the number of jobs.

## Flags found in the books (act on these whatever the CFO result)

1. **VAT status is inconsistent.** The Zoho Books organisation is set as *tax registered*, but invoices are issued as *zero-rated* to customers marked "VAT not registered", and the website shows the call-out "excl. VAT" while `business.json` says the business is not VAT-registered. A non-vendor should not issue zero-rated tax lines. Your accountant should confirm the VAT position this month. The 12 months to Nov 2026 invoiced **R 2.2 million**. The compulsory VAT registration threshold has long been R 1 million of taxable supplies in 12 months, so check this urgently. *(The threshold is from general knowledge of the VAT Act s23, and there have been proposals to raise it. Your accountant must confirm the threshold in force and the business's position.)*
2. **The terms on every invoice need a lawyer's review.** They say electronic parts are covered "only if there is a reliable surge protector in place", and they limit liability to "the cost of the service provided". Under the CPA, a supplier cannot contract out of the s56/s57 implied warranty on repairs, and s51 voids terms that waive consumer rights. As written, these terms may be unenforceable and contradict the 3-month guarantee the website states. *(From statute, not verified by a lawyer.)*
3. **R 97 281 is unpaid**, including R 30 367 from July 2026 and R 21 452 from January 2026.
4. **Bookkeeping categories:** "Uncategorised" and zero-balance standard accounts (rent, advertising, insurance) suggest costs are not coded consistently. That makes the profit-and-loss statement unreliable for decisions or for SARS.

