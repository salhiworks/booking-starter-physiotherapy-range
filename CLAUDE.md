# Physiotherapy Clinic "Range" Starter — project rules

A one-page booking website for an independent physiotherapy clinic run by one physiotherapist who
sees one patient at a time in one treatment room, shipped as **Fulcrum Physiotherapy** (a fictional
clinic above Roncesvalles Avenue in Toronto, `America/Toronto`, CAD, `en-CA`: a free discovery visit,
an initial assessment, a running & sport assessment, follow-up and extended follow-up treatment and a
return-to-sport session — one patient and one appointment per booking, in person at one fixed
address) for the owner to make their own. Its identity lives in `src/site.config.ts`; `CUSTOMIZE.md`
is the prompt that personalizes it. Built around **@profitstudio/booking-engine** **2.0.1** (pinned;
lock in `booking-engine.lock.json`). The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md` — the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` — the full contract. It wins on technical points.
- `DESIGN.md` — the visual system. `PHOTOS.md` — photo sources and licences.

## The Live Demo layer — leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace — edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser — the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received — we'll check the calendar and confirm the time shortly.",
  confirmed → "Your appointment is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'` — never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What the engine does not do — never fake it

**One booking = one appointment: a reserved block of the one physiotherapist's time, for ONE
patient, for one kind of appointment, on one calendar, in person in the treatment room at the
clinic's fixed address.** Its length is the time in the room; the buffer after it is the
physiotherapist's notes and a fresh table. Prices are paid at the clinic — never online, no deposits.
Requests wait for the clinic's review (`autoConfirm: false` in the preset) and the flow says
"request"; the owner may switch to confirming on the code in the dashboard, and the flow then says
"booked".

**In the clinic only.** There are no home visits, mobile appointments, video or phone consultations,
group classes, second practitioners, capacities, waitlists or "spots left" on this site. The
engine's booking emails print the clinic's address as the place of every appointment and carry no
link, so never offer a home, video or phone appointment and never imply two patients share one
booking.

**One appointment, not a plan of care.** Two appointments are two bookings — never present them as a
package, a plan of care sold in advance, a block of sessions, a membership or a combined price. A
patient books each appointment; nothing recurring is created.

**No direct billing.** The clinic gives an itemised receipt the patient may submit to their own
extended health plan. Never claim direct billing, a partnership with an insurer, coverage, a
"covered by most plans" line or a referral requirement the owner hasn't stated.

**Kinds are read from names.** The sample appointments are ordinary engine services; the website only
reads their KIND (intro · sport · assessment · treatment, in that test order) from the words in the
name (`src/lib/services.ts`) — to group the booking sheet and the price list (first visits ·
treatment), to list the discovery visit first, and to give the hero its facts (the first assessment,
follow-ups from the cheapest treatment). "What brings you in?" and the first-visit dial link to an
appointment with `serviceFor` (the exact name, else a name containing the owner's words from the
start of a word, else the first appointment of the kind the words name; with none, no Book button).

