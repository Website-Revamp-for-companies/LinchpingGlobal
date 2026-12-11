import type {CSSProperties} from 'react';
import {findService, serviceRoute, servicesContent} from '../../content/services';
import {siteContent} from '../../content/site';
import {Arrow, Button, ConsultationCta, Eyebrow, PageHero, SectionHeading} from './ContentPrimitives';
import {ServiceVideo} from './ServiceVideo';
import {ServiceVisual} from './ServiceVisual';

const pad = (n: number) => String(n).padStart(2, '0');

/** Dedicated page for one service: /services/<slug>/ */
export function ServiceDetail({id}: {id: string}) {
  const items = servicesContent.items;
  const s = findService(id) || items[0];
  const index = items.indexOf(s);
  const related = [1, 2, 3].map(k => items[(index + k) % items.length]);
  const eee = [
    {key: 'Envision', text: s.eee.envision},
    {key: 'Empower', text: s.eee.empower},
    {key: 'Evaluate', text: s.eee.evaluate},
  ];
  return <main className="lp-page lp-detail" data-service={s.id}>
    <PageHero page="service" eyebrow={`Service ${pad(index + 1)} · ${s.short}`} title={s.title}
      intro={<><p className="lp-detail__tagline">{s.tagline}</p><p>{s.summary}</p></>}
      meta={<div className="lp-glass lp-device lp-detail__device"><ServiceVideo media={s.media} eager/></div>}>
      <nav className="lp-crumbs" aria-label="Breadcrumb" data-reveal=""><a href="/">Home</a><span>/</span><a href="/services/">Services</a><span>/</span><b>{s.short}</b></nav>
      <div className="lp-buttons lp-hero__actions" data-reveal=""><Button href={siteContent.primaryCta.href}>Start Your Project</Button><Button href="#capabilities" variant="ghost">See Capabilities</Button></div>
    </PageHero>

    <section id="content" className="lp-detail__eee">
      {eee.map((e, i) => <article key={e.key} className="lp-glass lp-eee" data-reveal="" data-spotlight="" style={{'--i': i} as CSSProperties}>
        <span className="lp-eee__num">{pad(i + 1)}</span>
        <h2>{e.key}</h2>
        <p>{e.text}</p>
        <span className="lp-eee__line" aria-hidden="true"/>
      </article>)}
    </section>

    <section className="lp-detail__focus">
      <Eyebrow>Focus</Eyebrow>
      <p className="lp-detail__statement" data-reveal="">{s.focus}</p>
    </section>

    <section id="capabilities" className="lp-detail__caps">
      <SectionHeading eyebrow="Capabilities" title="What we *build for you*" align="split" intro={`Everything inside ${s.short}, engineered end to end and integrated with the systems you already use.`}/>
      <div className="lp-capgrid">
        {s.capabilities.map((c, i) => <article key={c.text} className="lp-glass lp-cap" data-reveal="" data-spotlight="" data-tilt="" style={{'--i': i} as CSSProperties}>
          <span className="lp-cap__num">{pad(i + 1)}</span>
          {c.label && <h3>{c.label}</h3>}
          <p>{c.text}</p>
        </article>)}
        <article className="lp-glass lp-cap lp-cap--visual" data-reveal="" style={{'--i': s.capabilities.length} as CSSProperties}><ServiceVisual kind={s.visual}/></article>
      </div>
    </section>

    <section className="lp-detail__who">
      <div>
        <Eyebrow>Built For</Eyebrow>
        <ul className="lp-chips">{s.audiences.map((a, i) => <li key={a} data-reveal="" style={{'--i': i} as CSSProperties}>{a}</li>)}</ul>
      </div>
      <div className="lp-glass lp-outcome" data-reveal="">
        <span>Big-Picture Outcome</span>
        <p>{s.outcome}</p>
      </div>
    </section>

    <section className="lp-detail__process">
      <SectionHeading eyebrow="How We Deliver" title="Envision. Empower. *Evaluate.*" align="center"/>
      <ol className="lp-steps">
        {servicesContent.process.map((p, i) => <li key={p.title} className="lp-glass" data-reveal="" style={{'--i': i} as CSSProperties}>
          <span className="lp-steps__dot"/><b>{p.title}</b><p>{p.text}</p>
        </li>)}
      </ol>
    </section>

    <section className="lp-detail__related">
      <SectionHeading eyebrow="Keep Exploring" title="Related *capabilities*" align="split"/>
      <div className="lp-related">
        {related.map((r, i) => <a key={r.id} href={serviceRoute(r.id)} className="lp-glass lp-related__card" data-reveal="" data-tilt="" style={{'--i': i} as CSSProperties}>
          <span className="lp-related__visual"><ServiceVisual kind={r.visual}/></span>
          <b>{r.short}</b><small>{r.tagline}</small><span className="lp-related__go">Explore<Arrow/></span>
        </a>)}
      </div>
    </section>

    <ConsultationCta title={`Ready to build your *${s.short}* initiative?`} secondary="All Services" secondaryHref="/services/"/>
  </main>;
}
