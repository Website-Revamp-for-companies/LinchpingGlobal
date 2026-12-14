import type {CSSProperties, ReactNode} from 'react';
import {siteContent} from '../../content/site';

/* ----------------------------------------------------------------------------
   Text helpers
   Titles in the content modules mark their accent phrase with *asterisks*.
---------------------------------------------------------------------------- */
type Part = {text: string; accent: boolean};
export function parts(text: string): Part[] {
  return text.split(/(\*[^*]+\*)/).filter(Boolean).map(chunk => chunk.startsWith('*') && chunk.endsWith('*') ? {text: chunk.slice(1, -1), accent: true} : {text: chunk, accent: false});
}
export function plain(text: string) {return text.replaceAll('*', '');}

/** Inline rich text; headings override the accent styling to keep one typeface. */
export function Rich({text}: {text: string}) {
  return <>{parts(text).map((p, i) => p.accent ? <em className="lp-accent" key={i}>{p.text}</em> : p.text)}</>;
}

/** Heading split into masked words so it can rise in, word by word, as it enters the viewport. */
export function SplitTitle({text, as = 'h2', className = ''}: {text: string; as?: 'h1' | 'h2' | 'h3'; className?: string}) {
  const Tag = as;
  let index = 0;
  const words = parts(text).flatMap((p, pi) => p.text.split(/\s+/).filter(Boolean).map((word, wi) => ({word, accent: p.accent, key: `${pi}-${wi}`})));
  return <Tag className={`lp-split ${className}`} data-reveal="">
    {words.map((w, i) => {
      const inner = <span className="lp-split__w" key={w.key}><span className="lp-split__i" style={{'--i': index++} as CSSProperties}>{w.accent ? <em className="lp-accent">{w.word}</em> : w.word}</span></span>;
      return i < words.length - 1 ? [inner, ' '] : [inner];
    })}
  </Tag>;
}

export function Eyebrow({children, light = false, split = false}: {children: ReactNode; light?: boolean; split?: boolean}) {
  const cls = `lp-eyebrow${light ? ' lp-eyebrow--light' : ''}`;
  // A pipe-separated eyebrow ("ENVISION | EMPOWER | EVALUATE") is the first beat of
  // the hero intro, so each word is wrapped to rise in turn behind its own mask.
  if (split && typeof children === 'string') {
    const words = children.split('|').map(w => w.trim()).filter(Boolean);
    return <p className={`${cls} lp-eyebrow--split`} data-reveal="">
      <span className="lp-eyebrow__dot" aria-hidden="true"/>
      {words.map((w, i) => <span className="lp-eyebrow__w" key={w} style={{'--i': i} as CSSProperties}>
        {i > 0 && <span className="lp-eyebrow__sep" aria-hidden="true">|</span>}
        <span className="lp-eyebrow__i">{w}</span>
      </span>)}
    </p>;
  }
  return <p className={cls}><span className="lp-eyebrow__dot" aria-hidden="true"/>{children}</p>;
}

