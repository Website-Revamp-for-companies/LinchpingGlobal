import {serviceNav, siteContent} from '../../content/site';
import {Arrow, Logo} from './ContentPrimitives';

export function SiteFooter() {
  const {contact, newsletter, social} = siteContent;
  return <footer id="colophon" className="lp-footer">
    <section className="lp-footer__consult">
      <p>{siteContent.consultation}</p>
      <a className="lp-btn lp-btn--primary" href={siteContent.primaryCta.href} data-magnetic=""><span className="lp-btn__label">{siteContent.primaryCta.label}</span><span className="lp-btn__icon"><Arrow/></span></a>
    </section>
    <div className="lp-footer__grid">
      <div className="lp-footer__brand">
        <Logo/>
        <p><strong>{siteContent.ideology}</strong>{siteContent.statement}</p>
      </div>
      <div>
        <h2>Contact</h2>
        <address>
          <span>{contact.location}</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.mobileHref}>{contact.mobile}</a>
          <a href={contact.phoneHref}>{contact.phone}</a>
        </address>
      </div>
      <div>
        <h2>Services</h2>
        <nav aria-label="Services"><ul>{serviceNav.map(item => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul></nav>
      </div>
      <div>
        <h2>Explore</h2>
        <nav aria-label="Footer navigation"><ul>{siteContent.nav.map(item => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul></nav>
      </div>
      <form className="lp-news" data-mailto-form="" data-to={contact.email} data-subject="Newsletter subscription" noValidate>
        <h2>{newsletter.heading}</h2>
        <p>{newsletter.description}</p>
        <div className="lp-news__row">
          <label className="lp-sr" htmlFor="lp-news-email">Email address</label>
          <input id="lp-news-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required/>
          <button type="submit">{newsletter.cta}<Arrow/></button>
        </div>
        <p className="lp-form__status" role="status" aria-live="polite" data-form-status=""/>
      </form>
    </div>
    <div className="lp-footer__word" aria-hidden="true"><span>Linchpin</span></div>
    <div className="lp-footer__bottom">
      <span>{siteContent.copyright}</span>
      <ul className="lp-social" aria-label="Social channels">
        {social.map(s => <li key={s.label}>{s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a> : <span>{s.label}</span>}</li>)}
      </ul>
    </div>
  </footer>;
}
