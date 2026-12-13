# Rules for agents working on this repo

This is the website for **Happy Appliances**, a SMEG-authorised appliance repair business in Cape Town. The registered company is **Happy Home Appliance Repairs (Pty) Ltd**. Work is planned as GitHub issues (milestones E0 to E8). Pick one issue, read it fully, and keep each pull request to one issue.

## Never invent business facts

- Every phone number, address, fee, guarantee period, year, name and count comes from `src/data/business.json`, through `src/lib/business.ts`. Never type them into a page.
- If a fact is missing, leave the `{{PLACEHOLDER}}` in `business.json`, build the page around it, and comment on the issue saying what you need. The production build fails while any placeholder remains. That is intended.
- No made-up reviews, ratings, review counts, customer names, prices, response times or "years of experience". Reviews must be real Google reviews, quoted word for word, with a source link.
- Fault codes, product lines and technical claims come only from the owner or SMEG documentation. The one exception is fault code pages for other brands the business repairs out of warranty (`brandsServiced`): their codes come only from that maker's own manuals or support pages, cited in `fault-codes.json`. If you can't source it, leave it out and ask.
- Fault code and fault finder pages never say what a technician will fix, replace or find, or whether a repair needs a part (owner, 12 Dec 2026). They can say what a code means, the safe checks to try, when to book, and that the technician diagnoses the fault and quotes before any repair work starts. Nothing that promises a fix or an outcome.

## Brand and legal wording

- Customers see **Happy Appliances**. Use the registered name only in legal text (footer disclosure, privacy notice, terms, PAIA manual), always as "Happy Appliances is a trading name of Happy Home Appliance Repairs (Pty) Ltd". Both names come from `business.json` (`tradingName`, `legalName`).
- SMEG wording: the approved wording (issue #2, confirmed by the owner on 5 Dec 2026) is **"Authorised by Smeg South Africa"**, read from `smeg.authLabel` (in a sentence, `smegAuthPhrase()`). Describe the business as an independent company authorised by Smeg South Africa. Don't use other forms such as "SMEG Authorised Service Agent" or "authorised agent". The owner confirmed the wording may be used in page titles and ads.
  - Never put "SMEG" in the business name, domain, social handles or Google Business Profile name.
  - No SMEG logo unless `smeg.logoApproved` is `true`.
  - No SMEG product photos without permission, and no copying SMEG's visual style.
  - Never imply out-of-warranty work is SMEG warranty work.
- Every trust or product claim ("food-safe", "manufacturer-approved", "fastest", "cheapest") needs evidence on file under the ARB Code. Don't add new claims. Flag unsubstantiated ones in the pull request.
- Guarantee wording: repairs carry at least **3 months on parts and labour** under the Consumer Protection Act (s57), "or longer where we say so in writing". Never present the 3-month minimum as a perk.
- Cape Town tap water is soft. Don't claim hard water causes scale.
- **Photography is lifestyle only:** people enjoying their kitchens and appliances (cooking, baking, coffee, family meals). Never technicians, repairs in progress, tools or open appliances. Never present stock photos of people as staff.
- Photos go in `src/assets/lifestyle/` and are recorded in `src/data/photos.json` with photographer, source and licence. Only use photos under a licence that allows commercial use without a model-release problem (Unsplash and Pexels "free" licences; not Unsplash+). Check the photo itself before adding it: no visible third-party brand logos and no SMEG products.
- Photos of real people (customers or staff) only with signed consent.
- Read `reports/Appliance repair marketing action plan.md` and `research_notes/` before writing copy. They hold the compliance rules and market facts.

## Style

- South African English: colour, centre, organise, licence (noun).
- Money as `R 650` (with a space). Display phone numbers as `021 123 4567`, and use `+27…` in `tel:` links.
- Write plainly and directly. No filler, no invented urgency.

## Code

- Astro (static output), TypeScript strict, Tailwind v4. Node version is in `.nvmrc` and must match Astro's minimum.
- Keep pages static. Add client JavaScript only for the booking form, the mobile bar, consent and analytics, and keep the budget under 50KB gzipped on content pages.
- Reuse components. Read page content from `src/content/` collections and `business.json` rather than hard-coding.
- Don't add dependencies without a reason stated in the pull request.
- Never commit secrets. API keys live in Cloudflare Worker secrets or GitHub secrets.

## Commands

```bash
npm install
npm run dev
npm run build          # builds, then runs the placeholder guard
npm run typecheck
npm run lint
npm run format:check
```

## Definition of done

A pull request is ready when:

1. `npm run build`, `npm run typecheck`, `npm run lint` and `npm run format:check` all pass.
2. Mobile Lighthouse is at least 90 in all four categories for pages you changed (CI enforces this once #6 lands).
3. axe shows no serious or critical issues on pages you changed.
4. The pull request includes screenshots at 390px and 1366px wide, and says which acceptance criteria are met and which are not.
5. Facts and wording changes are flagged for the owner to review.

Use the branch name `hh-<ticket>-<short-name>` and start the pull request title with `[HH-xxx]`. Closing keywords such as "Closes #n" work only once `main` is the default branch.
