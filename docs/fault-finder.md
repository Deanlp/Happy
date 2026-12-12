# Fault finder and fault code pages (HH-028, other brands HH-031)

Two parts, both driven by data files, so new content needs no code changes.

| Part                                                                           | URL              | Data file                    |
| ------------------------------------------------------------------------------ | ---------------- | ---------------------------- |
| Troubleshooter (appliance → brand → problem or code → safe checks and booking) | `/fault-finder/` | `src/data/fault-finder.json` |
| Fault code library (one page per brand + appliance + code or symptom)          | `/fault-codes/…` | `src/data/fault-codes.json`  |

The troubleshooter also looks up error codes in `fault-codes.json`, so a code added there works in both places.

## Status: what gets published

Every fault in `fault-codes.json` has a `status`:

- `verified`: checked by Dean or a technician. Published.
- `sourced`: matches the maker's own manual or support page listed in `sources`. Published. A sourced entry must list at least one source, or the build fails.
- `to-verify`: not yet checked. **Production builds leave these out completely.** Branch previews show them with a yellow "TO VERIFY" banner, `noindex` and no structured data, so you can read and check them.

AGENTS.md says fault codes come only from the owner or the maker's own documentation: SMEG manuals for SMEG, and for other brands that maker's manuals or support pages. That is why every code page cites a source, and anything else waits as `to-verify`.

## Other brands (HH-031)

Brands other than SMEG are the ones the owner listed in `business.json` (`brandsServiced`), which the business repairs once they're out of the maker's warranty. Their pages:

- use the brand's `name` exactly as spelt in `brandsServiced`, so the fault finder's brand step finds their codes;
- show a warranty note (`FaultBrandNote.astro`): the business is independent, repairs the brand out of warranty, and warranty claims go to the maker or the shop first. Never word anything as authorised by that brand;
- cite the maker's support pages. Some of these are the maker's UK, US or other regional sites, because the South African site doesn't publish every code. Models sold here can differ, so the owner should spot-check.

| Brand      | Washing machine codes                 | Dishwasher codes             |
| ---------- | ------------------------------------- | ---------------------------- |
| Bosch      | E16, E17, E18, E23, E32, E33          | E15, E18, E22, E24, E25, E27 |
| Siemens    | E16, E17, E18, E23, E32, E33          | E15, E18, E22, E24, E25, E27 |
| Samsung    | 4C, 5C, dC, UE, OC, LC, 3C, HC        | 4C, 5C, LC, HC, 3C           |
| LG         | OE, IE, UE, dE, LE, PE, FE, tE        | AE, IE, OE, HE, bE           |
| Defy       | E1, E2, E3, E4 (top loaders)          | none yet (no Defy source)    |
| Electrolux | E10, E20, E40, EF0                    | i10, i20, i30, i60           |
| AEG        | E10, E20, E40, EF0                    | i10, i20, i30, i60           |
| Whirlpool  | none yet (no source for SA models)    | none yet                     |
| Hisense    | none yet (no maker's code list found) | none yet                     |

Defy codes mean different things on different top loader models, so each Defy page names the model for each meaning.

## Add a new fault code

1. Open `src/data/fault-codes.json`.
2. If the code comes from a maker's manual or support page not yet listed, add it under `sources` with an id, the model, the manual title and where you found it.
3. Add an entry to `faults`, copying an existing one. Fields:
   - `brand`: `smeg`, `bosch`, `siemens`, `samsung`, `lg`, `defy`, `electrolux` or `aeg` (add a brand under `brands` first for another make, named as in `brandsServiced`).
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
