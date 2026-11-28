---
title: "Where Happy Appliances has done jobs (from Bigin)"
type: research
para: project
created: 2026-11-28
source: Zoho Bigin, Pipelines module joined to the contact's Mailing City
tags:
  - bigin
  - areas
  - local-seo
---

# Where we have done jobs

Counts of Bigin pipeline records (jobs) by the customer's **Mailing City**, for the three areas the website concentrates on. "Completed" means stage **Closed Job Complete**. "All" includes declined assessments, quotes that expired, unable-to-repair and jobs still open.

**Read these as lower bounds:**
- The suburb is typed free-text on the contact record (spellings and capitals vary), so matching uses word stems and some records will be missed.
- Records start in May 2023.
- Only the three focus areas plus a few neighbours were counted. The Northern Suburbs, Durbanville, Table View and Somerset West also appear in the contact list, but they were not counted.
- Counts include jobs from SMEG tickets and other referrers, not only direct customers.
- Only counts are recorded here. No customer names, addresses or phone numbers.

## Atlantic Seaboard

| Suburb | Completed | All |
|---|---|---|
| Sea Point | 21 | 24 |
| Green Point (incl. Mouille Point) | 14 | 17 |
| Camps Bay | 16 | 18 |
| Hout Bay | 12 | 20 |
| Fresnaye | 9 | 10 |
| Bantry Bay | 6 | 10 |
| Clifton | 3 | 4 |
| Bakoven | 2 | 2 |

## Constantia and surrounds

| Suburb | Completed | All |
|---|---|---|
| Constantia | 13 | 18 |
| Bishopscourt | 5 | 7 |
| Meadowridge | 3 | 3 |
| Tokai, Bergvliet | 0 | 0 |

## Southern Suburbs

| Suburb | Completed | All |
|---|---|---|
| Claremont | 6 | 7 |
| Wynberg | 4 | 6 |
| Plumstead | 4 | 6 |
| Rondebosch | 3 | 4 |
| Newlands | 1 | 2 |
| Pinelands | 6 | 7 |
| Observatory | 3 | 4 |
| Muizenberg | 3 | 4 |
| Diep River | 2 | 2 |
| Mowbray | 1 | 2 |
| Kenilworth | 0 | 0 |

## Adjacent (City Bowl, Deep South)

Gardens 10 completed (11 all), Oranjezicht 5 (6), Vredehoek 4 (8), Higgovale 3 (4), Tamboerskloof 2 (2), Noordhoek 8 (9), Woodstock 4 (4).

## What this means

- **The Atlantic Seaboard is the strongest area by far** (about 100 jobs across eight suburbs), led by Sea Point and Green Point.
- **Constantia is the strongest single suburb in the south** (13 completed), with Bishopscourt and Meadowridge behind it.
- **The Southern Suburbs are thin** (single digits per suburb). If it is a growth target, it needs more than a page: Google Business Profile service areas, reviews from Claremont and Wynberg customers, and a presence with the managing agents in those suburbs.
- **Gardens, Oranjezicht and Vredehoek (City Bowl)** have as many jobs as some focus suburbs. They are worth a page if you want them.
- **Tokai, Bergvliet and Kenilworth** have no jobs on record, so they are listed as "also covered" rather than given pages.

## How this was pulled

COQL query on the Pipelines module, for example:

```
select Stage, Closing_Date from Pipelines
where Contact_Name.Mailing_City like '%onstantia%'
```

Stems drop the first letter so that capitals do not matter. Jobs without a linked contact are not counted.
