import type {CSSProperties} from 'react';
import {aboutContent} from '../../content/about';
import {siteContent} from '../../content/site';
import {ConsultationCta, Eyebrow, Marquee, PageHero, Rich, SectionHeading, SplitTitle} from './ContentPrimitives';

export function AboutContent() {
  const {hero, whoWeAre, proof, disciplines, stats, ideology, culture} = aboutContent;
  return <main className="lp-page lp-about">
    <PageHero page="about" eyebrow={hero.eyebrow} title={hero.title} intro={<p>{hero.intro}</p>}
      meta={<div className="lp-hud"><span className="lp-hud__live"/>Based in the {siteContent.contact.location}<b>{siteContent.ideology}</b></div>}/>

    <section id="content" className="lp-who">
      <div className="lp-who__label"><Eyebrow>Who We Are</Eyebrow><div className="lp-who__stats">
        {stats.map((s, i) => <div key={s.label} data-reveal="" style={{'--i': i} as CSSProperties}><strong data-scramble="">{s.value}</strong><span>{s.label}</span></div>)}
      </div></div>
      <div className="lp-who__body">
        <p className="lp-who__lead" data-reveal="">{whoWeAre}</p>
        <p className="lp-who__proof" data-reveal="">{proof}</p>
        <ul className="lp-who__team" aria-label="Our disciplines">
          {disciplines.map((d, i) => <li key={d} data-reveal="" style={{'--i': i} as CSSProperties}><span>{String(i + 1).padStart(2, '0')}</span>{d}</li>)}
        </ul>
      </div>
    </section>

    <Marquee items={siteContent.pillars.flatMap(p => [p, siteContent.statement.replace('.', '')])}/>

    <section className="lp-creed">
      <SectionHeading eyebrow={siteContent.ideology} title="Our *Ideology*" align="center"/>
      <div className="lp-creed__grid">
        {ideology.map((item, i) => <article className="lp-creed__card" key={item.title} data-reveal="" data-spotlight="" data-tilt="" style={{'--i': i} as CSSProperties}>
          <span className="lp-creed__num">{String(i + 1).padStart(2, '0')}</span>
          <h3><span>We</span> <em className="lp-accent">{item.title.replace('We ', '')}</em></h3>
          <p>{item.text}</p>
          <div className="lp-creed__glyph" aria-hidden="true"><i/><i/><i/></div>
        </article>)}
      </div>
    </section>

    <section className="lp-culture">
      <figure className="lp-culture__media" data-scrub="through">
        <img src="/legacy-assets/b2401b41fbfd39d174d3da254ed6a1bf.jpg" alt="A Linchpin Global engineer testing an immersive VR experience" loading="lazy"/>
      </figure>
      <div className="lp-culture__copy">
        <Eyebrow>Culture</Eyebrow>
        <SplitTitle text={culture.title}/>
        <p className="lp-culture__text" data-reveal="">{culture.text}</p>
        <ol className="lp-culture__list">{culture.values.map((value, i) => <li key={value} data-reveal="" style={{'--i': i} as CSSProperties}><Rich text={value}/></li>)}</ol>
      </div>
    </section>

    <ConsultationCta/>
  </main>;
}
