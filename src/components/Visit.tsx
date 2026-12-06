import { weekdayOf } from '@profitstudio/booking-engine';
import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { weekChart } from '../lib/hours';
import type { OpeningInfo } from '../lib/useOpening';
import type { Resource } from '../lib/resource';
import { telHref } from '../lib/contact';
import { engine } from '../lib/engine';
import { Notice } from './Notice';
import { Emphasis } from './Emphasis';

/** The Live Demo and preview mode show a fictional clinic: say so next to its details. */
const SAMPLE_BUSINESS = __BOOKING_DEMO__ || engine.mode === 'preview';

interface VisitProps {
  values: SiteValues;
  ownerFields?: string[];
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/**
 * Visit (plaster): the week drawn as a range chart — one row per day, its open hours a bar on the
 * clinic's own scale, the hours written beside each bar — and beside it the address card: name,
 * address, phone, email, directions and how to find the door.
 */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  return (
    <section id="visit" className="visit section" aria-labelledby="visit-title">
      <div className="shell">
        <header className="visit__head">
          <h2 id="visit-title" className="section-title" data-reveal="">
            <Emphasis text={values['visit.title']} />
          </h2>
          {SAMPLE_BUSINESS && (
            <p className="sample-note">
              <span className="tag">Sample</span>
              {__BOOKING_DEMO__ ? 'This demo shows a fictional clinic' : 'Preview shows a fictional clinic'} — its address, phone and email are examples.
            </p>
          )}
        </header>
        <div className="visit__grid">
          <BusinessColumns business={business} opening={opening} onRetry={onRetry} note={values['visit.note']} />
        </div>
      </div>
    </section>
  );
}

function BusinessColumns({ business, opening, onRetry, note }: Omit<VisitProps, 'values' | 'ownerFields'> & { note: string }) {
  if (business.status === 'loading') {
    return (
      <>
        <div className="visit__col" aria-busy="true">
          <h3>Clinic hours</h3>
          <span className="skeleton skeleton--row" />
          <span className="skeleton skeleton--row" />
        </div>
        <div className="visit__col" aria-busy="true">
          <h3>Find us</h3>
          <span className="skeleton skeleton--row" />
        </div>
      </>
    );
  }
  if (business.status === 'error') {
    if (business.error.code === 'NOT_CONFIGURED') {
      return (
        <div className="visit__col">
          <h3>Clinic hours</h3>
          <p className="quiet-state">Clinic hours and contact details will be listed here soon.</p>
        </div>
      );
    }
    return (
      <div className="visit__col">
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn't load the hours just now.</p>
        </Notice>
      </div>
    );
  }

  const b = business.data;
  const week = weekChart(b.openingHours, b.locale);
  const todayWeekday = opening.today ? weekdayOf(opening.today) : null;
  const { address, phone, email } = b.contact;
  return (
    <>
      <div className="visit__col visit__week">
        <h3>Clinic hours</h3>
        {opening.status && (
          <p className="open-status" data-open={opening.status.open}>
            <span className="open-status__dot" aria-hidden="true" />
            {opening.status.text}
          </p>
        )}
        <div className="week">
          <p className="week__scale" aria-hidden="true">
            <span>{week.startLabel}</span>
            <span>{week.endLabel}</span>
          </p>
          <ul className="week__days" role="list">
            {week.days.map((day) => {
              const isToday = todayWeekday === day.weekday;
              return (
                <li className={`week__day${isToday ? ' week__day--today' : ''}${day.bars.length ? '' : ' week__day--closed'}`} key={day.weekday}>
                  <span className="week__name">
                    <span aria-hidden="true">{day.short}</span>
                    <span className="sr-only">
                      {day.name}
                      {isToday ? ' (today)' : ''}:
                    </span>
                  </span>
                  <span className="week__track" aria-hidden="true">
                    {day.bars.map((bar) => (
                      <span
                        className="week__bar"
                        key={bar.from}
                        style={{
                          left: `${bar.from * 100}%`,
                          width: `${(bar.to - bar.from) * 100}%`,
                        }}
                      />
                    ))}
                  </span>
                  <span className="week__hours">{day.hours}</span>
                </li>
              );
            })}
          </ul>
        </div>
        {opening.changes.length > 0 && (
          <div className="hours-changes">
            <h4>Changes in the next two weeks</h4>
            <ul role="list">
              {opening.changes.map((change) => (
                <li key={change.date}>
                  <span>{change.label}</span> <span>{change.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="visit__col visit__card">
        <h3>Address</h3>
        <address className="contact">
          <span className="contact__name">{b.name}</span>
          {address && <span className="prewrap">{address}</span>}
          {phone && (
            <a href={telHref(phone)}>
              <span className="sr-only">Phone: </span>
              {phone}
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`}>
              <span className="sr-only">Email: </span>
              {email}
            </a>
          )}
        </address>
        {address && (
          <a
            className="link-button contact__directions"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions
            <span className="sr-only"> (opens a map in a new tab)</span>
          </a>
        )}
        {note && (
          <div className="visit__finding">
            <h4>Finding it</h4>
            <p className="prewrap">{note}</p>
          </div>
        )}
      </div>
    </>
  );
}
