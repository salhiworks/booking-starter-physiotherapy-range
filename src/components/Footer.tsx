import type { CSSProperties } from 'react';
import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { telHref } from '../lib/contact';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { NAV } from '../lib/nav';

const YEAR = new Date().getFullYear();
/** The page's sections at the angle each one opens on (the section labels), 0° the top of the page. */
const ANGLE: Record<string, number> = {
  '#start': 30,
  '#appointments': 60,
  '#first-visit': 90,
  '#clinic': 120,
  '#questions': 150,
};

/**
 * The footer (navy) is the whole range: a 0–180° ruler across the page, ticks every 5°, and each
 * section of the page standing at its own angle as a link — the range the reader has moved through —
 * ending at 180° with booking. Under it, the name at a normal size, the line under it, the contact
 * details and the visit link.
 */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const contact = business?.contact;
  const marks = NAV.filter((item) => item.href in ANGLE);
  const visit = NAV.find((item) => item.href === '#visit');
  return (
    <footer className="site-footer">
      <nav className="ruler" aria-label="Footer">
        <span className="ruler__ticks" aria-hidden="true" />
        <ol className="ruler__marks" role="list">
          <li style={{ '--at': 0 } as CSSProperties}>
            <span className="ruler__deg" aria-hidden="true">
              000°
            </span>
            <a href="#top">Top</a>
          </li>
          {marks.map((item) => (
            <li key={item.href} style={{ '--at': ANGLE[item.href] / 180 } as CSSProperties}>
              <span className="ruler__deg" aria-hidden="true">
                {String(ANGLE[item.href]).padStart(3, '0')}°
              </span>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li style={{ '--at': 1 } as CSSProperties}>
            <span className="ruler__deg" aria-hidden="true">
              180°
            </span>
            <a href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
          </li>
        </ol>
      </nav>
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">{values['brand.wordmark']}</p>
          {values['footer.tagline'] && <p className="site-footer__tagline">{values['footer.tagline']}</p>}
        </div>
        {contact && (contact.address || contact.phone || contact.email) && (
          <address className="site-footer__contact">
            {contact.address && <span className="prewrap">{contact.address}</span>}
            {contact.phone && <a href={telHref(contact.phone)}>{contact.phone}</a>}
            {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
          </address>
        )}
        {visit && (
          <a className="site-footer__visit" href={visit.href}>
            {visit.label}
          </a>
        )}
      </div>
      <div className="site-footer__meta">
        <p>
          © {YEAR} {business?.name ?? values['brand.wordmark']}
        </p>
        <a className="site-footer__staff" href="/admin/">
          Owner login
        </a>
      </div>
    </footer>
  );
}
