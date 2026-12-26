import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the
 * website's own copy and photos: until the owner publishes, the page shows
 * exactly these. Appointments, prices, lengths, hours, the address, phone and
 * email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is
 * stored under it. Add a new id instead.
 *
 * This file is also imported by vite.config.ts (Node), so it imports nothing
 * local. Default photo `src` values are keys of src/content/photoVariants.ts.
 *
 * Range: every section opens on a small goniometer reading a larger angle than the last
 * (30° → 180°) beside a short label (`<section>.label`). Headings may wrap words in *asterisks*:
 * those words are set light (and in the accent on the navy bands).
 *
 * Copy rules (CLAUDE.md): one patient, one physiotherapist, one appointment per booking, in the
 * clinic; no promised outcome or recovery time, no diagnosis, no health details collected; no
 * invented physiotherapist name, registration, degrees, years, insurer direct billing, reviews or
 * testimonials; no home visits, no virtual care, no packages or plans of care sold online.
 */
const SAMPLE_HELP =
  'A “Sample photo” label stays on it until you replace it with your own photo — use only photos you took or have the right to use, with your patients’ written permission. Never present a stock photo as you, your clinic or a patient.';

type Img = { src: string; alt: string; width: number; height: number };
const P = (name: string, alt: string): Img => ({ src: `/photos/${name}-800.webp`, alt, width: 800, height: 1000 });
const L = (name: string, alt: string): Img => ({ src: `/photos/${name}-960.webp`, alt, width: 960, height: 640 });
const EMPHASIS = 'Wrap a word or two in *asterisks* to set them light (and in your accent colour on the dark bands).';
const LINES = 'One per line.';
const LABEL = 'A short label beside the small goniometer that opens this section.';

