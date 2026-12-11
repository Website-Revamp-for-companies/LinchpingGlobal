import type {CSSProperties} from 'react';
import {servicesContent, serviceRoute} from '../../content/services';
import {Arrow, ConsultationCta, PageHero} from './ContentPrimitives';
import {ServiceVideo} from './ServiceVideo';

const pad = (n: number) => String(n).padStart(2, '0');



export function ServicesContent() {
  const {hero, items} = servicesContent;
  return <main className="lp-page lp-services">
    <PageHero page="services" eyebrow={hero.eyebrow} title={hero.title} intro={<p>{hero.intro}</p>}
      meta={<div className="lp-hud"><span className="lp-hud__live"/>Seven capability areas<b>One end-to-end partner</b></div>}/>

    <div id="content">
      {items.map((s, i) => <section id={s.id} key={s.id} className={`lp-svc${i % 2 ? ' lp-svc--flip' : ''}`} data-spy={s.id}>
        <div className="lp-svc__visual"><div className="lp-svc__sticky">
          <ServiceVideo media={s.media}/>
          <span className="lp-svc__index" aria-hidden="true">{pad(i + 1)}</span>
        </div></div>
        <div className="lp-svc__content">
          <p className="lp-svc__kicker" data-reveal=""><span>{`Service ${pad(i + 1)}`}</span>{s.short}</p>
          <h2 className="lp-svc__title" data-reveal="">{s.title}</h2>
          <p className="lp-svc__focus" data-reveal=""><span>Focus</span>{s.focus}</p>
          <h3 className="lp-svc__subhead">Capabilities</h3>
          <ul className="lp-svc__caps">
            {s.capabilities.map((c, ci) => <li key={c.text} data-reveal="" style={{'--i': ci} as CSSProperties}>
              {c.label ? <><strong>{c.label}</strong><span>{c.text}</span></> : <span>{c.text}</span>}
            </li>)}
          </ul>
          <div className="lp-svc__outcome" data-reveal=""><span>Big-Picture Outcome</span><p>{s.outcome}</p></div>
          <div className="lp-svc__actions" data-reveal="">
            <a
              className="lp-header__cta lp-svc__cta--secondary"
              href={serviceRoute(s.id)}
              data-magnetic=""
            >
              <span>Full {s.short} page</span>
              <Arrow />
            </a>

            <a
              className="lp-header__cta lp-svc__cta--primary"
              href="/contact-us/#contact"
              data-magnetic=""
            >
              <span>Start Your Project</span>
              <Arrow />
            </a>
          </div>
        </div>
      </section>)}
    </div>

    <ConsultationCta title="Which part of *the big picture* are you building?" secondary="Explore Our Portfolio"/>
  </main>;
}
