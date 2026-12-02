# Homepage clone: happyappliances.co.za (WordPress/Elementor)

Captured 2 Dec 2026. The Astro homepage (`src/pages/index.astro`) now rebuilds the live WordPress homepage.

| Source                           | Local | Files                                                                                               |
| -------------------------------- | ----- | --------------------------------------------------------------------------------------------------- |
| `https://happyappliances.co.za/` | `/`   | `src/pages/index.astro`, `src/components/sites/happyappliances/*`, `public/sites/happyappliances/*` |

Other routes (`/areas-we-serve/`, `/faq/`, `/styleguide/`, 404) still use `src/layouts/Layout.astro` and are unchanged.

## Tokens (from Elementor kit)

| Token                       | Value                  |
| --------------------------- | ---------------------- |
| primary (headings, footer)  | `#0F1214`              |
| secondary (links, eyebrows) | `#264B96`              |
| text                        | `#4E5356`              |
| green (CTA, accents)        | `#0E9B02`              |
| pale panel                  | `#EEF3F9`              |
| footer text                 | `#B1B6B9`              |
| Font                        | Roboto 300/400/500/700 |

## Behaviour reproduced

- Hero: 4-image background slideshow, 3 s per slide, 0.5 s fade, Ken Burns zoom-in; overlay `#0F1214` at 73%.
- Feature slider: 3 slides, 3 s autoplay, fade, captions drop in. Desktop = photo right of pale panel; ≤1024px = photo behind text.
- Kitchen strip: `background-attachment: fixed` on desktop, cover on mobile.
- Brand carousel: 6 per view (3 on mobile), one step every 0.6 s, pauses on hover.
- Scroll entrance animations (fadeInUp, slideIn, bounce, tada) as configured in Elementor.
- Off-canvas mobile menu (≤1024px), floating WhatsApp + call buttons.

## Deliberate differences

- Facts read from `src/data/business.json`. Callout fee hidden until `callOutFee.amountZar` is set (source shows R700).
- SMEG logo removed from the brand carousel until `smeg.logoApproved` is `true` (AGENTS.md).
- Copyright year is the build year (source hard-codes 2025).
- Links to About, Services, Contact and Request a Quote point to the WordPress pages (not rebuilt).
- Animations and autoplay stop under `prefers-reduced-motion`.
- Large PNGs converted to WebP; icon-font glyphs inlined as SVG paths extracted from the same fonts.
