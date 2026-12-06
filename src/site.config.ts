/**
 * This website's identity — the ONE place for its name, time zone and the
 * placeholder contact details shown in preview mode (`npm run dev` without
 * Supabase). Everything the owner manages (appointments, prices, hours, real
 * contact details, text and photos) lives in the dashboard at /admin/.
 */
export const SITE = {
  /** The business name. The dashboard's Business page overrides it once connected. */
  name: 'Fulcrum Physiotherapy',
  /** IANA time zone of the business. */
  timezone: 'America/Toronto',
  /** Fictional contact details for preview mode only. */
  previewContact: {
    email: 'hello@fulcrum-physio.example',
    phone: '+1 416-555-0142',
    address: '412 Roncesvalles Avenue, second floor, Toronto, ON M6R 2N2',
  },
};
