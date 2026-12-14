import type {CSSProperties} from 'react';
import {simqo} from '../../content/products';
import {Button, Eyebrow, SplitTitle} from './ContentPrimitives';

type Poster = typeof simqo.poster;

/** The SIMQO film's own thumbnail, self-hosted in two sizes and two formats. */
export function ProductPoster({poster, sizes}: {poster: Poster; sizes: string}) {
  return <picture>
    <source type="image/webp" srcSet={`${poster.smallWebp} 640w, ${poster.webp} 1280w`} sizes={sizes}/>
    <img className="lp-products__poster" src={poster.src} srcSet={`${poster.small} 640w, ${poster.src} 1280w`} sizes={sizes}
      width={poster.width} height={poster.height} alt={poster.alt} loading="lazy" decoding="async"/>
  </picture>;
}

const highlights = [
  {key: 'Simulate', text: 'Immersive 3D cleanroom and process environments, performed in VR with hand controllers.'},
  {key: 'Guide', text: 'Step-by-step prompts, safety cues and instant feedback on every action.'},
  {key: 'Evaluate', text: 'Saved scores, progress tracking and skill-gap visibility in a learning dashboard.'},
];

/** Home page: premium showcase for the proprietary SIMQO product. */
export function SimqoShowcase() {
  return <section className="lp-simqo" aria-labelledby="lp-simqo-title">
    <div className="lp-simqo__glow" aria-hidden="true"/>
    <div className="lp-simqo__copy">
      <Eyebrow>Proprietary Product</Eyebrow>
      <div id="lp-simqo-title"><SplitTitle text="Meet SIMQO: Simulation + *Quality Operations.*"/></div>
      <p className="lp-simqo__intro" data-reveal="">{simqo.summary}</p>
      <ul className="lp-simqo__points">
        {highlights.map((h, i) => <li key={h.key} data-reveal="" style={{'--i': i} as CSSProperties}><b>{h.key}</b><span>{h.text}</span></li>)}
      </ul>
      <div className="lp-buttons" data-reveal="">
        <Button href={simqo.route}>Explore SIMQO</Button>
        <Button href={simqo.demo.href} variant="ghost">{simqo.demo.cta}</Button>
      </div>
    </div>
    <a className="lp-simqo__visual lp-glass" href={simqo.route} data-reveal="" data-tilt="" aria-label="Explore SIMQO">
      <ProductPoster poster={simqo.poster} sizes="(max-width: 1024px) 92vw, 640px"/>
    </a>
  </section>;
}
