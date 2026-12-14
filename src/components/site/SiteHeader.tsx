import type {CSSProperties} from 'react';
import {productNav, serviceNav, siteContent} from '../../content/site';
import {Arrow, Logo} from './ContentPrimitives';
import {ServiceVisual} from './ServiceVisual';

const pageById: Record<number, string> = {30: '/', 875: '/about-us/', 688: '/services/', 1440: '/portfolio/', 861: '/contact-us/'};

export function ThemeToggle() {
  return <button className="lp-theme" type="button" data-theme-toggle="" aria-label="Switch colour theme" title="Switch light / dark">
    <svg className="lp-theme__sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>
    <svg className="lp-theme__moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z"/></svg>
  </button>;
}

export function SiteHeader({pageId, route = '/'}: {pageId: number; route?: string}) {
  const active = route.startsWith('/products/') ? '/products/' : pageById[pageId];
  return <header id="masthead" className="lp-header">
    <div className="header lp-header__bar">
      <a className="lp-header__logo" href="/" aria-label="Linchpin Global home" title={siteContent.logoAlt}><Logo/></a>
      <nav className="lp-nav" aria-label="Primary navigation" data-nav="">
        <span className="lp-nav__glow" aria-hidden="true" data-nav-glow=""/>
        <ul id="lp-primary-menu" className="lp-nav__list">
          {siteContent.nav.map((item, i) => {
            const isServices = item.href === '/services/';
            const isProducts = item.href === '/products/';
            const hasMenu = isServices || isProducts;
            const current = active === item.href;
            return <li key={item.href} className={`${current ? 'current-menu-item' : ''}${hasMenu ? ' lp-nav__has-mega' : ''}`} style={{'--i': i} as CSSProperties}>
              <a href={item.href} aria-current={current && route === item.href ? 'page' : undefined} data-nav-link="">
                <span className="lp-nav__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="lp-nav__label">{item.label}</span>
                {hasMenu && <svg className="lp-nav__caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5l3-3"/></svg>}
              </a>
              {isServices && <div className="lp-mega" data-mega="">
                <div className="lp-mega__inner">
                  <a className="lp-mega__feature" href={serviceNav[0].href}>
                    <span className="lp-mega__badge">Lead practice</span>
                    <ServiceVisual kind={serviceNav[0].visual}/>
                    <b>{serviceNav[0].label}</b><small>{serviceNav[0].tagline}</small>
                  </a>
                  <ul className="lp-mega__list">
                    {serviceNav.slice(1).map(s => <li key={s.href}><a href={s.href} aria-current={route === s.href ? 'page' : undefined}>
                      <span className="lp-mega__icon"><ServiceVisual kind={s.visual}/></span>
                      <span><b>{s.label}</b><small>{s.tagline}</small></span>
                    </a></li>)}
                    <li className="lp-mega__all"><a href="/services/">All services overview <Arrow/></a></li>
                  </ul>
                </div>
              </div>}
              {isProducts && <div className="lp-mega lp-mega--products" data-mega="">
                <div className="lp-mega__inner">
                  <a className="lp-mega__feature lp-mega__feature--product" href={productNav[0].href}>
                    <span className="lp-mega__badge">Proprietary</span>
                    <img className="lp-mega__poster" src={productNav[0].poster.small} width={640} height={360} alt="" loading="lazy" decoding="async"/>
                    <b>{productNav[0].label}</b><small>{productNav[0].tagline}</small>
                  </a>
                  <ul className="lp-mega__list">
                    {productNav.map(p => <li key={p.href}><a href={p.href} aria-current={route === p.href ? 'page' : undefined}>
                      <span><b>{p.label}</b><small>Immersive 3D simulation &amp; VR training for pharmaceutical manufacturing</small></span>
                    </a></li>)}
                    <li className="lp-mega__all"><a href="/products/">All products <Arrow/></a></li>
                  </ul>
                </div>
              </div>}
            </li>;
          })}
        </ul>
        <div className="lp-nav__mobile-services">
          <p>Services</p>
          <ul>{serviceNav.map(s => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
        </div>
        <div className="lp-nav__mobile-foot"><span>{siteContent.ideology}</span><a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a></div>
      </nav>
      <div className="lp-header__actions">
        <ThemeToggle/>
        <a className="lp-header__cta" href={siteContent.primaryCta.href} data-magnetic=""><span>{siteContent.primaryCta.label}</span><Arrow/></a>
        <button className="lp-nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="lp-primary-menu" data-nav-toggle=""><span/><span/></button>
      </div>
    </div>
  </header>;
}
