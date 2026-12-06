import { useId, useState } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { KIND_LABEL, durationSpoken, kindOf, minutesLabel, priceTerms, serviceFor, splitDescription } from '../lib/services';
import { plainText } from '../lib/text';
import { Emphasis } from './Emphasis';
import { SectionLabel } from './Goniometer';
import { Photo } from './Photo';

interface ChooserProps {
  values: SiteValues;
  ownerFields: string[];
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/**
 * "What brings you in?" — on the one cool, pale band. The owner's answers as large native radio rows
 * (arrow keys move between them); the chosen answer suggests ONE appointment, found by name
 * (`serviceFor`), with its LIVE length, price, what it covers and who it is good for, and Book — which
 * opens the sheet on that appointment. The answer is NOT written into the booking note: even a plain
 * situation ("after surgery") is health information, and the note is for scheduling only. An answer whose
 * appointment isn't offered (renamed or removed) keeps its words and loses its Book; with no answers
 * the section is hidden. A line under the answers says this only suggests a type of appointment, and
 * what to do in an emergency.
 */
export function Chooser({ values, ownerFields, services, business, onBook }: ChooserProps) {
  const answers = values['choose.items'];
  const [active, setActive] = useState(0);
  const id = useId();
  const photo = values['choose.photo'];
  if (answers.length === 0) return null;
  const index = Math.min(active, answers.length - 1);
  const answer = answers[index];
  const list = services.status === 'ready' ? services.data : [];
  const service = serviceFor(list, answer.appointment);
  const locale = business?.locale ?? 'en-CA';
  const price = service ? priceTerms(service, locale) : null;
  const { lead, goodFor } = service ? splitDescription(service.description) : { lead: '', goodFor: null };

  return (
    <section className={`choose section${photo ? ' choose--photo' : ''}`} id="start" aria-labelledby="choose-title">
      <div className="shell">
        <div className="choose__head">
          <div className="choose__words">
            <SectionLabel angle={30} text={values['choose.label']} />
            <h2 id="choose-title" className="section-title" data-reveal="">
              <Emphasis text={values['choose.title']} />
            </h2>
            {values['choose.intro'] && <p className="section-intro">{values['choose.intro']}</p>}
          </div>
          {photo && (
            <figure className="choose__photo" data-reveal="">
              <Photo image={photo} sizes="(min-width: 1200px) 30vw, (min-width: 960px) 38vw, 100vw" />
              {!ownerFields.includes('choose.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
            </figure>
          )}
        </div>

        <div className="choose__body">
          <fieldset className="answers">
            <legend className="sr-only">{plainText(values['choose.title'])}</legend>
            {answers.map((a, i) => (
              <label className="answer" key={`${i}-${a.answer}`}>
                <input type="radio" name={`${id}-answer`} value={i} checked={i === index} onChange={() => setActive(i)} />
                <span className="answer__dot" aria-hidden="true" />
                <span className="answer__text">{a.answer}</span>
              </label>
            ))}
          </fieldset>

          <div className="suggest" aria-live="polite">
            <div className="suggest__inner" key={index}>
              <p className="suggest__kind">
                <span aria-hidden="true">Start with · </span>
                <span className="sr-only">Suggested: </span>
                {service ? KIND_LABEL[kindOf(service)] : 'Appointment'}
              </p>
              <p className="suggest__name">{service ? service.name : answer.appointment}</p>
              {answer.detail && <p className="suggest__why">{answer.detail}</p>}
              {service && lead && !answer.detail && <p className="suggest__lead">{lead}</p>}
              {goodFor && (
                <p className="suggest__for">
                  <span className="suggest__for-label">Good for</span> {goodFor}
                </p>
              )}
              {service && price && (
                <div className="suggest__foot">
                  <dl className="suggest__figures">
                    <div>
                      <dt>In the room</dt>
                      <dd>
                        <span aria-hidden="true">{minutesLabel(service.durationMinutes)}</span>
                        <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
                      </dd>
                    </div>
                    <div>
                      <dt>{price.label}</dt>
                      <dd>{price.amount}</dd>
                    </div>
                  </dl>
                  <a className="btn btn--primary" href="#book" onClick={bookLink(onBook, service.id)}>
                    Book this<span className="sr-only">: {service.name}</span>
                    <span className="btn__arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {values['choose.disclaimer'] && (
          <p className="choose__disclaimer">
            <span className="choose__bang" aria-hidden="true">
              !
            </span>
            <span className="prewrap">{values['choose.disclaimer']}</span>
          </p>
        )}
      </div>
    </section>
  );
}
