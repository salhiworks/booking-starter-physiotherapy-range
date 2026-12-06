import { formatMoney } from '@profitstudio/booking-engine';
import type { Service } from '@profitstudio/booking-engine';

/**
 * The clinic's appointments. The engine (2.0.1) has no service categories and no per-service metadata,
 * and a service's id is a database UUID this site cannot know when it is built — so everything is read
 * from the service's own engine data:
 *
 *   1. its KIND (intro · sport · assessment · treatment), from its NAME, else its description, else
 *      "other" — it groups the booking sheet and the price list (First visits · Treatment) and lets
 *      "What brings you in?" point at an appointment by kind;
 *   2. who it is GOOD FOR: the part after "Good for:" in the description;
 *   3. its LENGTH: the time in the treatment room; its PRICE: the price of THAT appointment, paid at the
 *      clinic — never online, never a package or a plan of care sold in advance.
 *
 * The site never invents an appointment: an owner who renames, removes or adds services sees exactly
 * the engine's list.
 */
export type SessionKind = 'intro' | 'sport' | 'assessment' | 'treatment' | 'other';

/** Checked in this order: "Running & Sport Assessment" is sport before assessment; treatment comes last. */
const KINDS: { id: Exclude<SessionKind, 'other'>; test: RegExp }[] = [
  { id: 'intro', test: /\b(discovery|meet|free consult\w*|consultation call|intro\w*|get acquainted|is physio\w* right)\b/i },
  { id: 'sport', test: /\b(sports?|running|runners?|athlet\w*|return[- ]to[- ](sport|play|running))\b/i },
  { id: 'assessment', test: /\b(assessments?|initial|evaluation|new patient|first (visit|appointment))\b/i },
  { id: 'treatment', test: /\b(follow[- ]?ups?|treatments?|sessions?|rehab\w*|therapy|visits?|appointments?|manual|exercise)\b/i },
];

export const KIND_LABEL: Record<SessionKind, string> = {
  intro: 'Start here',
  sport: 'Sport',
  assessment: 'First visit',
  treatment: 'Treatment',
  other: 'Appointment',
};

const norm = (s: string | null | undefined) => (s ?? '').trim().replace(/\s+/g, ' ');

function kindFromText(text: string): SessionKind | null {
  for (const k of KINDS) if (k.test.test(text)) return k.id;
  return null;
}

/** "Follow-up Treatment" → treatment; "Running & Sport Assessment" → sport; "Gift Card" → other. */
export function kindOf(service: Pick<Service, 'name' | 'description'>): SessionKind {
  return kindFromText(service.name) ?? kindFromText(lead(service.description)) ?? 'other';
}

/** A FIRST visit: the free discovery visit, or any appointment whose name says it assesses. */
export function isFirstVisit(service: Pick<Service, 'name' | 'description'>): boolean {
  return kindOf(service) === 'intro' || /\b(assessments?|initial|evaluation|new patient|first (visit|appointment))\b/i.test(service.name);
}

/**
 * The name without a bracketed aside ("Initial Assessment (new patients)" → "Initial Assessment"), for
 * tight places. The full name stays in the price list, the booking sheet, the summary and every email.
 */
export function shortName(name: string): string {
  const stripped = norm(
    name
      .replace(/\s*\([^)]*\)\s*/g, ' ')
      .replace(/\s*[—–\-·:|/(),&]+\s*$/g, '')
      .replace(/^\s*[—–\-·:|/(),&]+\s*/g, ''),
  );
  return stripped.length >= 3 ? stripped : norm(name);
}

/** For the booking sheet and the price list: first visits (the discovery visit first), then treatment. */
export interface Kind {
  id: 'start' | 'sessions' | 'next';
  label: string;
  services: Service[];
}

export function kinds(services: readonly Service[]): Kind[] {
  const list = indexOrder(services);
  const first = list.filter((s) => isFirstVisit(s));
  const rest = list.filter((s) => !isFirstVisit(s));
  const groups: Kind[] = [];
  if (first.length) groups.push({ id: 'start', label: 'First visits', services: first });
  if (rest.length) groups.push({ id: 'sessions', label: 'Treatment', services: rest });
  return groups;
}

/** The services in page order: the owner's order, with the discovery visit first. */
export function indexOrder(services: readonly Service[]): Service[] {
  const rank = (s: Service) => (kindOf(s) === 'intro' ? 0 : 1);
  return services.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s) - rank(b.s) || a.i - b.i).map((x) => x.s);
}

/** The first service of a kind, in page order. */
export function firstOfKind(services: readonly Service[], kind: SessionKind): Service | null {
  return indexOrder(services).find((s) => kindOf(s) === kind) ?? null;
}

/** Lower-case words, accents and punctuation dropped: "Follow-up Treatment" → "follow up treatment". */
const words = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/**
 * The appointment the owner's words point at ("Initial Assessment", or just "Assessment"): 1. a service
 * with exactly that name; 2. a service whose name contains those words, from the start of a word; 3. the
 * first service of the kind those words name. Null when nothing matches — no Book button then.
 */
