import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationSpoken, kindOf, kinds, minutesLabel, priceTerms, splitDescription } from '../lib/services';
import { lines } from '../lib/text';
import { Emphasis } from './Emphasis';
import { SectionLabel } from './Goniometer';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * Appointments & prices, on plaster: the engine's services in two groups (First visits · Treatment),
 * each a row — the name, what it covers, who it is good for, then its length and price set large in
 * Sora, and Book (the whole row is the link). The free discovery visit carries a "Start here" tag.
 * Under the list, the owner's three facts (how it is paid, receipts, notice). Every figure is live.
 */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-CA';
  const facts = lines(values['care.facts']);
  return (
    <section className="care section" id="appointments" aria-labelledby="care-title">
      <div className="shell">
        <header className="care__head">
          <div>
            <SectionLabel angle={60} text={values['care.label']} />
            <h2 id="care-title" className="section-title" data-reveal="">
              <Emphasis text={values['care.title']} />
            </h2>
          </div>
          {values['care.intro'] && <p className="section-intro">{values['care.intro']}</p>}
        </header>

        {services.status === 'loading' && (
          <div className="care__groups care__groups--loading" aria-busy="true">
            <p className="sr-only" role="status">
              Loading appointments…
            </p>
            <span className="skeleton skeleton--block" aria-hidden="true" />
            <span className="skeleton skeleton--block" aria-hidden="true" />
          </div>
        )}
        {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
          <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
            <p>We couldn’t load the appointments just now.</p>
          </Notice>
        )}
        {services.status === 'ready' && services.data.length > 0 && (
          <div className="care__groups">
            {kinds(services.data).map((group) => (
              <section className="care__group" key={group.id} aria-labelledby={`care-${group.id}`}>
                <h3 className="care__group-title" id={`care-${group.id}`}>
                  {group.label}
                  <span className="care__count" aria-hidden="true">
                    {String(group.services.length).padStart(2, '0')}
                  </span>
                </h3>
                <ul className="appts" role="list">
                  {group.services.map((s) => {
                    const price = priceTerms(s, locale);
                    const { lead, goodFor } = splitDescription(s.description);
                    const intro = kindOf(s) === 'intro';
                    return (
                      <li className={`appt${intro ? ' appt--start' : ''}`} key={s.id} data-reveal="">
                        <a className="appt__link" href="#book" onClick={bookLink(onBook, s.id)}>
                          <span className="appt__words">
                            <span className="appt__name">
                              {s.name}
                              {intro && <span className="tag appt__tag">Start here</span>}
                            </span>
                            {lead && <span className="appt__text">{lead}</span>}
                            {goodFor && (
                              <span className="appt__for">
                                <span className="appt__for-label">Good for</span> {goodFor}
                              </span>
                            )}
                          </span>
                          <span className="appt__figures">
                            <span className="appt__len">
                              <span aria-hidden="true">{minutesLabel(s.durationMinutes)}</span>
                              <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                            </span>
                            <span className="appt__price">
                              {price.kind === 'from' && <span className="appt__from">from </span>}
                              {price.amount}
                            </span>
                          </span>
                          <span className="appt__book">
                            Book<span className="sr-only"> {s.name}</span> <span aria-hidden="true">→</span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
        {facts.length > 0 && (
          <ul className="care__facts" role="list">
            {facts.map((f, i) => (
              <li key={`${i}-${f}`}>
                <span className="care__fact-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {f}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
