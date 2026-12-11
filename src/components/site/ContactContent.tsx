import type { CSSProperties } from 'react';
import { SectorDropdown } from './SectorDropdown';
import { ContactForm } from './ContactForm';
import { contactContent } from '../../content/contact';
import { siteContent } from '../../content/site';
import { Arrow, Eyebrow, PageHero, SplitTitle } from './ContentPrimitives';

export function ContactContent() {
  const { contact } = siteContent;
  const { hero, form, areas, steps } = contactContent;
  return <main className="lp-page lp-contact">
    <PageHero page="contact" eyebrow={hero.eyebrow} title={hero.title} intro={<p>{hero.intro}</p>} />

    <section className="lp-connect" id="contact">
      <ContactForm>
        <SplitTitle text={form.title} />
        <div className="lp-form__grid">
          <label className="lp-field"><input name="name" autoComplete="name" required placeholder=" " /><span>{form.fields.name}</span></label>
          <label className="lp-field"><input name="email" type="email" autoComplete="email" required placeholder=" " /><span>{form.fields.email}</span></label>
          <label className="lp-field lp-field--wide"><input name="company" autoComplete="organization" placeholder=" " /><span>{form.fields.company}</span></label>
        </div>
        <div className="lp-form__dropdowns">

          {/* Organization type — Single Select */}

          <SectorDropdown
            label={form.fields.sector}
            sectors={[...form.sectors]}
          />

          {/* Area of Interest — Multi Select */}

          <fieldset className="lp-dropdown lp-dropdown--multi">

            <legend className="lp-dropdown__label">
              {form.fields.interest}
            </legend>

            <details className="lp-multiselect">
              <summary className="lp-multiselect__trigger">
                <span>Select your areas of interest</span>

                <svg
                  className="lp-dropdown__chevron"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="m6 9 6 6 6-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </summary>

              <div className="lp-multiselect__options">
                {areas.map(a => (
                  <label
                    className="lp-multiselect__option"
                    key={a}
                  >
                    <input
                      type="checkbox"
                      name="interest"
                      value={a}
                    />
                    <span>{a}</span>
                  </label>
                ))}
              </div>
            </details>
          </fieldset>

        </div>
        <label className="lp-field lp-field--wide lp-field--area"><textarea name="brief" rows={5} required placeholder=" " /><span>{form.fields.brief}</span></label>
        <div className="lp-form__foot">
          <button className="lp-btn lp-btn--primary" type="submit" data-magnetic=""><span className="lp-btn__label">{form.submit}</span><span className="lp-btn__icon"><Arrow /></span></button>
          <p className="lp-form__note">{form.note}</p>
        </div>
        <p className="lp-form__status" role="status" aria-live="polite" data-form-status="" />
      </ContactForm>

      <aside className="lp-direct">
        <address className="lp-direct__card" data-spotlight="">
          <Eyebrow>Direct Contact</Eyebrow>
          <dl>
            <div><dt>Company Location</dt><dd>{contact.location}</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div><dt>Phone / WhatsApp</dt><dd><a href={contact.mobileHref}>{contact.mobile}</a><a href={contact.phoneHref}>{contact.phone}</a></dd></div>
          </dl>
          <a className="lp-btn lp-btn--ghost lp-btn--wa" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" data-magnetic=""><span className="lp-btn__label">{contact.whatsappLabel}</span><span className="lp-btn__icon"><Arrow /></span></a>
        </address>
        <ol className="lp-direct__steps">
          {steps.map((s, i) => <li key={s.title} data-reveal="" style={{ '--i': i } as CSSProperties}><span>{String(i + 1).padStart(2, '0')}</span><b>{s.title}</b>{s.text}</li>)}
        </ol>
      </aside>
    </section>
  </main>;
}
