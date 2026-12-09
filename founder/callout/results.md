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
