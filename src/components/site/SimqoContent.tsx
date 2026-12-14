import type {CSSProperties} from 'react';
import {SIMQO_VIDEO_ID, simqo} from '../../content/products';
import {Button, ConsultationCta, Eyebrow, Glyph, PageHero, SectionHeading, SplitTitle} from './ContentPrimitives';
import {ServiceVideo} from './ServiceVideo';
import {YouTubeFacade} from './YouTubeFacade';

const pad = (n: number) => String(n).padStart(2, '0');

/** Product page: /products/simqo/ */
export function SimqoContent() {
  const {hero, introduction, challenges, capabilities, pharma, evaluation, methodology, video, demo} = simqo;
  return <main className="lp-page lp-detail lp-product" data-product={simqo.id}>
    {/* Same hero layout as a service page: copy on the left, footage from the SIMQO film on the right. */}
    <PageHero page="service" eyebrow={hero.eyebrow} title={hero.title}
      intro={<><p className="lp-detail__tagline">{simqo.tagline}</p><p>{hero.intro}</p></>}
      meta={<div className="lp-glass lp-device lp-detail__device"><ServiceVideo media={simqo.heroMedia} eager/></div>}>
      <nav className="lp-crumbs" aria-label="Breadcrumb" data-reveal=""><a href="/">Home</a><span>/</span><a href="/products/">Products</a><span>/</span><b>{simqo.name}</b></nav>
      <div className="lp-buttons lp-hero__actions" data-reveal=""><Button href={demo.href}>{demo.cta}</Button><Button href="#film" variant="ghost">Watch the Case Study</Button></div>
    </PageHero>

    <section id="content" className="lp-product__intro">
      <div>
        <Eyebrow>{introduction.eyebrow}</Eyebrow>
        <SplitTitle text={introduction.title}/>
      </div>
      <div className="lp-product__body" data-reveal="">{introduction.body.map(p => <p key={p.slice(0, 24)}>{p}</p>)}</div>
    </section>

    <section className="lp-product__section">
      <SectionHeading eyebrow={challenges.eyebrow} title={challenges.title} align="split"/>
      <div className="lp-product__grid lp-product__grid--4">
        {challenges.items.map((c, i) => <article key={c.title} className="lp-glass lp-product__card" data-reveal="" data-spotlight="" style={{'--i': i} as CSSProperties}>
          <span className="lp-product__icon" aria-hidden="true"><Glyph name={c.icon}/></span>
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </article>)}
      </div>
    </section>

    <section className="lp-detail__caps">
      <SectionHeading eyebrow={capabilities.eyebrow} title={capabilities.title} intro={capabilities.intro} align="split"/>
      <div className="lp-capgrid">
        {capabilities.items.map((c, i) => <article key={c.label} className="lp-glass lp-cap" data-reveal="" data-spotlight="" data-tilt="" style={{'--i': i} as CSSProperties}>
          <span className="lp-cap__num">{pad(i + 1)}</span>
          <h3>{c.label}</h3>
          <p>{c.text}</p>
        </article>)}
      </div>
    </section>

    <section className="lp-product__section">
      <SectionHeading eyebrow={pharma.eyebrow} title={pharma.title} intro={pharma.intro} align="split"/>
      <ol className="lp-product__flow">
        {pharma.steps.map((st, i) => <li key={st.title} className="lp-glass" data-reveal="" style={{'--i': i} as CSSProperties}>
          <span className="lp-product__step">{pad(i + 1)}</span>
          <b>{st.title}</b>
          <p>{st.text}</p>
        </li>)}
      </ol>
    </section>

    <section className="lp-product__section">
      <SectionHeading eyebrow={evaluation.eyebrow} title={evaluation.title} intro={evaluation.intro} align="split"/>
      <ul className="lp-product__eval">
        {evaluation.items.map((e, i) => <li key={e.key} className="lp-glass" data-reveal="" style={{'--i': i} as CSSProperties}>
          <b>{e.key}</b>
          <span>{e.text}</span>
        </li>)}
      </ul>
    </section>

    <section className="lp-product__section">
      <SectionHeading eyebrow={methodology.eyebrow} title={methodology.title} align="center"/>
      <div className="lp-detail__eee lp-product__eee">
        {methodology.items.map((m, i) => <article key={m.key} className="lp-glass lp-eee" data-reveal="" data-spotlight="" style={{'--i': i} as CSSProperties}>
          <span className="lp-eee__num">{pad(i + 1)}</span>
          <h3>{m.key}</h3>
          <p className="lp-product__eee-title">{m.title}</p>
          <p>{m.text}</p>
          <span className="lp-eee__line" aria-hidden="true"/>
        </article>)}
      </div>
    </section>

    <section id="film" className="lp-product__section lp-product__film">
      <SectionHeading eyebrow={video.eyebrow} title={video.title} intro={video.intro} align="center"/>
      <div className="lp-glass lp-product__player" data-reveal="">
        <YouTubeFacade id={SIMQO_VIDEO_ID} title={video.title_attr} label={video.label} poster={simqo.poster}/>
      </div>
    </section>

    <ConsultationCta title={demo.title} body={demo.body} primary={demo.cta} secondary="All Products" secondaryHref="/products/"/>
  </main>;
}