export function SectionHeading({eyebrow, title, intro, align = 'left', as = 'h2'}: {eyebrow?: string; title: string; intro?: string; align?: 'left' | 'center' | 'split'; as?: 'h1' | 'h2'}) {
  return <header className={`lp-heading lp-heading--${align}`}>
    <div>{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<SplitTitle as={as} text={title}/></div>
    {intro && <p className="lp-heading__intro" data-reveal="">{intro}</p>}
  </header>;
}

/* ----------------------------------------------------------------------------
   Controls
---------------------------------------------------------------------------- */
export function Arrow() {
  return <svg className="lp-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function Button({href, children, variant = 'primary', className = ''}: {href: string; children: ReactNode; variant?: 'primary' | 'ghost' | 'light'; className?: string}) {
  return <a className={`lp-btn lp-btn--${variant} ${className}`} href={href} data-magnetic="">
    <span className="lp-btn__label" data-text={typeof children === 'string' ? children : undefined}>{children}</span>
    <span className="lp-btn__icon"><Arrow/></span>
  </a>;
}

export function ButtonRow({primary = siteContent.primaryCta.label, secondary = 'Explore Our Portfolio', secondaryHref = '/portfolio/'}: {primary?: string; secondary?: string; secondaryHref?: string}) {
  return <div className="lp-buttons"><Button href={siteContent.primaryCta.href}>{primary}</Button><Button href={secondaryHref} variant="ghost">{secondary}</Button></div>;
}

/* ----------------------------------------------------------------------------
   Brand
---------------------------------------------------------------------------- */
export function LogoMark({className = ''}: {className?: string}) {
  // The lime "pin" from the Linchpin logo: a filled disc crossed by the linking bar.
  return <svg className={`lp-mark ${className}`} viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.4"/>
    <circle cx="21.5" cy="20.5" r="13" fill="var(--lime)"/>
    <path d="M10.5 13.5 31 27" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="10.5" cy="13.5" r="1.6" fill="currentColor"/>
  </svg>;
}

export function Logo() {
  return <span className="lp-logo"><img className="lp-logo__image" src="/media/logo.webp" width="440" height="135" alt={siteContent.logoAlt}/></span>;
}

/* ----------------------------------------------------------------------------
   Sections
---------------------------------------------------------------------------- */
const heroModes = {home: 'sphere', about: 'helix', services: 'torus', service: 'torus', portfolio: 'terrain', contact: 'orbit', products: 'orbit'} as const;

export function PageHero({page, eyebrow, title, intro, children, meta, below, bleedMeta = false}: {page: keyof typeof heroModes; eyebrow: string; title: string; intro?: ReactNode; children?: ReactNode; meta?: ReactNode; below?: ReactNode; bleedMeta?: boolean}) {
  return <section className={`lp-hero lp-hero--${page}`} data-scrub="hero">
    <div className="lp-hero__stage" aria-hidden="true">
      <canvas className="lp-hero__canvas" data-ecosystem={heroModes[page]}/>
      <div className="lp-hero__vignette"/>
      <div className="lp-hero__grain"/>
    </div>
    {/* The home hero's footage bleeds to the viewport edge, so it sits outside the
        max-width inner track; every other hero keeps its meta inside the grid. */}
    {meta && bleedMeta && <div className="lp-hero__meta" data-reveal="">{meta}</div>}
    <div className="lp-hero__inner">
      <div className="lp-hero__copy">
        <Eyebrow split={eyebrow.includes('|')}>{eyebrow}</Eyebrow>
        <SplitTitle as="h1" text={title} className="lp-hero__title"/>
        {intro && <div className="lp-hero__intro" data-reveal="">{intro}</div>}
        {children}
      </div>
      {meta && !bleedMeta && <div className="lp-hero__meta" data-reveal="">{meta}</div>}
    </div>
    {below}
    <a className="lp-scrollcue" href="#content" aria-label="Scroll to content"><span/></a>
  </section>;
}

/* Capability icons for the hero strip: single-stroke marks, inherited colour. */
const CAP_ICONS: Record<string, ReactNode> = {
  chip: <><rect x="7" y="7" width="10" height="10" rx="2.2"/><path d="M10.5 10.5h3v3h-3z"/><path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3"/></>,
  layers: <><path d="M12 3.6 3.8 8 12 12.4 20.2 8 12 3.6Z"/><path d="m4 12 8 4.3 8-4.3"/><path d="m4 16 8 4.3 8-4.3"/></>,
  scan: <><path d="M4 8.5V6a2 2 0 0 1 2-2h2.5M15.5 4H18a2 2 0 0 1 2 2v2.5M20 15.5V18a2 2 0 0 1-2 2h-2.5M8.5 20H6a2 2 0 0 1-2-2v-2.5"/><circle cx="12" cy="12" r="3.1"/></>,
  image: <><rect x="3.6" y="5.2" width="16.8" height="13.6" rx="2.4"/><circle cx="9" cy="10" r="1.5"/><path d="m4.6 16.6 4.2-4 3.4 3.2 2.8-2.4 4.4 3.8"/></>,
  satellite: <><path d="m7.8 11.2 5-5M9.9 13.3 4.6 18.6M13.2 9.9l5.3-5.3"/><rect x="2.7" y="8.2" width="5.4" height="3.6" rx="1" transform="rotate(-45 5.4 10)"/><rect x="15.9" y="8.2" width="5.4" height="3.6" rx="1" transform="rotate(-45 18.6 10)"/><path d="M12.2 14.4a3.4 3.4 0 0 1 4.8 4.8"/></>,
  play: <><rect x="3" y="4.6" width="18" height="12.4" rx="2.3"/><path d="M10.2 8.6 14.4 11l-4.2 2.4V8.6Z"/><path d="M8.5 20.4h7"/></>,
  cube: <><path d="M12 3.4 4.2 7.7v8.6L12 20.6l7.8-4.3V7.7L12 3.4Z"/><path d="m4.4 7.8 7.6 4.2 7.6-4.2M12 12v8.5"/></>,
  stack: <><rect x="3.8" y="4.2" width="16.4" height="4.4" rx="1.6"/><rect x="3.8" y="10.4" width="16.4" height="4.4" rx="1.6"/><path d="M6.6 18.6h10.8"/></>,
};

/* Section glyphs: the same single-stroke language as the capability marks, used by
   the lead-practice stage cards and sector cards. */
const GLYPHS: Record<string, ReactNode> = {
  target: <><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="3.6"/><path d="M12 12 19.6 4.4M16.4 4.2l.5 2.9 2.9.5"/></>,
  cube: <><path d="M12 3.4 4.2 7.7v8.6L12 20.6l7.8-4.3V7.7L12 3.4Z"/><path d="m4.4 7.8 7.6 4.2 7.6-4.2M12 12v8.5"/></>,
  chart: <><path d="M4.4 19.6h15.2"/><rect x="6.2" y="12.4" width="3.2" height="5.4" rx="1"/><rect x="11.4" y="8.6" width="3.2" height="9.2" rx="1"/><rect x="16.6" y="5" width="3.2" height="12.8" rx="1"/></>,
  health: <><path d="M12 2.8 4.8 5.6v6c0 4.4 2.9 8.2 7.2 9.6 4.3-1.4 7.2-5.2 7.2-9.6v-6L12 2.8Z"/><path d="M12 8.2v7M8.5 11.7h7"/></>,
  factory: <><path d="M3.4 20.6h17.2"/><path d="M4.2 20.6V11.4l5 3.1V11.4l5 3.1V8.2h5.6v12.4"/><path d="M6.6 17.8h1.8M11.6 17.8h1.8M16.6 17.8h1.8"/></>,
  people: <><circle cx="9.2" cy="9" r="2.9"/><path d="M3.8 19.2c0-3 2.4-5.2 5.4-5.2s5.4 2.2 5.4 5.2"/><path d="M15.4 7.1a2.9 2.9 0 0 1 0 5.6M16.4 14.4c2.3.4 3.8 2.3 3.8 4.8"/></>,
  book: <><path d="M12 7.2C10.4 5.8 8.3 5.1 5.2 5.1v12c3.1 0 5.2.7 6.8 2.1 1.6-1.4 3.7-2.1 6.8-2.1v-12c-3.1 0-5.2.7-6.8 2.1Z"/><path d="M12 7.2v12"/></>,
};

/** One section glyph, inheriting colour and sized by its container. */
export function Glyph({name}: {name: string}) {
  return <svg className="lp-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{GLYPHS[name]}</svg>;
}

export function CapabilityStrip({items}: {items: readonly {icon: string; label: string; href: string}[]}) {
  return <ul className="lp-caps" data-reveal="" aria-label="What we build">
    {items.map((c, i) => <li key={c.label} style={{'--i': i} as CSSProperties}>
      <a href={c.href}>
        <span className="lp-caps__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{CAP_ICONS[c.icon]}</svg>
        </span>
        <span className="lp-caps__label">{c.label}</span>
      </a>
    </li>)}
  </ul>;
}

export function Marquee({items, reverse = false}: {items: readonly string[]; reverse?: boolean}) {
  // The row is rendered twice to loop seamlessly, and callers may repeat an item,
  // so keys are positional rather than content-based.
  const row = (pass: number) => items.map((item, i) => <span className="lp-marquee__item" key={`${pass}-${i}`}>{item}<LogoMark className="lp-marquee__sep"/></span>);
  return <div className={`lp-marquee${reverse ? ' lp-marquee--reverse' : ''}`} aria-hidden="true"><div className="lp-marquee__track">{row(0)}{row(1)}</div></div>;
}

export function ConsultationCta({title = 'Ready to build for *the big picture?*', body = 'Partner with Linchpin Global to turn complex technology into your competitive advantage.', primary = 'Book a Free Consultation', secondary, secondaryHref = '/portfolio/'}: {title?: string; body?: string; primary?: string; secondary?: string; secondaryHref?: string}) {
  return <section className="lp-cta" data-scrub="through">
    <div className="lp-cta__glow" aria-hidden="true"/>
    <div className="lp-cta__rings" aria-hidden="true"><i/><i/><i/><i/></div>
    <Eyebrow>Envision · Empower · Evaluate</Eyebrow>
    <SplitTitle text={title} className="lp-cta__title"/>
    {body && <p className="lp-cta__body" data-reveal="">{body}</p>}
    <div className="lp-buttons lp-buttons--center" data-reveal="">
      <Button href="/contact-us/#contact">{primary}</Button>
      {secondary && <Button href={secondaryHref} variant="ghost">{secondary}</Button>}
    </div>
  </section>;
}
