# happyhome.dean-lepere.workers.dev: jury score
Estimate, not affiliated with Awwwards. Independent critic (fresh subagent, evidence only), from 3 pages (home, /appliance-care/, 404) on 2026-12-02.

**The idea, as the critic read it:** a Cape Town home-appliance repair and cleaning service selling convenience and trust: repairs in your kitchen, prices up front, one-tap WhatsApp booking.
**Critic overall: 5.9** (0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content, on the critic's strict scale)
**Jury estimate: about 7.0** (critic + 1.1, measured on two recent Sites of the Day)
**Band, from the estimate:** Honorable Mention range (6.5 to 7.1)

| Criterion | Score | Evidence |
|---|---|---|
| Design (40%) | 6 | home/d-01 clean hero card, consistent green; d-05 tidy price rows. Against: AI-stock look, dinner photo reused (home d-04, care d-05), empty half-screens d-02/d-06, translucent mega-menu k-03, 404 is a different brand, CTA hover fades pale (h-01/h-02) |
| Usability (30%) | 6 | Clear nav, phone action bar (m-02..m-04), 60 fps, visible focus (k-*). Against: home mobile LCP 11.4 s, ~900 px blank on m-02, menu overlaps hero (k-03), 404 nav stale |
| Creativity (20%) | 5 | Hero card over photo, scroll word reveal, numbered step cards, three-tier plans: all known patterns, no signature moment |
| Content (10%) | 7 | "Call-out is R 700, quote before any repair work" (d-01); prices with durations; CPA guarantee; surcharges listed. Against: stock-looking photos vs "supplied by" credit, 404 typo, 14 dashes |

| Developer | Score | Evidence |
|---|---|---|
| Semantics/SEO | 7 | One H1 per page, unique titles, 0 audit FAIL |
| Animations/Transitions | 5 | Hard cut with blank card (care d-90); logo noHoverChange; underline draws on links are real |
| Accessibility | 6 | 1 serious axe (aria-prohibited-attr on .mo-wh__text); reduced.hiddenText 10; no skip link on 404 |
| WPO | 5 | Home mobile LCP 11,356 ms (hero img); 4 TTF fonts 223 KB; JS 25 KB gz, CLS 0.004 |
| Responsive | 6 | No overflow, proper restack; big empty gaps on phone; 404 has 6 small targets |
| Markup/Meta-data | 7 | 0 audit FAIL, titles/viewport fine |

## Fixes, most score first
1. [WPO/Usability] home report.json mobile.vitals: LCP 11.4 s on img.hero__bg. Preload the hero with imagesrcset, cap the phone source near 800 px.
2. [Usability/Responsive/A11y] home m-02, m-04, care m-02/m-03, d-02/d-06: blank runway from the scroll moments and short sections; reduced.hiddenText 10. Tighten heights, show all text under reduced motion.
3. [Design/A11y/Semantics] 404/d-01: old template (serif, teal, stale nav, no skip link, "ormessage" typo). Rebuild on the new shell.
4. [Design/Usability] home k-03: mega-menu translucent over the H1. Solid fill and shadow.
5. [Animations] care d-90: hard cut with a blank card between pages. Add a view transition.
6. [Design/Animations] h-01/h-02: primary button hover goes pale and reads disabled; logo has no hover. Darken on hover.
7. [Accessibility] axe aria-prohibited-attr on .mo-wh__text.
8. [Content/Design] Photos read as generated stock and the dinner shot repeats across pages. Real (non-technician) customer-kitchen photos; no reuse.
9. [WPO] 4 TTF font files, 223 KB: self-host woff2 subsets.
10. [Content] 14 en dashes ("1.5 – 2 hours"): write "1.5 to 2 hours".

## Measured
Mobile LCP 11,356 ms home / 2,468 ms care; CLS 0.004 / 0.024; no loader; 60 fps; 1 serious axe violation per main page; no overflow; noHoverChange 1 (logo) per main page, 4 on 404; colorOnly 0 main, 3 on 404; idle motion false; audit 0 FAIL, 10 WARN.

Not scored: anything stills can't show (how motion feels, sound).
