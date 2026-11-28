# Happy Appliances website

Website for Happy Appliances, a trading name of Happy Home Appliance Repairs (Pty) Ltd, Cape Town.

Built with [Astro](https://astro.build) (static output) and served by the Cloudflare Worker `happyhome` as static assets (`wrangler.jsonc`).

## Commands

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm install`       | Install dependencies (Node 22, see `.nvmrc`)     |
| `npm run dev`       | Local dev server at http://localhost:4321        |
| `npm run build`     | Build to `dist/`, then run the placeholder guard |
| `npm run typecheck` | `astro check` (TypeScript strict)                |
| `npm run lint`      | ESLint                                           |
| `npm run format`    | Prettier                                         |
| `npm run deploy`    | Build and deploy to Cloudflare with Wrangler     |

## Checks and deploys

Every pull request runs `.github/workflows/ci.yml`: typecheck, lint, format check, build, an internal link check and Lighthouse on the built site (mobile). Lighthouse thresholds are in `lighthouserc.json`: performance 90, accessibility 95, best practices 90, SEO 100, LCP under 2.5 s, CLS under 0.1.

Deploys are handled by Cloudflare Workers Builds, not GitHub Actions: pushing a branch creates a preview URL (`<branch>-happyhome.<account>.workers.dev`), shown in a comment on the pull request. Production deploys come from the production branch set in Cloudflare (Settings → Build).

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
