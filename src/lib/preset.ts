import type { Preset } from '@profitstudio/booking-engine';

/**
 * Fulcrum's own preset (INTEGRATION.md §5): the sample appointments, hours and policies preview mode
 * shows, and the starter set the dashboard offers an owner who has no services yet
 * (<BookingAdmin presets>). Prices are in Canadian dollars, in cents.
 *
 * WHAT A BOOKING IS HERE. One booking = ONE appointment: a reserved block of the one physiotherapist's
 * time, for ONE patient, for one kind of appointment, on the clinic's one calendar, in person in the
 * treatment room at the clinic's fixed address. Its length is the time in the room; the buffer after
 * it is the physiotherapist's notes and a fresh table for the next patient.
 *
 * WHAT A PRICE IS HERE. The engine has one price per service: the price of THAT appointment, paid at
 * the clinic — never online, no deposits, no packages or plans of care sold in advance. Free is the
 * short discovery visit. The clinic gives a receipt the patient can submit to an extended health plan;
 * it does not bill insurers directly.
 *
 * In clinic only: no home visits, no virtual care (the engine's emails print the clinic's address as
 * the place of every appointment and carry no link).
 *
 * Honest health copy: a description says what the appointment COVERS, never an outcome — no promised
 * recovery, timeline, pain relief or diagnosis, no "fix", no invented physiotherapist name,
 * registration number, degrees, years, insurer partnerships, reviews or testimonials. A description may
 * end with "Good for: …" — who it usually suits. The website shows it as its own line.
 *
 * The website reads each appointment's KIND (intro · assessment · treatment · sport) from its name
 * (src/lib/services.ts) — to group the booking sheet and the price list and to answer "What brings
 * you in?".
 */
export const sitePreset = {
  id: 'physiotherapy',
  label: 'Physiotherapy Clinic',
  terminology: { customer: 'patient', customers: 'patients', booking: 'appointment', bookings: 'appointments' },
  previewBusiness: {
    name: 'Sample Physiotherapy Clinic',
    currency: 'CAD',
    locale: 'en-CA',
    contact: {
      email: 'hello@example.com',
      phone: '+1 416-555-0100',
      address: '100 Example Street, Toronto, ON',
    },
  },
  policies: {
    slotIntervalMinutes: 15,
    minNoticeMinutes: 720,
    maxAdvanceDays: 42,
    autoConfirm: false,
    requirePhone: true,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // One physiotherapist, one treatment room: early starts and evenings on alternate weekdays (before
  // and after work), a short Friday and a Saturday morning; closed on Sundays.
  workingHours: [
    { weekday: 1, start: '08:00', end: '19:00' },
    { weekday: 2, start: '10:00', end: '19:00' },
    { weekday: 3, start: '08:00', end: '19:00' },
    { weekday: 4, start: '10:00', end: '19:00' },
    { weekday: 5, start: '08:00', end: '15:00' },
    { weekday: 6, start: '09:00', end: '13:00' },
  ],
  services: [
    {
      name: 'Discovery Visit',
      description:
        'Fifteen free minutes in the treatment room to ask whether physiotherapy fits what you’re dealing with. A conversation only — no assessment or treatment. Good for: deciding whether to book',
      durationMinutes: 15,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Initial Assessment',
      description:
        'Your first full appointment: what happened and what you want to get back to, how you move, what we found in plain words, and a first treatment with exercises to take home. Good for: anything new to us',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 14000,
      priceFrom: false,
    },
    {
      name: 'Follow-up Treatment',
      description:
        'Hands-on treatment, your exercises checked and moved on, and the plan adjusted to how the week went. Good for: patients already assessed here',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 9500,
      priceFrom: false,
    },
    {
      name: 'Extended Follow-up Treatment',
      description:
        'The same as a follow-up, with time for more than one area or a longer exercise session. Good for: two areas, or a slower pace',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 12000,
      priceFrom: false,
    },
    {
      name: 'Running & Sport Assessment',
      description:
        'A first appointment built around your sport: the history, then the movements it asks of you — hopping, landing, single-leg strength — tested in the room, and a plan for training around it. Good for: runners and team-sport players',
      durationMinutes: 75,
      bufferAfterMinutes: 15,
      priceCents: 17500,
      priceFrom: false,
    },
    {
      name: 'Return-to-Sport Session',
      description:
        'Harder, sport-shaped exercise once the basics are in place, with the next steps agreed together. Good for: patients assessed here who are building back to sport',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 12500,
      priceFrom: false,
    },
  ],
} satisfies Preset;
