# Call-out fee A/B: credited vs separate (simulated buyer panel)

Status: simulated. These are 20 AI buyers built from `customer.json`. Use them to decide what to test with real customers. Never quote them as testimonials.

## The question
How do Cape Town homeowners react to a R 700 call-out that is **credited against the repair**, compared with one **kept separate**?

## Method
- Both groups are the same 20 buyers: same personas, seed and segment mix. Only one line of the pitch changes (see `pitch-separate.md` and `pitch-credited.md`).
- Because the people are identical, any difference comes from the fee wording.
- MiroFish was not used. It needs an LLM key and a Zep key, and neither could be stored in this environment. The founder-consumer panel ran instead as a paired A/B test.

## Headline

| | Separate | Credited |
|---|---:|---:|
| Would book | **5 / 20 (25%)** | **12 / 20 (60%)** |
| Passed on price | 7 | 3 |
| Passed on trust | 8 | 5 |
| Acceptable call-out range (Van Westendorp) | R 300 to R 799 | R 301 to R 899 |
| Median "getting expensive" | R 650 | R 750 |
| Median "too expensive" | R 900 | R 1 100 |

- **7 buyers flipped from no to yes** when the fee was credited: P001, P002, P004, P008, P010, P013 and P020.
- **Nobody flipped the other way.**
- R 700 sits inside the acceptable range in both versions. Crediting moves the ceiling up by about R 100.

## By segment

| Segment | Separate | Credited |
|---|---:|---:|
| SMEG owner, out of warranty | 4 / 6 | **6 / 6** |
| Other premium brand (Bosch, Siemens, AEG) | 1 / 6 | 2 / 6 |
| Mid-market (Defy, LG, Samsung) | 0 / 5 | 2 / 5 |
| Landlord / short-term rental host | 0 / 3 | 2 / 3 |

## What it means in plain terms
1. **Crediting removes the price objection.** In the separate version the most common complaint was paying twice: "Paying R 700 that isn't credited against the repair, so I'm paying twice for the same visit." Once the fee is credited, the R 700 reads as a deposit rather than a sunk cost. Price passes fall from 7 to 3.
2. **Crediting does not fix trust.** Five credited-group passes are still about trust. There are two kinds:
   - Non-Smeg owners who want their own brand's agent and genuine parts (P003, P007, P015, P018).
   - Buyers who want reviews or a neighbour's recommendation (P006).
   Only proof fixes this:
   - Being listed on Smeg SA's own site.
   - Your Google rating and review count shown in the WhatsApp reply.
   - A written "genuine or OEM parts" promise for other brands.
3. **The core market is Smeg owners.** They booked at 6 of 6 when the fee was credited. Mid-market owners still compare you with R 150 to R 250 Gumtree call-outs (`competitors.md`). Two of them would want the fee nearer R 400 to R 450 before booking.
4. **The residual fear in both groups** is "I pay R 700 and get told to replace it." A clear repair-or-replace answer on the day helps here, for example a written quote with the appliance's age and the price of a new one.

## The cost of crediting (check before you switch)
Crediting gives up R 700 on every job that goes on to a repair, unless repair prices rise to absorb it. The panel cannot tell you whether that pays off. Your own numbers can:

- **Cost per month** = R 700 × repaired jobs a month.
- **Gain per month** = extra bookings a month × contribution per job (about 52% of a R 1 481 average invoice, or about R 770, from `cfo.md`).
- **Switch only if the gain is larger than the cost.**

Gaps that need real data:
- **The call-out-to-repair conversion rate.** Bigin or Zoho should show how many call-outs did not turn into a repair. This is the key unknown.
- **Whether the R 1 481 average invoice already includes the R 700.** If it does, crediting cuts revenue per repaired job by almost half, unless the labour rate moves.
- **Whether the R 700 includes VAT.** The pitch currently shows it as "excl. VAT". A customer reads "R 700" as the price they pay. The CPA requires the displayed price to include VAT.
- **The SMEG warranty calls at R 450.** These are not affected. They are paid by Smeg, not the customer.