const label = <S extends string>(section: S, value: string) =>
  ({ type: 'text', id: `${section}.label` as `${S}.label`, label: 'Section label', help: LABEL, default: value, maxLength: 28 }) as const;

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and the accent colour.',
      fields: [
        {
          type: 'text',
          id: 'brand.wordmark',
          label: 'Name',
          help: 'Shown beside the mark in the header and very large in the footer. Up to 40 characters, so your full name fits.',
          default: 'Fulcrum',
          maxLength: 40,
          required: true,
        },
        { type: 'text', id: 'brand.descriptor', label: 'Line beside the name', help: 'One or two words.', default: 'Physiotherapy', maxLength: 28 },
        {
          type: 'image',
          id: 'brand.logo',
          label: 'Logo',
          help: 'Optional. A wide logo on a transparent background, drawn for a light background. It replaces the mark and name in the header.',
          default: null,
          aspectRatio: 4,
        },
        {
          type: 'color',
          id: 'brand.accent',
          label: 'Accent colour',
          help: 'The colour of kinesiology tape: the main buttons, the goniometer’s moving arm, the chosen answer, the first visit’s dial and the chosen day and time. It carries dark text, so pick a BRIGHT, light colour — tape blue (the original), a coral, a light green. Dark colours are refused.',
          default: '#3cb4d6',
          contrastWith: '#102131',
          minContrast: 4.5,
        },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The headline, the main photograph and the two actions. The facts under the buttons come from your Services and opening hours.',
      fields: [
        { type: 'text', id: 'hero.kicker', label: 'What you do', default: 'Physiotherapy', maxLength: 40 },
        { type: 'text', id: 'hero.place', label: 'Where you are', default: 'Roncesvalles, Toronto', maxLength: 40 },
        { type: 'text', id: 'hero.title', label: 'Headline', help: EMPHASIS, default: 'Unhurried physiotherapy, *a full hour to start.*', maxLength: 72, required: true },
        {
          type: 'longText',
          id: 'hero.lede',
          label: 'One sentence',
          help: 'Say what you do — never what it will cure or how fast.',
          default: 'A one-physiotherapist clinic above Roncesvalles Avenue: one patient at a time, a plan explained in plain words, and exercises you can actually do at home.',
          maxLength: 170,
          rows: 2,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', default: 'Book an appointment', maxLength: 28, required: true },
        { type: 'text', id: 'hero.secondary', label: 'Second link', help: 'Leads to “What brings you in?”.', default: 'What brings you in?', maxLength: 32 },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Main photo (wide 2:1)',
          help: `Wide (2:1), shown as the half-circle plate inside the large goniometer: its top corners are rounded away, so keep the people in the middle and lower part of the frame. An assessment in daylight reads best. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/hero-plate-1280.webp',
            alt: 'A physiotherapist in a linen shirt guides a seated woman’s bent arm back at the shoulder, one hand on her shoulder blade, in a light treatment room.',
            width: 1280,
            height: 640,
          },
          aspectRatio: 2,
        },
      ],
    },
    {
      id: 'choose',
      label: 'What brings you in?',
      description:
        'Visitors pick the answer closest to their situation and see one appointment, with its live length and price. Each answer names one of your appointments (or a word from its name). It only suggests a type of appointment — never a diagnosis.',
      fields: [
        label('choose', 'Start here'),
        { type: 'text', id: 'choose.title', label: 'Heading', help: EMPHASIS, default: 'What brings you *in?*', maxLength: 48, required: true },
        {
          type: 'text',
          id: 'choose.intro',
          label: 'Line under the heading',
          default: 'Pick the closest answer and we’ll suggest where to start — you can always choose another appointment.',
          maxLength: 120,
        },
        {
          type: 'list',
          id: 'choose.items',
          label: 'Answers',
          help: 'Up to six. Plain situations, never symptoms or conditions to self-diagnose.',
          itemLabel: 'Answer',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'answer', label: 'Answer', default: '', maxLength: 40, required: true },
            { type: 'text', id: 'detail', label: 'Why this appointment', default: '', maxLength: 150 },
            { type: 'text', id: 'appointment', label: 'Appointment', help: 'The name of one of your appointments, or a word from it.', default: '', maxLength: 60, required: true },
          ],
          default: [
            { answer: 'A new strain or sprain', detail: 'Start with a full assessment: what happened, how it moves now, and a plan you understand before you leave.', appointment: 'Initial Assessment' },
            { answer: 'It’s been bothering me for months', detail: 'The full hour gives time to look at the whole picture — how you sit, work and move — not only where it hurts.', appointment: 'Initial Assessment' },
            { answer: 'After surgery or a cast', detail: 'Bring any notes or exercises you were given. We start with an assessment and build on what your surgeon advised.', appointment: 'Initial Assessment' },
            { answer: 'From sport or running', detail: 'A longer first visit, with time to watch you run, hop or move the way your sport asks you to.', appointment: 'Running & Sport Assessment' },
            { answer: 'I’m already a patient', detail: 'Book your next follow-up. Choose the extended one if you’re working on more than one thing.', appointment: 'Follow-up Treatment' },
            { answer: 'Not sure physio is for me', detail: 'A short, free conversation in the clinic — no assessment or treatment, just whether physiotherapy is the right place to start.', appointment: 'Discovery Visit' },
          ],
        },
        {
          type: 'longText',
          id: 'choose.disclaimer',
          label: 'Small print under the answers',
          default: 'This only suggests a type of appointment — it isn’t medical advice or a diagnosis. Sudden severe pain, numbness, chest pain, or a fall with a head injury? Call 911 or go to the nearest emergency department.',
          maxLength: 260,
          rows: 3,
        },
        {
          type: 'image',
          id: 'choose.photo',
          label: 'Photo (wide 3:2)',
          help: `Wide (3:2), beside the heading. Remove it for text only. ${SAMPLE_HELP}`,
          default: L('choose-move', 'A woman and a physiotherapist do the same squat facing each other, arms out in front, in a bright room with tall windows and a treatment table.'),
          aspectRatio: 3 / 2,
        },
      ],
    },
    {
      id: 'care',
      label: 'Appointments & prices',
      description: 'The words around your appointments. Names, descriptions, lengths and prices are edited in Services — keep descriptions to a sentence or two, ending “Good for: …”.',
      fields: [
        label('care', 'Appointments'),
        { type: 'text', id: 'care.title', label: 'Heading', help: EMPHASIS, default: 'Appointments *& prices.*', maxLength: 44, required: true },
        {
          type: 'text',
          id: 'care.intro',
          label: 'Line under the heading',
          default: 'One patient, one physiotherapist, one appointment at a time. Each price is for that appointment only.',
          maxLength: 120,
        },
        {
          type: 'longText',
          id: 'care.facts',
          label: 'Three facts under the list',
          help: `${LINES} Short, and only what is true for your clinic.`,
          default:
            'Paid at the clinic by debit or credit card — nothing is paid online.\nAn itemised receipt to claim from your extended health plan; we don’t bill insurers directly.\nNeed to change? Please give 24 hours’ notice.',
          maxLength: 320,
          rows: 4,
        },
      ],
    },
    {
      id: 'hour',
      label: 'Your first visit',
      description:
        'The first visit drawn as a dial: your steps split the circle in proportion to their minutes, and the centre shows the live length of the appointment you name.',
      fields: [
        label('hour', 'The first hour'),
        { type: 'text', id: 'hour.title', label: 'Heading', help: EMPHASIS, default: 'Your first visit, *minute by minute.*', maxLength: 56, required: true },
        { type: 'text', id: 'hour.intro', label: 'Line under the heading', default: 'Nothing is rushed, and nothing happens without asking you first.', maxLength: 120 },
        {
          type: 'list',
          id: 'hour.steps',
          label: 'Steps',
          help: 'Two to five. The minutes are an honest guide, not a timetable.',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 28, required: true },
            { type: 'text', id: 'text', label: 'Sentence', default: '', maxLength: 150 },
            { type: 'text', id: 'minutes', label: 'Minutes (about)', help: 'A number, e.g. 15.', default: '10', maxLength: 3 },
          ],
          default: [
            { title: 'Talk', text: 'What happened, what you want to get back to, and anything you’d like us to know. You decide what to share.', minutes: '15' },
            { title: 'Look', text: 'How you move — standing, walking, bending — measured gently, joint by joint. Say stop at any time.', minutes: '20' },
            { title: 'Explain', text: 'What we found, in plain words, and what we suggest — your questions answered before anything else.', minutes: '10' },
            { title: 'Start', text: 'Hands-on treatment if you’d like it, and two or three exercises to take home.', minutes: '15' },
          ],
        },
        {
          type: 'text',
          id: 'hour.appointment',
          label: 'Appointment the dial shows',
          help: 'The name of the appointment whose live length is in the centre of the dial (or a word from it).',
          default: 'Initial Assessment',
          maxLength: 60,
        },
        { type: 'text', id: 'hour.dialLabel', label: 'Words under the dial’s figure', default: 'in the room', maxLength: 24 },
        {
          type: 'image',
          id: 'hour.photo',
          label: 'Photo (portrait 4:5)',
          help: `Portrait (4:5), beside the steps. Remove it for text only. ${SAMPLE_HELP}`,
          default: P('visit-hour', 'A physiotherapist lifts a patient’s straight leg from the treatment table, one hand at the heel and one on the knee.'),
          aspectRatio: 4 / 5,
        },
      ],
    },
    {
      id: 'clinic',
      label: 'The clinic',
      description: 'A tall photograph of the room beside what the room has, a few words about the clinic, what to wear and what to bring.',
      fields: [
        label('clinic', 'The clinic'),
        { type: 'text', id: 'clinic.title', label: 'Heading', help: EMPHASIS, default: 'Where you’ll be *treated.*', maxLength: 56, required: true },
        {
          type: 'longText',
          id: 'clinic.text',
          label: 'A few sentences',
          help: 'In your own words. Add your registration and qualifications only exactly as you hold them — the sample names none.',
          default:
            'An independent, one-physiotherapist clinic on the second floor above Roncesvalles Avenue. One treatment room with tall windows, a door that closes, and time between appointments, so no one is hurried out.',
          maxLength: 300,
          rows: 4,
        },
        { type: 'text', id: 'clinic.roomTitle', label: 'Heading over the room list', default: 'What the room has', maxLength: 40 },
        {
          type: 'longText',
          id: 'clinic.room',
          label: 'What the room has',
          help: 'One per line: the thing, a dash, then a few words about it (e.g. “Treatment table — height-adjustable”). Only what your room really has.',
          default:
            'Treatment table — height-adjustable, so getting on and off is easy\nTall windows — daylight, and blinds that close\nA door that closes — what you say stays in the room\nOpen floor — room to walk, squat and lunge\nMats, bands and light weights — the same kind you can use at home',
          maxLength: 420,
          rows: 5,
        },
        {
          type: 'longText',
          id: 'clinic.wear',
          label: 'What to wear',
          help: LINES,
          default: 'Comfortable clothes you can move in\nShorts or a vest top for a knee or shoulder\nRunning shoes for a sport assessment',
          maxLength: 220,
          rows: 3,
        },
        {
          type: 'longText',
          id: 'clinic.bring',
          label: 'What to bring',
          help: LINES,
          default: 'Any scans, notes or exercises you were given\nYour extended health plan details, for the receipt\nYour questions, written down if that helps',
          maxLength: 220,
          rows: 3,
        },
        {
          type: 'text',
          id: 'clinic.minors',
          label: 'Patients under 18',
          default: 'Under 18? A parent or guardian books with their own details and comes to the appointment.',
          maxLength: 130,
        },
        {
          type: 'image',
          id: 'clinic.photo',
          label: 'Photo (tall 2:3)',
          help: `Tall (2:3), standing beside the room list; on phones it is cut square from its middle. Your treatment room reads best. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/clinic-strip-720.webp',
            alt: 'A light treatment room with a tall window and a cream treatment table; the physiotherapist kneels beside a standing patient, one hand at the back of her knee.',
            width: 720,
            height: 1080,
          },
          aspectRatio: 2 / 3,
        },
      ],
    },
    {
      id: 'faq',
      label: 'Questions',
      description: 'Short answers and policies. Until you edit them they are labelled “Sample policies”.',
      fields: [
        label('faq', 'Questions'),
        { type: 'text', id: 'faq.title', label: 'Heading', help: EMPHASIS, default: 'Before your *first appointment.*', maxLength: 44, required: true },
        {
          type: 'list',
          id: 'faq.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 10,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 400, rows: 3 },
          ],
          default: [
            { question: 'Do I need a doctor’s referral?', answer: 'Not to book with us. Some extended health plans ask for a doctor’s note before they reimburse physiotherapy — please check yours before your visit.' },
            { question: 'Do you bill my insurance directly?', answer: 'No. You pay at the clinic and we give you an itemised receipt to submit to your plan.' },
            { question: 'How many appointments will I need?', answer: 'No one can honestly say before an assessment, and it is different for everyone. After your first visit we talk through a suggested plan, and you decide each step.' },
            { question: 'Should I describe my symptoms when I book?', answer: 'Please don’t. The booking note is for scheduling only — a few plain words about what the visit is for. We talk about your health in person, in the treatment room.' },
            { question: 'Do you do home visits or video appointments?', answer: 'No — every appointment is in person, at the clinic.' },
            { question: 'Cancelling or running late?', answer: 'Please give 24 hours’ notice if you need to change. Running late? Call us — we may need to shorten the appointment to keep the next patient on time.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The closing booking band: the goniometer opened flat, with the three steps along it.',
      fields: [
        label('book', 'Booking'),
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'The full range, *one booking away.*', maxLength: 56, required: true },
        { type: 'text', id: 'book.intro', label: 'Line under the heading', default: 'A 6-digit code from your email sends it. No account, nothing to pay online.', maxLength: 120 },
      ],
    },
    {
      id: 'visit',
      label: 'The clinic address',
      description: 'Hours, address, phone and email come from your Business settings. Add how to find the clinic.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Hours *& directions.*', maxLength: 44, required: true },
        {
          type: 'longText',
          id: 'visit.note',
          label: 'Finding the clinic',
          default: 'Second floor, the blue door between the bakery and the bookshop — there is a lift. The 504 King streetcar stops at Howard Park Avenue; Green P parking is one block west.',
          maxLength: 240,
          rows: 3,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line beside the name', default: 'Physiotherapy in Roncesvalles, one patient at a time.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search & sharing',
      description: 'Search engines and link previews show new text after the website is next deployed.',
      fields: [
        {
          type: 'text',
          id: 'seo.title',
          label: 'Page title',
          help: 'Search engines and link previews show new text after the website is next deployed.',
          default: 'Fulcrum Physiotherapy — unhurried physiotherapy in Roncesvalles, Toronto',
          maxLength: 80,
          required: true,
        },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Page description',
          help: 'One or two sentences for search results. Updated after the next deploy.',
          default: 'A one-physiotherapist clinic in Roncesvalles, Toronto: a full-hour initial assessment, follow-up treatment and running and sport assessments, in person. Book online.',
          maxLength: 180,
          rows: 3,
          required: true,
        },
      ],
    },
  ],
});
