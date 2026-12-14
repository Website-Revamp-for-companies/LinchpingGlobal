import {portfolioContent} from '../../content/portfolio';
import {ConsultationCta, Eyebrow, PageHero} from './ContentPrimitives';

export function PortfolioContent({tourSrc}: {tourSrc: string}) {
  const {hero, featured, blueMall, bottomCta} = portfolioContent;
  return <main className="lp-page lp-portfolio">
    <PageHero page="portfolio" eyebrow={hero.eyebrow} title={hero.title} intro={<p>{hero.intro}</p>}
      meta={<div className="lp-hud lp-hud--stats"><div><b>313+</b>Projects delivered</div><div><b>1.2M+</b>Users engaged</div></div>}/>

    <section id="content" className="lp-work lp-tour">
      <header className="lp-tour__head">
        <Eyebrow>Featured Showcase</Eyebrow>
        <h2 className="lp-tour__title">{featured.subtitle}</h2>
        <p className="lp-tour__project">{featured.title}</p>
      </header>
      <div className="lp-tour__stage" data-tour-frame="">
        {/* The tour (~20MB, WebGL, same origin so it shares this page's main thread) starts
            loading as the visitor approaches it, not with the page: see `data-tour-src` in
            native-interactions. */}
        <iframe className="lp-tour__iframe" data-tour-iframe="" data-tour-src={tourSrc}
          title="35th National Games interactive 3D virtual tour"
          allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/>
        <button type="button" className="lp-tour__audio" data-tour-audio="" aria-pressed="false" aria-label="Turn tour sound off">
          <span className="lp-tour__audio-icon" aria-hidden="true"><i/><i/><i/></span>
          <span data-tour-audio-label="">Sound on</span>
        </button>
      </div>
      <div className="lp-tour__info">
        <p className="lp-feature__cat">{featured.category}</p>
        <p>{featured.overview}</p>
        <ul className="lp-feature__zones">{featured.zones.map(z => <li key={z}>{z}</li>)}</ul>
      </div>
    </section>

    <section id="blue-mall" className="lp-work lp-case">
      <header className="lp-tour__head">
        <Eyebrow>Case Study</Eyebrow>
        <h2 className="lp-tour__title">{blueMall.subtitle}</h2>
        <p className="lp-tour__project">{blueMall.title}</p>
      </header>
      <div className="lp-case__stage">
        <video className="lp-case__video" data-service-video="" data-src={blueMall.media.src}
          poster={blueMall.media.poster} aria-label={blueMall.media.alt} tabIndex={-1}
          autoPlay muted loop playsInline preload="none"/>
      </div>
      <div className="lp-tour__info">
        <p className="lp-feature__cat">{blueMall.category}</p>
        <p>{blueMall.overview}</p>
        <ul className="lp-feature__zones">{blueMall.zones.map(z => <li key={z}>{z}</li>)}</ul>
      </div>
    </section>

    <ConsultationCta title={bottomCta.title} body="" primary={bottomCta.button}/>
  </main>;
}