A common middle path is to credit the call-out only if the customer approves the quote within 7 days, and to keep it separate for diagnosis-only visits. That keeps the "I'm not paying twice" message while still charging tyre-kickers.

## A real test (two to four weeks)
1. Alternate the WhatsApp quote reply by week: odd weeks "R 700, credited against the repair", even weeks "R 700 call-out, repair quoted separately". Keep everything else the same.
2. Log in Bigin for every enquiry: the wording sent, booked (yes/no), repaired (yes/no) and the invoice total.
3. After about 40 enquiries per arm, compare bookings per enquiry and revenue per enquiry. Revenue per enquiry is the number that decides it.
4. In both arms, add your Google rating and the line "Listed as an authorised service centre on smeg.co.za". Check the listing exists first. Trust was the biggest pass reason in both versions.

## Limits
- 20 simulated buyers per arm. A 25% vs 60% gap is directional, not a forecast. Treat 60% as a ceiling.
- The buyers only saw the pitch. They did not see your reviews, Google profile or response time, all of which they said would change their minds.
- Raw answers: `separate/answers/`, `credited/answers/`. Per-group tallies: `separate/results.md`, `credited/results.md`.

---

# Arm 3: 50% credit if the quote is approved within 5 days, labour R 990

Pitch line tested (`half5/`): "Call-out fee: R 700 for the visit and diagnosis. If you approve the repair quote within 5 days of receiving it, R 350 (half the call-out) comes off the repair. Repair labour: R 990 per repair, plus parts." The same 20 buyers were used.

