import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationSpoken, firstOfKind, indexOrder, kindOf, minutesLabel, priceLabel } from '../lib/services';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** imagesizes must match the preload in index.html: the plate is 60% of the arc's width. */
export const HERO_SIZES = '(min-width: 960px) min(38rem, 60vw), 60vw';

interface HeroProps {
  values: SiteValues;
  ownerFields: string[];
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

/**
 * The first screen, on plaster, is one large goniometer. Its half-circle scale spans the screen; the
 * photograph is the half-disc plate at its centre, standing on the fixed arm; the moving arm sweeps
 * from 0° to 120° on load (static under reduced motion). The live facts are readings at the scale's
 * two ends and at its top. The headline, the sentence and the actions stand under the fixed arm,
 * centred. Phones: the words and the action first, then the goniometer with its readings in a row.
 */
export function Hero({ values, ownerFields, services, business, opening, onBook }: HeroProps) {
  const photo = values['hero.photo'];
  const own = ownerFields.includes('hero.photo');
  const kicker = values['hero.kicker'].trim();
  const place = values['hero.place'].trim();
  const secondary = values['hero.secondary'].trim();
  return (
    <section className={`hero${photo ? '' : ' hero--no-photo'}`} id="top" aria-labelledby="hero-title">
      <div className="hero__stage">
        {(kicker || place) && (
          <p className="hero__kicker">
            {kicker && <span>{kicker}</span>}
            {place && <span className="hero__place">{place}</span>}
          </p>
        )}
        <h1 id="hero-title" className="hero__title">
          <Emphasis text={values['hero.title']} />
        </h1>
        <div className="hero__side">
          {values['hero.lede'] && <p className="hero__lede">{values['hero.lede']}</p>}
          <div className="hero__actions">
            <a className="btn btn--primary btn--large" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </a>
            {secondary && (
              <a className="text-link" href="#start">
                {secondary}
              </a>
            )}
          </div>
        </div>
        <figure className="hero__figure">
          <div className="hero__arc">
            <ArcScale />
            {photo && (
              <div className="hero__plate">
                <Photo image={photo} sizes={HERO_SIZES} priority className="frame--plate" />
                {!own && <figcaption className="photo-label">Sample photo</figcaption>}
              </div>
            )}
          </div>
          <Facts services={services} business={business} opening={opening} onBook={onBook} />
        </figure>
      </div>
    </section>
  );
}

const at = (deg: number, r: number) => {
  const rad = (deg * Math.PI) / 180;
  return [Math.round((100 + r * Math.cos(rad)) * 100) / 100, Math.round((100 - r * Math.sin(rad)) * 100) / 100] as const;
};
/** Ticks every 5°, longer every 10°, longest every 30°. */
const ARC_TICKS = Array.from({ length: 37 }, (_, i) => i * 5)
  .map((deg) => {
    const len = deg % 30 === 0 ? 9 : deg % 10 === 0 ? 5.5 : 3;
    const [x1, y1] = at(deg, 100);
    const [x2, y2] = at(deg, 100 - len);
    return `M${x1} ${y1}L${x2} ${y2}`;
  })
  .join('');
const ARC_ANGLE = 120;
const [bandX, bandY] = at(ARC_ANGLE, 86);
const [armX, armY] = at(ARC_ANGLE, 97);

/**
 * The large goniometer, drawn on a 200 × 100 box whose foot is the fixed arm: the scale, its ticks
 * and figures (HTML, so they keep a readable size), the range swept so far as a tape-blue band, and the moving arm at 120°. Decorative —
 * the readings beside it are text.
 */
function ArcScale() {
  return (
    <>
      <svg className="arc" viewBox="0 0 200 100" aria-hidden="true" focusable="false" data-reveal="">
        <path className="arc__scale" d="M0 100A100 100 0 0 1 200 100" />
        <path className="arc__ticks" d={ARC_TICKS} />
        <path className="arc__band" d={`M186 100A86 86 0 0 0 ${bandX} ${bandY}`} pathLength={1} />
        <path className="arc__fixed" d="M-4 100H204" />
        <g className="arc__arm">
          <path d={`M100 100L${armX} ${armY}`} />
          <circle cx={armX} cy={armY} r="1.6" />
        </g>
        <circle className="arc__pivot" cx="100" cy="100" r="2.4" />
      </svg>
      <ol className="arc__nums" aria-hidden="true" role="list">
        {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
          // 0 and 180 stand just inside the scale's ends, above the fixed arm; the rest outside the scale.
          const end = deg % 180 === 0;
          const [x, y] = end ? [deg === 0 ? 193 : 7, 100] : at(deg, 107);
          return (
            <li key={deg} className={end ? `arc__end arc__end--${deg}` : undefined} style={{ left: `${x / 2}%`, top: `${y}%` }}>
              {deg}
            </li>
          );
        })}
      </ol>
    </>
  );
}

/**
 * Three live readings on the goniometer: the first assessment's length and price, the lowest priced
 * follow-up ("from"), each a link that opens that appointment — then today's open status.
 */
function Facts({
  services,
  business,
  opening,
  onBook,
}: {
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}) {
  if (services.status === 'loading') return <div className="facts facts--loading" aria-hidden="true" />;
  const locale = business?.locale ?? 'en-CA';
  const list = services.status === 'ready' ? indexOrder(services.data) : [];
  const first = firstOfKind(list, 'assessment');
  const treatment = list.filter((s) => kindOf(s) === 'treatment' && (s.priceCents ?? 0) > 0).sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0))[0];
  return (
    <ul className="facts" role="list">
      {first && (
        <li className="facts__a">
          <a className="fact" href="#book" onClick={bookLink(onBook, first.id)}>
            <span className="fact__value">
              <span aria-hidden="true">{minutesLabel(first.durationMinutes)}</span>
              <span className="sr-only">{durationSpoken(first.durationMinutes)}</span>
            </span>
            <span className="fact__term">
              {first.name} · {priceLabel(first, locale)}
              <span className="sr-only"> — book it</span>
            </span>
          </a>
        </li>
      )}
      {treatment && (
        <li className="facts__b">
          <a className="fact" href="#book" onClick={bookLink(onBook, treatment.id)}>
            <span className="fact__value">
              <span className="fact__from">from </span>
              {priceLabel(treatment, locale).replace(/^from /, '')}
            </span>
            <span className="fact__term">
              Follow-ups
              <span className="sr-only"> — book {treatment.name}</span>
            </span>
          </a>
        </li>
      )}
      {opening.status && (
        <li className="fact fact--status" data-open={opening.status.open}>
          <span className="fact__dot" aria-hidden="true" />
          <span className="fact__term">{opening.status.text}</span>
        </li>
      )}
    </ul>
  );
}