**Honest health copy.** Never promise or imply an outcome: no recovery, timeline ("back to running in
6 weeks"), pain relief, "fix", cure or success rate. Never diagnose — "What brings you in?" only
suggests a type of appointment, and its disclaimer (not advice or a diagnosis; call 911 or go to the
nearest emergency department for sudden severe pain, numbness, chest pain or a fall with a head
injury) stays on the page. Never invent the physiotherapist's name, registration with a regulatory
college, degrees, certifications, years in practice, hospitals or teams, reviews, testimonials or
star ratings. The *Good for:* line names a situation ("runners and team-sport players") — never a
result. Every stock photo is labelled and never presented as the clinic, its physiotherapist or a
patient.

**No health information in a booking.** The booking form asks for a name, an email and a phone
number — nothing else. The notes field is **Anything we should know (optional)** with the helper
"For scheduling only — for example a preferred time, or that you'll bring plan details for your
receipt. Booking for someone under 18? Add their first name. Please don't include symptoms,
diagnoses, medication or any other health details: we talk about those in person." The chooser's
answer is NEVER written into the note (even "after surgery" is health information): its Book opens
the sheet on the appointment only. Never add a field for a date of birth, health card number,
symptoms, injury, medical history, insurer, policy number, referral or file uploads. A patient under
18 is booked by a parent or guardian with their own details, who comes to the appointment.

A new booking feature needs a new engine version — never custom database code or browser-side logic:

- several practitioners or rooms, group classes, capacities, waitlists;
- home or virtual appointments with a per-service location or a meeting link;
- linked or recurring bookings, plans of care, packages, memberships or gift cards;
- deposits, cancellation fees, online payment or insurer direct billing;
- patient accounts, intake or consent forms, clinical notes, health records or file uploads.

Proposed engine work: `docs/ENGINE-PROPOSAL-physiotherapy.md` in the Niche Pack workspace.

## Where things live

| What | Where |
|---|---|
| Engine instance (preview: name, `America/Toronto`, placeholder contact) | `src/lib/engine.ts` |
| This site's preset (sample appointments, hours, policies; "patients"/"appointments") — also the dashboard's starter set | `src/lib/preset.ts` (`sitePreset`) |
| Kind from the name, its label, page order (`indexOrder`), booking-sheet groups (`kinds`), `serviceFor` (words → appointment), `isFirstVisit`, `cheapest`, "Good for:" parsing, length and price terms | `src/lib/services.ts` |
| What the owner can edit (every text and photo — name, descriptor, logo, accent; the hero (what you do, where, headline, sentence, buttons, photo); every section's label; "What brings you in?" (heading, line, the answers — answer, why, appointment — the disclaimer, photo); appointments & prices (heading, line, the three facts); the first visit (heading, line, the steps — title, sentence, minutes — the appointment, the dial's words, photo); the clinic (text, what to wear, what to bring, under 18, photo); questions & policies; the clinic room list; booking words; visit note; footer line; search title and description) | `src/content/site.ts` (`defineSiteContent`) |
| Content store + brand → CSS variable (`--accent`) | `src/lib/content.ts` |
| Design tokens — the ONLY file with raw colours, fonts, sizes, spacing | `src/styles/tokens.css` |
| Base / page / booking styles (tokens only) | `src/styles/base.css`, `site.css`, `booking.css` (note: booking.css owns `.sheet` (the booking dialog), `.rail`, `.parts`, `.part`, `.pick`, `.time`, `.summary`, `.step-title` — the page uses its own names: `.gonio`, `.section-label`, `.facts`, `.answers`, `.answer`, `.suggest`, `.care`, `.appt`, `.hour`, `.dial`, `.steps`, `.clinic`, `.ticks`, `.range-scale`) |
| Sections | `src/components/*.tsx` (Header, Hero `#top` (the large goniometer: arc, half-disc photo plate, live facts as its readings), Chooser `#start` (native radio answers + the suggestion), Services `#appointments`, FirstVisit `#first-visit` (the dial), Clinic `#clinic`, GoodToKnow `#questions`, BookingSection `#book`, Visit `#visit` (week range chart + address card; `weekChart` in `src/lib/hours.ts`), Footer (the 0–180° ruler of section links, the name at normal size)); the goniometer and section labels `Goniometer.tsx`, the mark `Mark.tsx`, emphasis `Emphasis.tsx`; scroll reveals `src/lib/reveal.ts` (`data-reveal`); the section list for header, phone menu and footer is `src/lib/nav.ts` |
| Booking sheet (a modal `<dialog>` at `#book`; Back/Esc/✕ close it) + the `#book` band | `src/App.tsx` (open/close + history, `startBooking(serviceId)`), `src/components/booking/BookingSheet.tsx`, `BookingSection.tsx`, `src/lib/dialog.ts` |
| Booking flow | `src/components/booking/` (BookingFlow = state + engine calls, root `#book-flow`; DayPicker, TimePicker, DetailsForm, CodeStep, Summary, Done) |
| "Open now" + hours changes | `src/lib/useOpening.ts`, `src/lib/hours.ts` |
| Photo variant map | `public/photos/`, `src/content/photoVariants.ts` (generated by `concepts/physiotherapy-range/photo-pipeline/photos.mjs`) |
| Content baked into `index.html` at build | `vite.config.ts` (`publishedSiteContent`) |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved
  `src`/`alt`. Never rename or reuse a field id on a live site — add a new id. Appointments, prices,
  lengths, hours, the address, phone and email are NOT content: they come from the engine. The
  first visit's step *minutes* are the owner's rough guide only; the dial's centre is the
  appointment's real length from the engine.
- `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Every Book button** calls `startBooking()` (App): it opens the sheet, or — while online booking is off,
  unconfigured or failing — leads to the `#book` section and its contact details. A row's, a fact's,
  an answer's or the dial's Book passes THAT service's engine id — never a stored price or id, and
  never a note.
- **Lengths and prices:** always from the engine (`minutesLabel`, `durationLabel`, `priceLabel`, `priceTerms`).
  Never hard-code a service, length, price or id in copy (questions, answers and steps included).
- **Sample photos:** every photo carries a "Sample photo" label until the owner replaces that field
  (`ownerFields`). Never present a stock photograph as the clinic, its physiotherapist or a patient.
- **Default photos:** add variants to `public/photos/` via the photo pipeline, keep the default `src`
  in `site.ts` equal to a key in `photoVariants.ts`, record the source in `PHOTOS.md`. If the
  first-screen default changes, update the `<link rel="preload">` in `index.html` (`imagesizes` must
  match `HERO_SIZES` in `src/components/Hero.tsx`).
- **Policies:** Questions shows a "Sample policies" label until the owner edits `faq.items`.
- **Copy:** short, calm, exact — a sentence where one will do. Canadian spelling in the sample.
  No "pain-free", "guaranteed results", "back in X weeks", "fix", "cure", "#1", "award-winning",
  "covered by insurance", no pressure, no fake urgency, no invented scarcity.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the
  `prefers-reduced-motion` path, every text/background pair at 4.5:1 (`contrast.mjs` in the concept
  folder). The accent is owner-editable and is a BRIGHT colour that always carries INK text (the
  editor checks 4.5:1 against `#102131`): main buttons, the goniometer's moving arm, the chosen
  answer, the dial's segments, selected days and times, the emphasised words on navy. It is never
  text on the light pages. The plaster and linen pages and navy bands are fixed.
- **Composition (DESIGN.md):** plaster, linen, window light, navy; one accent (tape blue); Sora for
  headings and figures (emphasised words light, never louder), Public Sans for reading; the
  goniometer as the one ornament; every section opens with its label at a larger angle; every
  section inside the one centred shell (`--page-max`). The first screen on wide screens is exactly
  one screen tall. Motion — the hero's arm sweeping to 120°, section arms settling, photographs
  rising — is off under `prefers-reduced-motion`; never hide content without `html.js-reveal`.
- The public site stays one page (sections + in-page booking flow); no client-side path routes.

## Commands

```bash
npm run dev                              # http://localhost:5401 (preview mode without a backend)
npm run build                            # tsc -b && vite build (multi-page: / and /admin/)
npm run lint                             # oxlint (supabase/functions is ignored)
npm run dev:demo                         # the Live Demo: in-browser engine + dashboard, nothing sent
npm run build:demo                       # the public Live Demo build — never the production site
npx booking-engine doctor                # project check
npx booking-engine doctor --dist dist    # after a build: scans the output for secrets
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11 — only with the owner's go-ahead.
