import type { SiteValues } from '../lib/content';
import { lines } from '../lib/text';
import { Emphasis } from './Emphasis';
import { SectionLabel } from './Goniometer';
import { Photo } from './Photo';

/** "Treatment table — height-adjustable" → the item and its detail. */
const splitItem = (line: string) => {
  const i = line.search(/\s[—–-]\s/);
  return i < 0 ? { item: line, detail: '' } : { item: line.slice(0, i).trim(), detail: line.slice(i + 3).trim() };
};

/**
 * The clinic, in window light (mist): the treatment room as a tall strip of photograph, and beside it
 * the room measured — what it has, one ruled line each, with a tick like a scale mark — then a few
 * sentences, what to wear and what to bring, and how patients under 18 book. No physiotherapist's
 * name, registration, degrees, years or reviews unless the owner adds their own.
 */
export function Clinic({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const photo = values['clinic.photo'];
  const room = lines(values['clinic.room']).map(splitItem);
  const wear = lines(values['clinic.wear']);
  const bring = lines(values['clinic.bring']);
  return (
    <section className={`clinic section${photo ? '' : ' clinic--text'}`} id="clinic" aria-labelledby="clinic-title">
      <div className="shell clinic__layout">
        {photo && (
          <figure className="clinic__photo" data-reveal="">
            <Photo image={photo} sizes="(min-width: 960px) min(30vw, 30rem), (min-width: 640px) 40vw, 92vw" className="frame--strip" />
            {!ownerFields.includes('clinic.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
          </figure>
        )}
        <div className="clinic__body">
          <header className="clinic__head">
            <SectionLabel angle={120} text={values['clinic.label']} />
            <h2 id="clinic-title" className="section-title" data-reveal="">
              <Emphasis text={values['clinic.title']} />
            </h2>
            {values['clinic.text'] && <p className="clinic__text prewrap">{values['clinic.text']}</p>}
          </header>
          {room.length > 0 && (
            <div className="clinic__room">
              {values['clinic.roomTitle'].trim() && <h3 className="clinic__list-title">{values['clinic.roomTitle']}</h3>}
              <ul className="measure" role="list">
                {room.map(({ item, detail }) => (
                  <li key={item}>
                    <span className="measure__item">{item}</span>
                    {detail && <span className="measure__detail">{detail}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {(wear.length > 0 || bring.length > 0) && (
            <div className="clinic__lists">
              {wear.length > 0 && (
                <div>
                  <h3 className="clinic__list-title">What to wear</h3>
                  <ul className="ticks" role="list">
                    {wear.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              )}
              {bring.length > 0 && (
                <div>
                  <h3 className="clinic__list-title">What to bring</h3>
                  <ul className="ticks" role="list">
                    {bring.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          {values['clinic.minors'] && <p className="clinic__minors">{values['clinic.minors']}</p>}
        </div>
      </div>
    </section>
  );
}
