# Happy Appliances website

Website for Happy Appliances, a trading name of Happy Home Appliance Repairs (Pty) Ltd, Cape Town.

Built with [Astro](https://astro.build) (static output) and served by the Cloudflare Worker `happyhome` as static assets (`wrangler.jsonc`). The only server code is `worker/`, which runs for `/api/*` alone and saves booking-form leads in Bigin.

## Commands

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm install`       | Install dependencies (Node 22, see `.nvmrc`)     |
| `npm run dev`       | Local dev server at http://localhost:4321        |
| `npm run build`     | Build to `dist/`, then run the placeholder guard |
| `npm run typecheck` | `astro check` (TypeScript strict)                |
| `npm run lint`      | ESLint                                           |
| `npm run format`    | Prettier                                         |
| `npm test`          | Tests for the Bigin lead endpoint (`worker/`)    |
| `npm run deploy`    | Build and deploy to Cloudflare with Wrangler     |

## Checks and deploys

Every pull request runs `.github/workflows/ci.yml`: typecheck, lint, format check, build, an internal link check and Lighthouse on the built site (mobile). Lighthouse thresholds are in `lighthouserc.json`: performance 90, accessibility 95, best practices 90, SEO 100, LCP under 2.5 s, CLS under 0.1.

Deploys are handled by Cloudflare Workers Builds, not GitHub Actions: pushing a branch creates a preview URL (`<branch>-happyhome.<account>.workers.dev`), shown in a comment on the pull request. Production deploys come from the production branch set in Cloudflare (Settings → Build).

## Going live on happyappliances.co.za (#40)

The site's canonical host is `https://happyappliances.co.za` (apex, HTTPS), set in `astro.config.mjs`. The domain still serves the old WordPress site until cut-over. `public/_redirects` maps the old WordPress URLs to their new homes with 301s.

On cut-over day:

1. Check which URL the Google Ads campaigns use as their final URL (probably `/request-a-quote-ads/`) and be ready to update them.
2. Make sure the `happyappliances.co.za` DNS zone is on the same Cloudflare account as the `happyhome` Worker. Move it from the current host first if needed, keeping the email (MX, SPF, DKIM) records exactly as they are.
3. In the Cloudflare dashboard (Workers → `happyhome` → Settings → Build → Variables), set `SITE_ENV=production` for the production branch only, so preview builds stay blocked from search. Then uncomment `routes` in `wrangler.jsonc` and deploy from the production branch. The build fails if any canonical still points at workers.dev, or if any `{{PLACEHOLDER}}` remains.
   - Also set `PUBLIC_GA4_ID=G-44QE31LYF7` (the GA4 property the WordPress site already reports to) for the production branch only. With it set, every page shows the cookie banner and loads Google Analytics only after the visitor accepts. Previews without it load no tracking.
   - Straight after the deploy, open `https://happyappliances.co.za/robots.txt`. It must say `Allow: /` and list the sitemap. If it says `Disallow: /`, the build ran without `SITE_ENV=production` and Google will drop the site: fix the variable and redeploy at once.
4. In the Cloudflare dashboard, add a redirect rule: `www.happyappliances.co.za/*` → `https://happyappliances.co.za/${1}` (301). Set SSL/TLS to Full (strict) and turn on Always Use HTTPS.
5. Spot-check with `curl -I`: `http://`, `www.` and each old WordPress path should end on `https://happyappliances.co.za/…` with a 301.
6. Verify the domain in Google Search Console as a Domain property (DNS TXT record), submit `/sitemap-index.xml`, and do the same in Bing Webmaster Tools.
7. Update the website link in the Google Business Profile, social profiles and WhatsApp Business profile if any point elsewhere.
8. Once nothing links to the workers.dev URL, set `"workers_dev": false` and `"preview_urls": true` in `wrangler.jsonc`.
9. Keep the WordPress backup for 90 days.

## Form leads into Bigin

The booking forms post to `/api/lead` (`worker/lead.ts`), which adds the request to Bigin: it finds the Contact by mobile number (stored as +27…) or creates one, then adds a record to the **Job Pipeline** at stage **Ready for scheduling**, tagged **Website**, with the appliance, suburb, notes and the POPIA consent lines in the description. The Zoho credentials live only in Cloudflare as encrypted secrets; nothing secret reaches the browser.

Until the secrets are set (and whenever Bigin can't be reached), the form behaves as before and opens WhatsApp with the details filled in, so no lead is lost.

To switch it on (once, by the Bigin account owner):

1. Sign in to the Zoho API Console (`api-console.zoho.com` for a Bigin account at `bigin.zoho.com`; use the `.eu`, `.in` or other ending that matches your Bigin address). Add a client of type **Self Client** and note its Client ID and Client Secret.
2. In the Self Client, open **Generate Code**. Scope: `ZohoBigin.modules.Contacts.ALL,ZohoBigin.modules.Pipelines.ALL`. Time: 10 minutes. Description: `Website leads`. Copy the code.
3. Within those 10 minutes, swap the code for a refresh token (replace the three values; use the accounts address that matches your Bigin, e.g. `accounts.zoho.eu`):

   ```sh
   curl -X POST "https://accounts.zoho.com/oauth/v2/token" \
     -d grant_type=authorization_code -d client_id=CLIENT_ID \
     -d client_secret=CLIENT_SECRET -d code=CODE
   ```

   Copy `refresh_token` from the answer. It doesn't expire unless revoked.

4. In Cloudflare: Workers & Pages → `happyhome` → Settings → Variables and Secrets → Add, type **Secret**, for each of `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET` and `ZOHO_REFRESH_TOKEN`. (Or `npx wrangler secret put ZOHO_CLIENT_ID` and so on.)
5. If your Bigin isn't on `zoho.com`, change `ZOHO_ACCOUNTS_URL` in `wrangler.jsonc` to match (e.g. `https://accounts.zoho.eu`).
6. Deploy, send a test request from the booking page, check it appears in Bigin, then delete the test record.

The stage, sub-pipeline and tag are plain settings in `wrangler.jsonc` (`vars`), so they can change without touching code. If a lead fails to save, Cloudflare's Worker logs show `lead_failed` with Bigin's error code (no customer details are logged).

## Business facts

Every phone number, address, fee, guarantee and name the site shows comes from `src/data/business.json`, read through `src/lib/business.ts`. Never hard-code them in pages.

Values not yet supplied by the owner are written as `{{SOMETHING}}`. With `SITE_ENV=production`, `npm run build` fails while any remain, so unconfirmed details can't go live. See GitHub issue #1 for the list.

## Content

Content collections (schemas in `src/content.config.ts`) live in `src/content/`:

- `appliances/`: service pages
- `suburbs/`: areas we serve
- `faqs/`: questions and answers
- `brands/`: other brands serviced

## Planning

- Website backlog: GitHub issues #1 to #56 (milestones per epic)
- Marketing plan and compliance rules: `reports/` and `research_notes/`