| | Separate (today) | Full credit | 50% within 5 days + R 990 labour |
|---|---:|---:|---:|
| Would book | 5 / 20 | 12 / 20 | **5 / 20** |
| Passed on price | 7 | 3 | 6 |
| Passed on trust | 8 | 5 | 6 |
| Passed on habit (go with the WhatsApp group's pick) | 0 | 0 | 3 |
| Smeg owners who book | 4 / 6 | 6 / 6 | 3 / 6 |
| Acceptable call-out range | R 300 to R 799 | R 301 to R 899 | R 302 to R 850 |

- **The 50% credit lands back where "separate" was.**
  - 7 of the 12 full-credit buyers drop out: P001, P002, P008, P010, P012, P013 and P020.
  - Their words: "only R 350 of it comes off", "the ones I know take the whole call-out off when you go ahead".
  - A half credit invites a comparison with competitors who credit in full. It doesn't read as a gift.
- **The visible R 990 labour line adds sticker shock.** Buyers add it up: R 700 + R 990 = R 1 690 before parts. Mid-market owners compare that with the price of a new machine (P013, P020).
- **Caveat:** this arm changed two things at once, the credit and showing the labour price. The full-credit arm did not show labour. Some of the drop is the labour line, not the 50%.
- **Noise:** P004 and P012 swapped answers between near-identical arms. Treat differences of 1 to 2 buyers as noise.

## Economics, from Zoho Books (1 Jun to 9 Dec 2026)
- 294 "Assessment Fee" invoices (R 700, billed on their own, upfront).
- 250 repair invoices with "Labour Fee" R 590 × 1. Average repair invoice: R 2 546 (R 636 386 / 250).
- Prices are VAT-inclusive. Some repair invoices are zero-rated and others are at 15%. The VAT inconsistency flagged in `cfo.md` is still live.

What a repaired job earns before parts:

| Option | Customer pays | vs today |
|---|---:|---:|
| Today: R 700 + R 590 labour | R 1 290 | — |
| Your proposal, approved within 5 days: R 700 − R 350 + R 990 | R 1 340 | +R 50 |
| Your proposal, approved after 5 days: R 700 + R 990 | R 1 690 | +R 400 |
| Full credit within 5 days + R 990 labour | R 990 | −R 300 |
| Full credit within 5 days + R 1 290 labour | R 1 290 | R 0 |

- **Your proposal is mainly a price rise.** On about 250 repairs per 6 months (about 40 a month), it adds R 2 000 to R 16 000 a month, depending on how many approve within 5 days. The panel says it neither wins nor loses bookings compared with today.
- **Full credit with R 990 labour** gives up about R 12 000 a month (40 × R 300). It needs about 12 extra repaired jobs a month (+30%) to pay for itself. The panel suggests it could, but that is simulated.
- **Full credit with labour around R 1 290** is revenue-neutral per job and keeps the "your R 700 counts" message. The risk is that a R 1 290 labour line looks steep on the quote.

## Recommendation
- Keep the 5-day condition. It protects you from people who only want a diagnosis and pushes decisions.
- Make the credit **100%**, not 50%.
- Raise labour to the level that covers it.
- Show customers the total: "Repair from R X including the call-out". Don't show separate R 700 and R 990 lines.
- Test it for real (see "A real test" above) before committing.

Compliance:
- Put the 5-day condition in writing on the booking message and on the quote, with the date the quote expires.
- Show every price including VAT (CPA s23).
- Sort out the VAT treatment first. Some invoices currently charge 0% and others 15%.

---

# Arm 4: R 550 call-out (not credited) + R 850 labour

Pitch line tested (`c550/`): "Call-out fee: R 550 for the visit and diagnosis. If you go ahead, the repair is quoted separately: labour R 850 per repair, plus parts." The same 20 buyers were used.

| | Today R 700 separate | Full credit R 700 | 50% / 5 days + R 990 | **R 550 + R 850** |
|---|---:|---:|---:|---:|
| Would book | 5 / 20 | 12 / 20 | 5 / 20 | **6 / 20** |
| Passed on price | 7 | 3 | 6 | 4 |
| Passed on trust | 8 | 5 | 6 | 9 |
| Smeg owners who book | 4 / 6 | 6 / 6 | 3 / 6 | 4 / 6 |
| Acceptable call-out range | R 300 to R 799 | R 301 to R 899 | R 302 to R 850 | R 251 to R 750 |

- **R 550 removes some price complaints, but doesn't win more bookings.** One more buyer than today is within noise. The objection that remains is the same as before: "the call-out isn't taken off the repair, other repairers deduct it" (P002, P008, P009, P013, P015, P020).
- **Trust becomes the main reason for passing (9 of 14).** Once price is acceptable, what stops people is proof:
  - a Google rating;
  - a listing on Smeg SA's site;
  - their own brand's agent.
- **The price point no longer signals quality.** Buyers' "too cheap" point fell to R 250, and nobody called R 550 too cheap. So you lose nothing on perceived quality, but you gain little.

## Economics vs today (Zoho, 1 Jun to 9 Dec 2026: about 47 call-outs and about 40 repairs a month)

| Job type | Today | R 550 + R 850 | Change |
|---|---:|---:|---:|
| Repaired job (call-out + labour, before parts) | R 1 290 | R 1 400 | +R 110 |
| Diagnosis only | R 700 | R 550 | −R 150 |
| Per month (47 × −R 150 + 40 × +R 260) | | | **about +R 3 350** |

This assumes most call-outs convert to a repair. If fewer convert than the Zoho counts suggest, the gain shrinks. At about 23 or fewer repairs a month from 47 call-outs, it turns negative.

## Verdict
- R 550 + R 850 is a small price rise that customers barely notice either way.
- It is safer than R 700 + R 990, but it does not fix the main objection.
- The bigger lever is still **crediting the call-out in full on approval within 5 days, with labour priced to cover it**. For example, R 550 credited and labour about R 1 400 earns the same R 1 400 per repaired job.
- Put Google reviews and a Smeg-listing link in every quote. Trust is now the biggest objection.
