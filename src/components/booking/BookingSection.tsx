import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../../App';
import type { SiteValues } from '../../lib/content';
import { engine } from '../../lib/engine';
import type { Resource } from '../../lib/resource';
import { Emphasis } from '../Emphasis';
import { bookLink } from '../../lib/bookLink';
import { Notice } from '../Notice';
import { ContactInstead } from './ContactInstead';
import { SectionLabel } from '../Goniometer';

interface BookingSectionProps {
  values: SiteValues;
  ownerFields?: string[];
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * #book on the page, on navy: the goniometer opened flat to its full 180° — a straight scale across
 * the band, ticks every 5° — with the three steps standing on it at 30°, 90° and 150°, and the main
 * action at its end. No photograph. While online booking is not possible, the band says why, with
 * the clinic's contact details. Every Book button lands here in that case.
 */
export function BookingSection({ values, business, services, onRetry, onBook }: BookingSectionProps) {
  return (
    <section id="book" className="book section" aria-labelledby="book-title">
      <div className="shell">
        <header className="book__head">
          <SectionLabel angle={180} text={values['book.label']} tone="navy" />
          <h2 id="book-title" className="section-title book__title" data-reveal="">
            <Emphasis text={values['book.title']} />
          </h2>
          {values['book.intro'] && <p className="book__intro">{values['book.intro']}</p>}
        </header>
        <div className="book__body">
          <BookingBody business={business} services={services} onRetry={onRetry} onBook={onBook} />
        </div>
      </div>
    </section>
  );
}

function BookingBody({ business, services, onRetry, onBook }: Omit<BookingSectionProps, 'values'>) {
  const notConfigured =
    engine.mode === 'unconfigured' ||
    (business.status === 'error' && business.error.code === 'NOT_CONFIGURED') ||
    (services.status === 'error' && services.error.code === 'NOT_CONFIGURED');
  if (notConfigured) {
    return (
      <ContactInstead
        business={business.status === 'ready' ? business.data : null}
        title="Online booking is not available yet"
        text="We're setting up online booking. In the meantime, please call or email the clinic to book an appointment."
      />
    );
  }

  if (business.status === 'loading' || services.status === 'loading') {
    return (
      <div className="book__loading" aria-busy="true">
        <p className="sr-only" role="status">
          Loading…
        </p>
        <span className="skeleton skeleton--row" aria-hidden="true" />
        <span className="skeleton skeleton--row" aria-hidden="true" />
        <span className="skeleton skeleton--row" aria-hidden="true" />
      </div>
    );
  }

  const failed = business.status === 'error' ? business.error : services.status === 'error' ? services.error : null;
  if (failed) {
    if (failed.code === 'SCHEMA_MISSING' || failed.code === 'SCHEMA_INCOMPATIBLE') {
      return (
        <ContactInstead
          business={business.status === 'ready' ? business.data : null}
          title="Online booking is temporarily unavailable"
          text="Please call or email the clinic and we'll find you a time."
        />
      );
    }
    return (
      <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
        <p>
          {failed.code === 'NETWORK'
            ? "We couldn't reach the booking system. Please check your connection."
            : "We couldn't load the booking calendar just now."}
        </p>
      </Notice>
    );
  }

  if (business.status !== 'ready' || services.status !== 'ready') return null;

  if (!business.data.policies.onlineBookingEnabled) {
    return (
      <ContactInstead
        business={business.data}
        title="Book by phone or email for now"
        text="Online booking is switched off at the moment. Call or email the clinic and we'll find you a time."
      />
    );
  }

  if (services.data.length === 0) {
    return (
      <ContactInstead
        business={business.data}
        title="Online booking opens soon"
        text="Appointments aren't listed online yet. Call or email the clinic and we'll find you a time."
      />
    );
  }

  return (
    <div className="book__how">
      <div className="flat" aria-hidden="true">
        <span className="flat__ticks" />
        <ol className="flat__nums" role="list">
          {[0, 30, 60, 90, 120, 150, 180].map((d) => (
            <li key={d}>{d}°</li>
          ))}
        </ol>
      </div>
      <ol className="book__steps">
        <li>
          <span className="book__n" aria-hidden="true">
            1
          </span>
          <span className="book__step">Choose an appointment</span>
          <span className="book__text">A first visit or a follow-up — each with its real length and price, paid at the clinic.</span>
        </li>
        <li>
          <span className="book__n" aria-hidden="true">
            2
          </span>
          <span className="book__step">Pick a time</span>
          <span className="book__text">Only times the physiotherapist is really free are shown, in the clinic’s local time (Toronto).</span>
        </li>
        <li>
          <span className="book__n" aria-hidden="true">
            3
          </span>
          {business.data.policies.autoConfirm ? (
            <>
              <span className="book__step">Confirm it’s you</span>
              <span className="book__text">
                {__BOOKING_DEMO__ ? 'In this demo no email is sent: any 6 digits confirm it.' : 'We email you a 6-digit code — no account, no password.'}
              </span>
            </>
          ) : (
            <>
              {/* The physiotherapist confirms each booking: the last step sends a request, and says so. */}
              <span className="book__step">Send your request</span>
              <span className="book__text">
                {__BOOKING_DEMO__
                  ? 'In this demo no email is sent: any 6 digits send it, and you confirm it yourself in the dashboard.'
                  : 'A 6-digit email code sends it — no account needed. The clinic reads your request and confirms by email.'}
              </span>
            </>
          )}
        </li>
      </ol>
      <a className="btn btn--primary btn--large" href="#book" onClick={bookLink(onBook)}>
        Choose an appointment
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      </a>
    </div>
  );
}
