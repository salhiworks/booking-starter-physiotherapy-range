import { useState } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationSpoken, minutesLabel, priceLabel, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { SectionLabel } from './Goniometer';
import { Photo } from './Photo';

interface FirstVisitProps {
  values: SiteValues;
  ownerFields: string[];
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

const C = 100;
const R = 78;
const GAP = 2.2; // degrees left open between two segments
const f = (n: number) => Math.round(n * 100) / 100;
/** A point on the dial, 0° at twelve o'clock, clockwise. */
const at = (deg: number, r: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(rad), C + r * Math.sin(rad)] as const;
};
const arc = (from: number, to: number, r: number) => {
  const [x1, y1] = at(from, r);
  const [x2, y2] = at(to, r);
  return `M${f(x1)} ${f(y1)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${f(x2)} ${f(y2)}`;
};
/** "15" → 15; anything else counts as 10 so the dial still draws. */
const minutesOf = (text: string) => {
  const n = Number.parseInt(text, 10);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 240) : 10;
};

/**
 * Your first visit, on the navy band: the visit as a dial. The owner's steps split the full circle in
 * proportion to their minutes (talk · look · explain · start), each segment in tape blue with its
 * number; the centre is the LIVE length of the appointment the owner names (the initial assessment).
 * Beside it the steps, with their minutes; pointing at a step (or its segment) lights it and dims the
 * rest. The list is the content; the dial is decorative. A 4:5 photograph closes the row.
 */
export function FirstVisit({ values, ownerFields, services, business, onBook }: FirstVisitProps) {
  const steps = values['hour.steps'];
  const [lit, setLit] = useState<number | null>(null);
  const photo = values['hour.photo'];
  if (steps.length === 0) return null;
  const list = services.status === 'ready' ? services.data : [];
  const service = serviceFor(list, values['hour.appointment']);
  const locale = business?.locale ?? 'en-CA';
  const mins = steps.map((s) => minutesOf(s.minutes));
  const total = mins.reduce((a, b) => a + b, 0);
  const segments = mins.map((m, i) => {
    const start = (mins.slice(0, i).reduce((a, b) => a + b, 0) / total) * 360;
    const sweep = (m / total) * 360;
    return { i, from: start + GAP / 2, to: start + sweep - GAP / 2, mid: start + sweep / 2 };
  });
  const ticks = Array.from({ length: 60 }, (_, k) => {
    const long = k % 5 === 0;
    const [x1, y1] = at(k * 6, R + 13);
    const [x2, y2] = at(k * 6, R + (long ? 19 : 16));
    return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;
  }).join('');

  return (
    <section className={`hour section${photo ? '' : ' hour--text'}`} id="first-visit" aria-labelledby="hour-title">
      <div className="shell">
        <header className="hour__head">
          <SectionLabel angle={90} text={values['hour.label']} tone="navy" />
          <h2 id="hour-title" className="section-title" data-reveal="">
            <Emphasis text={values['hour.title']} />
          </h2>
          {values['hour.intro'] && <p className="section-intro">{values['hour.intro']}</p>}
        </header>
        <div className="hour__grid">
          <div className="dial" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
            <svg className="dial__svg" viewBox="0 0 200 200" aria-hidden="true" focusable="false" data-reveal="">
              <circle className="dial__track" cx={C} cy={C} r={R} />
              <path className="dial__ticks" d={ticks} />
              {segments.map((s) => (
                <g key={s.i} className={`dial__seg${lit === s.i ? ' is-lit' : ''}`} onPointerEnter={() => setLit(s.i)}>
                  <path className="dial__arc" d={arc(s.from, s.to, R)} />
                  <path className="dial__hit" d={arc(s.from, s.to, R)} />
                  <text className="dial__n" x={f(at(s.mid, R)[0])} y={f(at(s.mid, R)[1] + 3.2)} textAnchor="middle">
                    {s.i + 1}
                  </text>
                </g>
              ))}
            </svg>
            <div className="dial__centre">
              {service ? (
                <>
                  <span className="dial__figure">
                    <span aria-hidden="true">{minutesLabel(service.durationMinutes)}</span>
                    <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
                  </span>
                  {values['hour.dialLabel'] && <span className="dial__label">{values['hour.dialLabel']}</span>}
                  <span className="dial__name">{service.name}</span>
                </>
              ) : (
                <span className="dial__figure">
                  <span aria-hidden="true">{total} min</span>
                  <span className="sr-only">about {durationSpoken(total)}</span>
                </span>
              )}
            </div>
          </div>
          <div className="hour__steps">
            <ol className="steps" role="list">
              {steps.map((s, i) => (
                <li
                  className={`step${lit === i ? ' is-lit' : ''}`}
                  key={`${i}-${s.title}`}
                  onPointerEnter={() => setLit(i)}
                  onPointerLeave={() => setLit(null)}
                  data-reveal=""
                >
                  <span className="step__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div className="step__body">
                    <h3 className="step__title">
                      {s.title}
                      <span className="step__min">
                        <span aria-hidden="true">~{mins[i]} min</span>
                        <span className="sr-only">, about {durationSpoken(mins[i])}</span>
                      </span>
                    </h3>
                    {s.text && <p className="step__text">{s.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
            {service && (
              <a className="btn btn--primary" href="#book" onClick={bookLink(onBook, service.id)}>
                <span>
                  Book the {service.name}
                  <span className="hour__price">{'\u00a0'}· {priceLabel(service, locale)}</span>
                </span>
                <span className="btn__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            )}
          </div>
          {photo && (
            <figure className="hour__photo" data-reveal="">
              <Photo image={photo} sizes="(min-width: 1200px) 22vw, (min-width: 960px) 26vw, 100vw" />
              {!ownerFields.includes('hour.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
