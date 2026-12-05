# Design: Happy Appliances

The award pass (December 2026) on top of the taste-kit build. This file keeps later passes
consistent. Facts still come only from `src/data/business.json` (see AGENTS.md).

## Brief

- **Subject:** Happy Appliances, an independent Cape Town appliance repair company, authorised by
  Smeg South Africa since 2024. Repairs on-site, all other major brands once out of warranty.
- **Audience:** Cape Town households (Atlantic Seaboard, Constantia, Southern Suburbs) with a
  broken washing machine, fridge, oven, dishwasher, dryer or microwave. Mostly on a phone, mostly
  in a hurry, often arriving from Google Ads.
- **Job:** get a repair booked. Everything else is evidence for that one action.
- **Constraints:** AGENTS.md wins over the design. No invented facts, under 50 KB of client
  JavaScript on content pages, no new dependencies without a reason, lifestyle photography only.
- **Theatre:** a local service. No loader, no WebGL, no smooth-scroll library. The craft goes
  into type, the sentence form, hover feedback and the page-to-page transition.

## Concept

Three candidates, from different territories:

|     | Concept                                                                                                                                                     | Anchor                                                                                                      | Orig | Fit | Feas | Port (low is good) |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ---- | --- | ---- | ------------------ |
| A   | **One sentence books a repair.** The hero is a sentence with three blanks (appliance, fault, suburb) that the visitor fills in, and it becomes the booking. | The booking process asks for exactly the appliance, the fault and the suburb (homepage FAQ, `BookingForm`). | 4    | 5   | 5    | 2                  |
| B   | Plugged back in: the logo's plug mark seats into its socket as the page loads and every section "powers on".                                                | The logo is a plug inside a power ring.                                                                     | 3    | 3   | 4    | 3                  |
| C   | The route: a day's call-outs drawn as one line across the suburbs we serve.                                                                                 | The served suburbs (`src/content/suburbs`).                                                                 | 4    | 3   | 3    | 2                  |

**Chosen: A.** It is the business's real first conversation ("what's broken, and where are
you?"), it does the site's one job, and it works with motion off.

```
Idea:        Tell us what's broken in one sentence, and that sentence is your booking.
Metaphor:    the job card a technician fills in on the phone: three blanks, written in blue.
Signature:   the hero sentence "My [washing machine] [won't drain]. I'm in [Claremont]." The blanks
             are real <select>s. At rest they cycle through real appliances, faults and suburbs, and
             the photograph beside them changes with the appliance. "Book this repair" carries the
             three answers into the booking form.
Emotion:     "oh, they get it": calm, competent, already listening.
Motion verb: click into place. Short travel, a firm stop, like a plug seating. Words roll up out
             of a mask and settle; photos are uncovered from the foot.
Screenshot:  the hero at 1366: the sentence in big type with three blue underlined blanks, and the
             matching kitchen or laundry photo beside it.
```

## System

**Palette** (logo blue and green on the existing warm ground)

| Role                                 | Hex       | Use                                                                |
| ------------------------------------ | --------- | ------------------------------------------------------------------ |
| ground                               | `#f8f6f1` | page background                                                    |
| ink                                  | `#0f1214` | text                                                               |
| muted                                | `#4e5356` | secondary text (7.4:1 on ground)                                   |
| line                                 | `#ddd8cd` | rules                                                              |
| blank (logo blue)                    | `#264b96` | the sentence's blanks and the "written in" marks (7.6:1 on ground) |
| action (logo green, darkened for AA) | `#0a7a02` | buttons and links (5.1:1 with white)                               |

**Type.** One family, Hanken Grotesk (self-hosted, SIL OFL). The sentence is display type: weight
500, `clamp(38px, 3.9vw + 22px, 80px)`, leading 1.02, tracking -0.04em. The H1 sits above it at
heading size, because it is the SEO statement and the sentence is the picture. Body 16 to 18 px,
leading 1.5.

**Grid.** The kit's 12 columns (1280 container, 80 px gutters at 1440, 24 px on a phone). The
hero: copy on 7 columns, photograph on 5. Sections vary: index list (repairs), statement, sticky
photo chapters (how), split list and photo (care), one large quote with two beside it (reviews),
split (FAQ, booking).

**Shape.** The kit's soft radius scale (8, 12, 20). The blanks have no box: an underline only.

**Motion.** One ease (`--ease`, cubic-bezier(.2,.8,.2,1)); a second, slightly firmer settle
(cubic-bezier(.2,1.25,.3,1)) only for things that "seat". Words 420 ms, photos 760 ms, stagger
60 ms. Page to page: a cross-document view transition (no JavaScript); the old page lifts away,
the new one settles up 12 px. Everything is off under reduced motion.

**Idle state.** The hero sentence keeps cycling (every 3.6 s) while the visitor does nothing. It
stops for good the moment they touch a blank, pauses on hover and when the hero is off screen,
and never runs under reduced motion. Below the hero the page is still at rest on purpose; the
hovers and the photo chapters carry the life.

**Hover, focus, press (one treatment per role).**

- Buttons: the arrow travels and the button settles 1 px; press scales to .98.
- Index rows (repairs): the name slides 12 px and a blue underline draws from the left.
- Blanks: the underline thickens; focus draws a ring round the word.
- Utility links (footer, legal): colour and underline only.

## Composition

```
HERO  [h1 small: Appliance repairs in Cape Town / Authorised by Smeg South Africa]   [photo  ]
      [My washing machine won't drain.                                            ]   [changes]
      [I'm in Claremont.                                                          ]   [with   ]
      [Book this repair ->]  or call 021 ...                                          [blank 1]
      [small lead: independent, since 2024, call-out, quote first]

REPAIRS (index list)  h2 left, then full-width rows: big name ........ note ........ ->

PROMISE (statement)   one sentence, words highlight as they scroll

SMEG (split)          h2 + text | rows

HOW (photo chapters)  sticky stage, three chapters

CARE (split)          rows with prices | photo

REVIEWS               [ one large quote, 7 cols ] [ two stacked, 5 cols ]

FAQ (split) / BOOK (split, the form the sentence fills in) / FOOTER (dark)
```

**Genericness test.** A generic build lands on a photo hero with a headline card and two
buttons (that is what the site had). Changed: the headline card became the sentence form; the
repairs photo was dropped for an index list, since the hero now shows the rooms; the three equal
review cards became one large quote and two smaller.

## Placeholders and assumptions

- The fault phrases in the sentence are symptoms a customer would say, taken from the faults the
  site already lists per appliance. The owner should check them.
- The suburbs in the sentence are the published suburb pages.
- All photographs are owner-supplied (most AI-generated, disclosed in the footer).
