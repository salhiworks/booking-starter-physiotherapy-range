import type { DemoConfig } from './engine';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes — what the visit is for in a few plain words, a
 * preferred day; never symptoms, diagnoses, medication or any other health detail.
 */
export const demoConfig: DemoConfig = {
  id: 'physiotherapy-range',
  preset: sitePreset,
  business: {
    name: 'Fulcrum Physiotherapy',
    timezone: 'America/Toronto',
    email: 'hello@fulcrum-physio.example',
    phone: '+1 416-555-0142',
    address: '412 Roncesvalles Avenue, second floor, Toronto, ON M6R 2N2',
  },
  ownerEmail: 'owner@fulcrum-physio.example',
  referencePrefix: 'FP',
  sampleNotes: [
    'Mornings suit me best if a time opens up.',
    'I’ll bring my extended health plan details for the receipt.',
    'Booking for my son, Owen (15) — I’ll come with him.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Hannah Brooks', email: 'hannah.brooks@example.com', phone: '+1 416 555 0112' },
    { name: 'Marcus Delille', email: 'marcus.delille@example.com', phone: '+1 416 555 0126' },
    { name: 'Priya Raman', email: 'priya.raman@example.com', phone: '+1 416 555 0133' },
    { name: 'Jordan Ellis', email: 'jordan.ellis@example.com', phone: '+1 416 555 0148' },
    { name: 'Camille Ortiz', email: 'camille.ortiz@example.com', phone: '+1 416 555 0150' },
    { name: 'Theo Walsh', email: 'theo.walsh@example.com', phone: '+1 416 555 0161' },
    { name: 'Grace Okonkwo', email: 'grace.okonkwo@example.com', phone: '+1 416 555 0174' },
    { name: 'Sam Nguyen', email: 'sam.nguyen@example.com', phone: '+1 416 555 0187' },
    { name: 'Eleanor Pike', email: 'eleanor.pike@example.com', phone: '+1 416 555 0195' },
    { name: 'Luis Romero', email: 'luis.romero@example.com', phone: '+1 416 555 0109' },
  ],
};
