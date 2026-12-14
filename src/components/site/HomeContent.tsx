import type {CSSProperties} from 'react';
import {homeContent} from '../../content/home';
import {servicesContent, serviceRoute} from '../../content/services';
import {Showreel} from './Showreel';
import {RealEstateShowcase} from './RealEstateShowcase';
import {SimqoShowcase} from './SimqoShowcase';
import {Arrow, Button, ButtonRow, CapabilityStrip, ConsultationCta, Eyebrow, Glyph, Marquee, PageHero, SectionHeading, SplitTitle} from './ContentPrimitives';

const pad = (n: number) => String(n).padStart(2, '0');

/* A bento tile's visual: the supplied capability footage, muted and looping.
   preload="none" keeps the five clips off the critical path — the browser fetches
   each one when its tile comes into view and autoplay starts. */
function CellVideo({src, poster, label}: {src: string; poster: string; label: string}) {
  return <video className="lp-bento__video" src={src} poster={poster} aria-label={label}
    autoPlay muted loop playsInline preload="none"/>;
}

export function HomeContent() {
  const {hero, showreel, training, bento, metrics, ideology, faqs, bottomCta} = homeContent;
  const services = servicesContent.items;
  const svc = (id: string) => services.find(x => x.id === id)!;
  return <main className="lp-page lp-home">
    <PageHero page="home" eyebrow={hero.eyebrow} title={hero.title}
      intro={<p>{hero.lead}</p>}
      meta={<Showreel scenes={showreel}/>} bleedMeta
      below={<CapabilityStrip items={hero.capabilities}/>}>
      <div className="lp-hero__actions" data-reveal=""><ButtonRow primary={hero.primaryCta} secondary={hero.secondaryCta}/></div>
    </PageHero>

    <section id="content" className="lp-metrics" aria-label="Linchpin Global impact">
      {metrics.map((m, i) => <div className="lp-metric" key={m.label} data-reveal="" style={{'--i': i} as CSSProperties}>
        <span className="lp-metric__index">{pad(i + 1)}</span>
        <strong className="lp-metric__value" data-scramble="">{m.value}</strong>
        <span className="lp-metric__label">{m.label}</span>
      </div>)}
    </section>

    <Marquee items={hero.capabilities.map(c => c.label)}/>

    <section className="lp-training">
      <header className="lp-training__head">
        <div className="lp-training__headline">
          <Eyebrow>{training.eyebrow}</Eyebrow>
          <SplitTitle text={training.title}/>
        </div>
        <p className="lp-training__intro" data-reveal="">{training.intro}</p>
      </header>

      <div className="lp-training__grid">
        <figure className="lp-training__showcase" data-reveal="">
          <div className="lp-glass lp-device">
            <video className="lp-device__video" src="/media/training/vr-headset-session.mp4"
              poster="/media/training/vr-headset-session.jpg" autoPlay muted loop playsInline
              preload="metadata"
              aria-label="A learner in a VR headset works through a pharmaceutical manufacturing training module: the airlock and gowning sequence, hand washing, the granulation room and the mixing cycle, ending with the cleanroom operators the training is modelled on."/>
            <figcaption className="lp-training__tags">
              {training.sectors.map(sec => <span key={sec.short}>
                <Glyph name={sec.icon}/>{sec.short}
              </span>)}
            </figcaption>
          </div>
          <div className="lp-training__cta">
            <Button href={serviceRoute('e-learning-simulators')}>Explore E-Learning &amp; VR Simulators</Button>
          </div>
        </figure>

        <div className="lp-training__side">
          <ol className="lp-training__stages">
            {training.stages.map((st, i) => <li key={st.key} className="lp-glass" data-reveal="" data-spotlight="" style={{'--i': i} as CSSProperties}>
              <span className="lp-training__icon" aria-hidden="true"><Glyph name={st.icon}/></span>
              <div className="lp-training__stage-body">
                <span className="lp-training__key">{st.key}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </div>
              <a className="lp-training__go" href={serviceRoute('e-learning-simulators')} aria-label={`${st.title}: explore E-Learning and VR simulators`}><Arrow/></a>
            </li>)}
          </ol>

          <ul className="lp-training__sectors">
            {training.sectors.map((sec, i) => <li key={sec.title} className="lp-glass" data-reveal="" data-spotlight="" style={{'--i': i} as CSSProperties}>
              <span className="lp-training__sector-icon" aria-hidden="true"><Glyph name={sec.icon}/></span>
              <b>{sec.title}</b>
              <span className="lp-training__sector-text">{sec.text}</span>
            </li>)}
          </ul>
        </div>
      </div>
    </section>

    <SimqoShowcase/>

    <RealEstateShowcase/>

    <section className="lp-bento-wrap">
      <SectionHeading eyebrow={bento.eyebrow} title={bento.title} intro={bento.intro} align="split"/>
      <div className="lp-bento">
        <a className="lp-bento__cell lp-glass lp-bento__cell--voice" href={serviceRoute('ai-automation')} data-reveal="" data-spotlight="">
          <CellVideo src="/media/automation/voice-command.mp4" poster="/media/automation/voice-command.jpg"
            label="An AI voice agent window listening and transcribing a spoken instruction into a task."/>
          <span className="lp-bento__meta"><b>Voice-Based Command Center</b><small>{svc('ai-automation').tagline}</small></span>
        </a>
        <a className="lp-bento__cell lp-glass lp-bento__cell--code" href={serviceRoute('agentic-ai')} data-reveal="" data-spotlight="" style={{'--i': 1} as CSSProperties}>
          <CellVideo src="/media/automation/coding-agents.mp4" poster="/media/automation/coding-agents.jpg"
            label="A coding agent picking up the task in a team workspace, writing and testing the code, then confirming the deployment."/>
          <span className="lp-bento__meta"><b>Automated Coding Agents</b><small>AI agents that write, test, and review code alongside your team</small></span>
        </a>
        <a className="lp-bento__cell lp-glass lp-bento__cell--sat" href={serviceRoute('computer-vision-remote-sensing')} data-reveal="" data-spotlight="" style={{'--i': 2} as CSSProperties}>
          <CellVideo src="/media/hero/computer-vision-detection.mp4" poster="/media/hero/computer-vision-detection.jpg"
            label="A detection dashboard drawing labelled boxes around people, vehicles and a bus in a live street scene."/>
          <span className="lp-bento__meta"><b>Satellite &amp; Drone Intelligence</b><small>{svc('computer-vision-remote-sensing').tagline}</small></span>
        </a>
        <a className="lp-bento__cell lp-glass lp-bento__cell--agents" href={serviceRoute('agentic-ai')} data-reveal="" data-spotlight="" style={{'--i': 3} as CSSProperties}>
          <CellVideo src="/media/hero/wall-simulation.mp4" poster="/media/hero/wall-simulation.jpg"
            label="An agent network board plotting signal flows and intensity across a world map."/>
          <span className="lp-bento__meta"><b>Multi-Agent Orchestration</b><small>{svc('agentic-ai').tagline}</small></span>
        </a>
      </div>
    </section>

    <section className="lp-ideology" data-scrub="sticky" data-ideology="" data-active="0">
      <div className="lp-ideology__pin">
        <div className="lp-ideology__head">
          <Eyebrow>{ideology.eyebrow}</Eyebrow>
          <SplitTitle text={ideology.title}/>
          <p className="lp-ideology__intro" data-reveal="">{ideology.intro}</p>
        </div>
        <div className="lp-ideology__body">
          <ol className="lp-ideology__steps">
            {ideology.items.map((item, i) => <li className="lp-ideology__step" key={item.title} data-step={i}>
              <span className="lp-ideology__num">{pad(i + 1)}</span>
              <h3 className="lp-ideology__word">{item.title}</h3>
              {/* Shown in place of the pinned frame once the section unpins (<=1024px). */}
              <img className={`lp-ideology__step-img${'framed' in item && item.framed ? ' lp-ideology__img--framed' : ''}`}
                src={item.image} alt={item.alt} loading="lazy" decoding="async"/>
              <p>{item.text}</p>
            </li>)}
          </ol>
          <div className="lp-ideology__visual">
            {ideology.items.map((item, i) => <img key={item.title} data-stage={i}
              className={`lp-ideology__img${'framed' in item && item.framed ? ' lp-ideology__img--framed' : ''}`}
              src={item.image} alt={item.alt} loading="lazy" decoding="async"/>)}
            <div className="lp-ideology__progress"><i/></div>
          </div>
        </div>
      </div>
    </section>

    <section className="lp-faq">
      <div className="lp-faq__aside">
        <Eyebrow>FAQ</Eyebrow>
        <SplitTitle text="Frequently Asked *Questions*"/>
        <p data-reveal="">Still deciding? Talk to us directly and we will map the right path for your initiative.</p>
        <div data-reveal=""><Button href="/contact-us/#contact" variant="primary">Book a Free Consultation</Button></div>
      </div>
      <div className="lp-faq__list">
        {faqs.map((f, i) => <details key={f.question} className="lp-faq__item" open={i === 0} data-reveal="">
          <summary><span className="lp-faq__num">{pad(i + 1)}</span><span className="lp-faq__q">{f.question}</span><span className="lp-faq__icon" aria-hidden="true"/></summary>
          <p>{f.answer}</p>
        </details>)}
      </div>
    </section>

    <ConsultationCta title={bottomCta.title} body={bottomCta.body} primary={bottomCta.primary} secondary={bottomCta.secondary}/>
  </main>;
}
