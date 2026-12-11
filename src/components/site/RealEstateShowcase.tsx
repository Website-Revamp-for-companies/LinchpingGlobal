import type {CSSProperties} from 'react';
import {homeContent} from '../../content/home';
import {serviceRoute} from '../../content/services';
import {Arrow, Button, Eyebrow, Glyph, SplitTitle} from './ContentPrimitives';

/** Homepage lead-practice showcase, using the same visual grammar as E-Learning. */
export function RealEstateShowcase() {
  const {realEstate} = homeContent;
  const href = serviceRoute('real-estate-solutions');
  return <section id="real-estate" className="lp-training lp-realestate" aria-label="Real Estate and immersive property experiences">
    <header className="lp-training__head">
      <div className="lp-training__headline">
        <Eyebrow>{realEstate.eyebrow}</Eyebrow>
        <SplitTitle text={realEstate.title}/>
      </div>
      <p className="lp-training__intro" data-reveal="">{realEstate.intro}</p>
    </header>
    <div className="lp-training__grid">
      <div className="lp-training__showcase" data-reveal="">
        <div className="lp-glass lp-device">
          <div className="lp-realestate__films">
            {realEstate.footage.map(clip => <figure className="lp-realestate__film" key={clip.title}>
              <video className="lp-realestate__video" data-service-video="" data-src={clip.src}
                poster={clip.poster} aria-label={clip.alt} muted loop playsInline preload="none"/>
              <figcaption className="lp-realestate__caption">{clip.title}</figcaption>
            </figure>)}
          </div>
          <div className="lp-training__tags" aria-label="Real estate audiences">
            {realEstate.sectors.map(sec => <span key={sec.short}><Glyph name={sec.icon}/>{sec.short}</span>)}
          </div>
        </div>
        <div className="lp-training__cta"><Button href={href}>Explore Real Estate Solutions</Button></div>
      </div>
      <div className="lp-training__side">
        <ol className="lp-training__stages">
          {realEstate.stages.map((st, i) => <li key={st.key} className="lp-glass" data-reveal="" data-spotlight="" style={{'--i': i} as CSSProperties}>
            <span className="lp-training__icon" aria-hidden="true"><Glyph name={st.icon}/></span>
            <div className="lp-training__stage-body">
              <span className="lp-training__key">{st.key}</span>
              <h3>{st.title}</h3>
              <p>{st.text}</p>
            </div>
            <a className="lp-training__go" href={href} aria-label={`${st.title}: explore Real Estate Solutions`}><Arrow/></a>
          </li>)}
        </ol>
        <ul className="lp-training__sectors">
          {realEstate.sectors.map((sec, i) => <li key={sec.title} className="lp-glass" data-reveal="" data-spotlight="" style={{'--i': i} as CSSProperties}>
            <span className="lp-training__sector-icon" aria-hidden="true"><Glyph name={sec.icon}/></span>
            <b>{sec.title}</b>
            <span className="lp-training__sector-text">{sec.text}</span>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}
