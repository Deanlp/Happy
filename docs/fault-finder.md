# Fault finder and fault code pages (HH-028)

Two parts, both driven by data files, so new content needs no code changes.

| Part                                                                           | URL              | Data file                    |
| ------------------------------------------------------------------------------ | ---------------- | ---------------------------- |
| Troubleshooter (appliance → brand → problem or code → safe checks and booking) | `/fault-finder/` | `src/data/fault-finder.json` |
| Fault code library (one page per brand + appliance + code or symptom)          | `/fault-codes/…` | `src/data/fault-codes.json`  |

The troubleshooter also looks up error codes in `fault-codes.json`, so a code added there works in both places.

## Status: what gets published

Every fault in `fault-codes.json` has a `status`:

- `verified`: checked by Dean or a technician. Published.
- `sourced`: matches a SMEG manual listed in `sources`. Published. A sourced entry must list at least one source, or the build fails.
- `to-verify`: not yet checked. **Production builds leave these out completely.** Branch previews show them with a yellow "TO VERIFY" banner, `noindex` and no structured data, so you can read and check them.

AGENTS.md says fault codes come only from SMEG documentation or the owner. That is why every code page cites a SMEG manual, and anything else waits as `to-verify`.

## Add a new fault code

1. Open `src/data/fault-codes.json`.
2. If the code comes from a SMEG manual not yet listed, add it under `sources` with an id, the model, the manual title and where you found it.
3. Add an entry to `faults`, copying an existing one. Fields:
   - `brand`: `smeg` (add a brand under `brands` first for another make).
   - `appliance`: `oven`, `dishwasher` or `washing-machine` (add others under `appliances`).
   - `slug`: the URL part, lowercase, e.g. `e15`. Symptom pages use words, e.g. `not-draining`.
   - `code`: as shown on the display, e.g. `E15`. Leave it out for a symptom page.
   - `aka`: other ways people type it, e.g. `["15", "E 15"]`. Leading zeros, spaces and "Er" are already handled.
   - `headline`: what it means in a few words, lower case, e.g. `water isn't draining`.
   - `meaning`: one or two plain sentences, in your own words.
   - `checks`: short safe checks. Never ask the customer to open panels, touch wiring, work on gas or bypass a safety device. The page adds "switch off at the wall" itself.
   - `callWhen`: when to book a technician.
   - `likelyCause`: the usual cause in plain words.
   - `fix`: `repair`, `part` or `either`. This picks the "repair or part?" line.
   - `status`: see above. Use `to-verify` until checked.
   - `sources`: ids from `sources`.
   - `related`: slugs of other faults for the same brand and appliance.
4. Run `npm run build`. The build checks the file and fails with a clear message if a source, brand or appliance is wrong, or a title or description is too long.
5. Open a pull request. The branch preview shows the new page at `/fault-codes/<brand>/<appliance>/<slug>/`. It joins the sitemap automatically.

To link a troubleshooter symptom to a library page, add `"pages": { "smeg": "<appliance>/<slug>" }` to that symptom in `fault-finder.json`. The link only shows when the page is published.

## Tracking (GA4, after cookie consent only)

| Event                    | When                                           | Parameters                                                                       |
| ------------------------ | ---------------------------------------------- | -------------------------------------------------------------------------------- |
| `fault_finder_start`     | First appliance chosen                         | none                                                                             |
| `fault_finder_appliance` | Appliance chosen                               | `appliance`                                                                      |
| `fault_finder_result`    | Result shown                                   | `kind` (symptom, code, gas, unknown), `appliance`, `brand`, `fault`              |
| `fault_finder_fixed`     | "I fixed it" pressed                           | `appliance`, `brand`                                                             |
| `fault_finder_book`      | Book or WhatsApp pressed (finder or code page) | `via` (form, whatsapp), `where`, plus `kind`, `appliance`, `brand` in the finder |
| `generate_lead`          | Booking form sent                              | `form`, `source` (`fault-finder` for bookings that started there)                |

Bookings from the finder carry `source=fault-finder` into the form, so the Bigin lead (or the WhatsApp text, "Source: fault-finder") shows where it came from. To count fault finder bookings in GA4, filter `generate_lead` by `source = fault-finder`, and add `fault_finder_book` with `via = whatsapp` for people who went straight to WhatsApp. Register `source`, `via`, `kind` and `appliance` as custom dimensions in GA4 to report on them.

No personal details go to analytics. The finder itself collects none.

## Faults marked TO VERIFY

All nine are symptom pages, not codes. SMEG oven manuals show messages, not numbered error codes, so the oven entries are general advice.

| Page                           | Check in particular                                                                                         |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `smeg/dishwasher/not-draining` | Filter and drain hose checks                                                                                |
| `smeg/dishwasher/not-cleaning` | Spray arm, salt and rinse aid advice                                                                        |
| `smeg/dishwasher/wont-start`   | Door, child lock and delay start checks                                                                     |
| `smeg/oven/not-heating`        | The claim that the clock must be set before some SMEG ovens heat                                            |
| `smeg/oven/temperature-wrong`  | Function, shelf and foil advice                                                                             |
| `smeg/oven/fan-not-working`    | Advice to look behind the fan grille without removing it                                                    |
| `smeg/oven/light-not-working`  | Whether customers should change the bulb themselves (we say: follow the manual, off at the wall, oven cold) |
| `smeg/oven/trips-the-power`    | Safety wording                                                                                              |
| `smeg/oven/door-seal`          | Seal check wording                                                                                          |

Change `status` to `verified` once checked, and the page goes live with the next production build.