export function serviceFor(services: readonly Service[], sessionWords: string): Service | null {
  const want = words(sessionWords);
  if (!want) return null;
  const list = indexOrder(services);
  const exact = list.find((s) => words(s.name) === want);
  if (exact) return exact;
  const startOfWord = new RegExp(`(^| )${want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( |$)`);
  const partial = list.find((s) => startOfWord.test(words(s.name)));
  if (partial) return partial;
  const kind = kindFromText(sessionWords);
  return kind ? firstOfKind(list, kind) : null;
}

export interface Described {
  lead: string;
  /** "Steady weekly progress" — the part after "Good for:", or null. */
  goodFor: string | null;
}

const GOOD_FOR = /(?:^|[\s.])(?:good for|best for|ideal for)\s*:\s*/i;

function lead(description: string | null | undefined): string {
  return splitDescription(description).lead;
}

/** "…then practice. Good for: steady progress" → { lead: "…then practice.", goodFor: "Steady progress" }. */
export function splitDescription(description: string | null | undefined): Described {
  const text = (description ?? '').trim();
  const m = GOOD_FOR.exec(text);
  if (!m) return { lead: text, goodFor: null };
  const raw = text.slice(m.index + m[0].length).trim().replace(/\.$/, '');
  return {
    lead: text.slice(0, m.index + (m[0].startsWith('.') ? 1 : 0)).trim(),
    goodFor: raw ? raw[0].toUpperCase() + raw.slice(1) : null,
  };
}

/** Kept for the shared booking flow: every appointment is in the clinic, so there is no format to show. */
export function formatOf(_service: Pick<Service, 'description'>): { kind: 'studio'; label: string } | null {
  return null;
}

/** The booking sheet shows the appointment's full name. */
export function splitName(name: string): { base: string; size: string | null } {
  return { base: name, size: null };
}

export type Role = SessionKind;
export function roleOf(service: Pick<Service, 'name'>): Role {
  return kindOf({ name: service.name, description: null });
}

/** "45 min", "1 h 15 min", "2 h" — the appointment's length, straight from the engine. */
export function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** "20 min", "60 min", "90 min", then "2 h". */
export function minutesLabel(minutes: number): string {
  return minutes <= 90 ? `${minutes} min` : durationLabel(minutes);
}

/** The same, for screen readers. */
export function durationSpoken(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${minutes} minutes`;
  const hours = `${h} hour${h > 1 ? 's' : ''}`;
  return m ? `${hours} ${m} minutes` : hours;
}

/** What the booking's LENGTH means: the time in the treatment room with the physiotherapist. */
export interface TimeTerms {
  role: Role;
  label: string;
  note: string | null;
}

export function timeTerms(service: Pick<Service, 'name' | 'description'>): TimeTerms {
  const role = kindOf(service);
  if (role === 'intro') return { role, label: 'In the room', note: 'A conversation only — no assessment or treatment' };
  return { role, label: 'In the room', note: null };
}

type PriceInput = Pick<Service, 'priceCents' | 'priceFrom' | 'currency' | 'name' | 'description'>;

/** Whole dollars print without ".00" — "$140", not "$140.00". */
const money = (cents: number, currency: string, locale: string) => formatMoney(cents, currency, locale).replace(/([.,])00(?!\d)/, '');

/**
 * What the engine's price MEANS here — the price of THIS appointment, paid at the clinic:
 *   free    → no charge (the discovery visit)
 *   from    → a starting price (the owner's choice; agreed before the appointment starts)
 *   fixed   → the appointment's price
 *   request → no price shown: ask the clinic
 * Never the price of a package or a plan of care.
 */
export interface PriceTerms {
  kind: 'free' | 'from' | 'fixed' | 'request';
  label: string;
  amount: string;
  note: string | null;
}

export function priceTerms(service: PriceInput, locale: string): PriceTerms {
  if (service.priceCents === null) return { kind: 'request', label: 'Price', amount: 'Ask us', note: null };
  if (service.priceCents === 0) return { kind: 'free', label: 'Price', amount: 'Free', note: 'No charge' };
  const amount = money(service.priceCents, service.currency, locale);
  if (service.priceFrom) return { kind: 'from', label: 'Price from', amount, note: 'The price is agreed with you before the appointment starts' };
  return { kind: 'fixed', label: 'Price', amount, note: null };
}

/** One line: "$140", "from $95", "Free", "Ask us". */
export function priceLabel(service: PriceInput, locale: string): string {
  const t = priceTerms(service, locale);
  if (t.kind === 'from') return `from ${t.amount}`;
  return t.amount;
}

/** The lowest priced service in a list, or null. */
export function cheapest(services: readonly Service[]): Service | null {
  const priced = services.filter((s) => s.priceCents !== null && s.priceCents > 0);
  priced.sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0));
  return priced[0] ?? null;
}
