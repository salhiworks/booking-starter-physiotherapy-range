# Range — the design system

**The idea.** A quiet treatment room in daylight, and the goniometer — the clear protractor a
physiotherapist lays along a joint to measure how far it moves. Physiotherapy is about range: where
movement stops today, and how it changes. So the page is measured like a joint: every section opens on
a small goniometer reading a larger angle than the last (30° · 60° · 90° · 120° · 150° · 180°), and
the reader moves through the full range on the way to booking. Calm, exact and warm — plaster walls,
linen, a navy treatment table — never a hospital, never a gym.

## Colour (`src/styles/tokens.css`)

| Token | Value | Role |
|---|---|---|
| `--paper` (plaster) | `#f5f2ec` | The reading pages — the first screen, appointments & prices, the clinic, visit |
| `--paper-2` (linen) | `#ebe5dc` | Questions; frames while loading |
| `--mist` (window light) | `#e1e8e8` | "What brings you in?" — the one cool, pale band |
| `--raised` | `#fdfcfa` | Cards, inputs, the booking sheet |
| `--navy` (the treatment table) | `#132a3e` | "Your first visit" (the hour), the booking band, the sheet's header, the footer |
| `--ink` / `--ink-soft` / `--muted` | `#102131` / `#2e3d4c` / `#56626e` | Text (14.6 · 9.9 · 5.6 : 1 on plaster; muted ≥ 4.98 on linen and mist) |
| `--accent` (tape blue) | `#3cb4d6` | **Owner-editable.** The colour of kinesiology tape: every main button, the goniometer's moving arm and reading, the chosen answer, the hour's segments, selected days and times. A BRIGHT colour that carries INK text (checked at 4.5:1 against `#102131`; the original is 6.77:1). Never text on the light pages; on navy it is text-safe (6.08:1) and sets the emphasised words. |

## Type

- **Sora** (variable, 100–800) — headings, the large figures (lengths, prices, degrees), the wordmark.
  Geometric and round like the goniometer's dial; headings at 500 with tight tracking, emphasised
  words (`*asterisks*`) dropped to a light 250 — the movement eased, never louder. On navy the
  emphasised words also take the accent.
- **Public Sans** (variable, with italic) — reading text, labels, buttons and small figures; plain,
  institutional and very legible, as a clinic's paperwork should be.

Neither face is used elsewhere in the collection.

## The one ornament: the goniometer

A half-circle scale — fine ticks every 10°, a longer one every 30° — with a fixed arm along 0°, a
pivot, and a moving arm at the section's angle, its reading in Sora (`090°`). It is the section
label of every section (small, beside the label text) and the mark (a goniometer at 120°). It is also
the page's architecture, opening wider as the page goes on:

- **First screen — the instrument itself.** One large goniometer is the composition: the half-circle
  scale with its 0/30/…/180 numerals, a tape-blue band from 0° to 120°, the arm sweeping to 120° on
  load (static under reduced motion), and the photograph cut to a half-disc inside the scale (a 2:1
  plate). The live facts are its readings — the initial assessment at the 0° end, follow-ups at the
  180° end, open now beside the arm — still text, still live.
- **Booking — the arc opened flat.** The navy band has no photograph: the scale is drawn straight to
  180° and the three steps stand on it at 30°, 90° and 150°.
- **Footer — the ruler.** A 0–180° ruler across the page, each section a link at its own angle
  (Top 000° … booking 180°); the name sits under it at a normal size.

All ornament is decorative (`aria-hidden`); the text carries every word.

## Sections

1. **First screen (plaster)** — kicker (Physiotherapy · Roncesvalles, Toronto), the h1 "Unhurried
   physiotherapy, *a full hour to start.*", one sentence, Book an appointment, "What brings you in?",
   three live facts from the engine (the initial assessment's length and price · follow-ups from ·
   open now) read off the large goniometer that fills the first screen, its half-disc plate a
   photograph of a shoulder moved through its range. On phones the facts become a row under the arc.
2. **What brings you in? (mist, 30°)** — six answers as large radio rows (a new injury · it's been
   months · after surgery · from sport or running · already a patient · not sure physio is for me);
   the chosen answer suggests ONE appointment by name — live length, price, what it covers, "Good
   for", Book (the sheet opens on that appointment; the answer is never written into the booking
   note — even a plain situation is health information). Never a diagnosis: a line says it only suggests a
   type of appointment, and what to do in an emergency. A 3:2 photograph beside the heading.
3. **Appointments & prices (plaster, 60°)** — two groups (First visits · Treatment), each appointment
   a row: name, what it covers, Good for, then its length and price set large in Sora, Book. Three
   facts under it: paid at the clinic, receipts for extended health plans (no direct billing), cancel
   with 24 h notice.
4. **Your first visit (navy, 90°)** — the hour as a dial: a full circle split into the owner's steps
   (talk · look · explain · start), each segment in tape blue, the centre the initial assessment's live
   length; the steps listed beside it with their minutes; pointing at a step (or its segment) lights
   it and dims the rest — the list itself carries every word, so nothing depends on the pointer. A 4:5 photograph of a straight-leg raise.
5. **The clinic (mist, 120°)** — "Where you'll be *treated.*": the room as a tall 2:3 strip of
   photograph (sticky beside the text on wide screens), and the room measured — "What the room has",
   one ruled line per thing with a scale tick (owner-editable lines "Thing — detail") — then a few
   sentences, what to wear, what to bring, under 18.
6. **Questions (linen, 150°)** — "Before your *first appointment.*": short answers, labelled
   "Sample policies" until edited.
7. **Booking (navy, 180°)** — the full range reached: no photograph; the arc opened flat into a
   straight 0–180° scale with the three steps (choose · pick a time · send your request) standing on
   it, then the main action. On phones the scale turns vertical down the steps.
8. **Visit (plaster)** — "Hours *& directions.*": the week drawn as a range chart (one row per day,
   its open hours a tape-blue bar on the clinic's own scale, the hours written beside it, today
   marked, closed days hatched) beside a raised address card (address, phone, email, directions,
   finding the door).
9. **Footer (navy)** — the 0–180° ruler with the page's sections at their angles, the name at a
   normal size, contact, the visit link, © and owner login.

## Motion

The first screen's arm and band sweep 0° → 120° once; section goniometers settle to their angle as they
arrive; photographs rise a little; the hour's segments light on hover/focus. All off under
`prefers-reduced-motion` (nothing hidden without `html.js-reveal`).

## Layout

One centred shell (`--page-max: 100rem`). Breakpoints: 960 (header nav, two-column first screen, the
chooser's answers beside the suggestion, the hour's dial beside its steps, the readings on the arc,
the horizontal footer ruler) and 1200 (wider gutters); from 640 the clinic strip sits beside the room
list and the booking scale lies flat. The first screen's arc is sized from the viewport height so the
whole goniometer and the action fit one screen at ≥ 960 px. Photographs have a 6 px radius (a softened clinic corner), cards 10 px, buttons
are pills; 44 px targets everywhere; no horizontal overflow from 320 px.
