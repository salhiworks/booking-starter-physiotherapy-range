# Make this starter yours — the Claude Code prompt

Fill in the four lines at the top, then paste the whole prompt into a Claude Code session opened in
this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this physiotherapy clinic starter for my clinic.

Clinic name: <YOUR CLINIC NAME>
City and area: <CITY, AREA, PROVINCE/STATE>
Time zone (IANA): <e.g. America/Vancouver>
How I work, in a few words: <e.g. one room near the park, lots of runners, evenings, plain explanations>

Follow CLAUDE.md (already loaded in this session — no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts — name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html — the clinic name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts — rewrite every DEFAULT text for my clinic: the name and the line beside it;
   what I do and where; the headline, the sentence, main button and second link; every section's
   label; "What brings you in?" (heading, line, the six answers — a short answer in the patient's
   words, why that appointment fits, and the appointment it points to by name or a word from it —
   keep the disclaimer and adapt its emergency number to my country); the appointments heading,
   line and the three facts (how patients pay, receipts, cancellations — only what is true for me);
   the first visit (heading, line, the steps with rough minutes, the appointment it describes, the
   dial's words); the clinic (my own words; what to wear; what to bring; how patients under 18
   book); the questions & policies (my real policies — referrals, receipts, cancellations); the
   booking heading and introduction; the visit note (door, lift, transit, parking); the footer line
   and the search title and description.
   Keep field ids, types, limits and photos. Keep the sample photos (they stay labelled "Sample
   photo" until I upload my own).
   Keep the honesty rules: one booking is one appointment for one patient, in person at my one
   clinic; no home visits, video appointments, packages or plans of care sold in advance; never
   promise a recovery, a timeline, pain relief or a result, and never diagnose; no registration,
   degrees, certifications, years in practice, insurer direct billing, reviews or testimonials
   unless I tell you they are true; nothing is paid online and there are no deposits; the booking
   note is for scheduling only and asks for no health details; no appointment lengths or prices
   written into the copy.
   Keep the copy SHORT — a sentence where the sample has one.
4. Only if tape blue clearly doesn't fit my brand (otherwise skip this step): change the default of
   brand.accent in src/content/site.ts (a BRIGHT colour that keeps dark ink text #102131 at 4.5:1 —
   a light teal, a soft green, a warm sand) and both colours in src/admin-theme.css. The plaster
   pages and navy bands are part of the design and stay.

Do not change the layout, the booking flow, src/lib/engine.ts, src/lib/preset.ts,
src/lib/services.ts, src/demo/, supabase/, booking-engine.lock.json or package.json. Do not invent
appointments, prices, opening hours or credentials I haven't told you about — appointments, prices and
hours are set in the dashboard. When done, run npm run build and fix any error, then show me the
result with npm run dev.
```

## After the prompt

- **Your appointments:** dashboard → Services. One booking is one appointment with you, for one
  patient and one kind of appointment. The time shown is the time in the treatment room; the buffer
  after it is your notes and a fresh table.
  - **Kinds.** The page reads each appointment's kind from the words in its name (then its
    description): *discovery, meet, free consultation, intro* → **Start here** (listed first);
    *sport, running, athlete, return to sport/play* → **Sport**; *assessment, initial, evaluation,
    new patient, first visit* → **First visit**; *follow-up, treatment, session, rehab, therapy,
    visit, manual, exercise* → **Treatment**. The start-here appointment and every appointment
    whose name says it assesses (*assessment, initial, evaluation, new patient, first visit*) form the
    booking sheet's and the price list's **First visits** group; everything else is **Treatment**.
  - **Descriptions.** Keep them to one or two short sentences saying what the appointment covers:
    the price list shows the part before "Good for:" and the "Good for" line under it.
  - **Prices.** A fixed price is the appointment; tick "from" if the price depends on what you agree
    in the room; 0 is shown as *Free* (the discovery visit). Nothing is paid online. Packages and
    plans of care are not supported — a patient books each appointment.
  - **Who it's for.** End a description with `Good for:` — `Good for: runners and team-sport
    players`. Describe a situation, never a promised result.
  - **Confirmation.** The sample reviews every request before confirming it (dashboard → Settings,
    the confirmation setting): the patient sees "Request received" and you confirm or decline it.
    Switch it off and a correct email code books the time at once ("Your appointment is booked").
- **What brings you in?:** Website → that section. Each answer names an appointment by its exact name
  or a word from it ("Assessment"); the card shows that appointment's live length and price and a Book
  button. The answer is never written into the booking. An answer whose appointment you no longer
  offer keeps its words and shows no Book button.
- **Your first visit:** Website → that section. The steps' minutes are a rough guide that splits the
  dial; the figure in its centre is the appointment's real length from Services.
- **Headings:** wrap a word or two in *asterisks* to set them light (and in your accent colour on the
  navy bands).
- **Photos:** Website → each section. Use only your own photos. The "Sample photo" label disappears
  from each one you replace.
- **Patients under 18:** a parent or guardian books with their own details and comes to the
  appointment; the booking note asks only for a first name and scheduling details — never symptoms,
  diagnoses or other health details.
- **Online booking:** dashboard → Settings, once email sending works (see BOOKING_ENGINE.md).
