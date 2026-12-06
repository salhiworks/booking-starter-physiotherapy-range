# Physiotherapy Clinic Booking Website — "Range" Starter

A finished, premium booking website for an independent physiotherapy clinic run by one
physiotherapist, one patient at a time, ready to make your own with Claude Code and publish on
Hostinger. It ships as **Fulcrum Physiotherapy**, a fictional one-room clinic above Roncesvalles
Avenue in Toronto:

- a one-page website measured like a joint: every section opens on a small **goniometer** — the clear
  protractor a physiotherapist lays along a joint — reading a larger angle than the last (30° · 60° ·
  90° · 120° · 150° · 180°), so the reader moves through the full range on the way to booking. A first
  screen ("Unhurried physiotherapy, *a full hour to start.*"), **Book an appointment** and live facts
  (the initial assessment's length and price, follow-ups from the lowest price, open now) read off a
  large goniometer that sweeps to 120° over a half-disc photograph; **what brings you in?** — six plain answers, each
  suggesting ONE appointment with its live length and price (never a diagnosis; a line says what to do
  in an emergency); **appointments & prices** in two groups; **your first visit, minute by minute** —
  the owner's steps drawn as a dial around the assessment's live length; the clinic measured beside a
  tall strip of photograph (what to wear, what to bring, under 18); short questions (sample policies, labelled);
  booking on the arc opened flat; visit with the week as a range chart; a 0–180° ruler footer with the sections at their angles — from 320 px phones to ultrawide;
- online booking — **one appointment per booking** (one patient, one kind of appointment), a day and
  time, contact details and an optional scheduling note, and an emailed 6-digit code; requests are
  reviewed by the clinic before they are confirmed (switchable in the dashboard);
- the owner dashboard at `/admin/` — appointments, services and prices, hours and closures, email
  health, and the website's own text, photos and accent colour.

The look — *Range*: plaster and linen pages, one cool window-light band, navy bands like a treatment
table, and one owner-editable **tape blue** (the colour of kinesiology tape) that carries ink text;
Sora for headings and figures with Public Sans for reading; one ornament, the goniometer.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine)
**2.0.1** (pinned) with your own Supabase project and Resend for email. Prices show in Canadian
dollars (`en-CA`) in the sample; the currency and locale are the dashboard's Business settings.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then manage it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser — nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in
[`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your clinic. Claude edits a short list of files
(name, city, words, colours) — the booking system, the dashboard and the layout stay as they are.

Appointments, prices, hours and contact details are **not** code: you set them in the dashboard once
the booking backend is connected. The page reads each appointment's kind from the words in its name
(start here · first visit · sport · treatment — see `CUSTOMIZE.md`). **Your own photographs** go in
the dashboard → Website. Each sample photo stays labelled "Sample photo" until you replace it. Your
registration, degrees, years in practice and insurer arrangements are yours to add if they are true:
the starter invents none, and it never shows a review, a testimonial or a result it doesn't have.

**A booking is one appointment in the treatment room.** The booking engine books single appointments
on one calendar — one physiotherapist, one patient, one kind of appointment, in person at one
address. There are no home visits, no video appointments, no packages or plans of care sold in
advance: a patient books each appointment. The site promises no recovery, timeline or pain relief and
makes no diagnosis. The booking form asks only for a name, an email and a phone number, plus an
optional note that says plainly it is for scheduling only — **never symptoms, diagnoses or other
health details**. For a patient under 18 a parent or guardian books. The engine does not take
payments or deposits, bill insurers, keep clinical records or schedule several practitioners (see
*What the engine does not do* in `CLAUDE.md`).

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you
exactly what is left for you to do (your dashboard login and the two email secrets). Full steps:
the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or
`node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in
Hostinger — the Resend key lives only in Supabase's Edge Function secrets.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it
(Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The clinic's name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and photos |
| `src/styles/tokens.css` | The design's colours, type, the goniometer sizes and spacing (one file); `DESIGN.md` explains the system |
| `src/components/` | The website (`Hero` (the first screen and live facts), `Chooser` (what brings you in?), `Services` (appointments & prices), `FirstVisit` (the dial), `Clinic`, `GoodToKnow`, `Visit`…), the ornament (`Goniometer.tsx` — the scale and the section labels, `Mark.tsx`, `Emphasis.tsx`) and the booking flow (`src/components/booking/`) |
| `src/lib/preset.ts` | The sample appointments and hours used by preview mode and offered in a new dashboard |
| `src/lib/services.ts` | How appointments find their kind (by the words in their names), how the page's words find an appointment, "Good for:", lengths and prices |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data — used only by `dev:demo` / `build:demo`; a normal build contains none of it |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md` | The Pexels photos (Pexels License), credited file by file |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists — http://localhost:5401
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed — see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi).
Photographs and other third-party assets keep their own terms, listed in [`ASSETS.md`](ASSETS.md)
(the photographs file by file in [`PHOTOS.md`](PHOTOS.md)).
