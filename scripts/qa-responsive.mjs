// Responsive and functional QA for the stability/product sprint.
// Every route at every width: horizontal overflow, page errors, console errors, nav and CTA
// presence; key widths also get full-page screenshots in both themes. Plus: mobile menu
// open/close at every width <=1024, the desktop Products dropdown, the YouTube facade, and an
// HTTP check of every internal link found. External requests are blocked (no YouTube, no CDN).
// Usage: PREVIEW_URL=http://localhost:3101 node scripts/qa-responsive.mjs <label>
import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
import {saveJSON} from './shared.mjs';

const base = process.env.PREVIEW_URL || 'http://localhost:3101';
if (!['localhost', '127.0.0.1'].includes(new URL(base).hostname)) throw Error('Local preview only');
const label = process.argv[2] || 'final';
const dir = `migration/evidence/stability-sprint/qa-${label}`;
await mkdir(`${dir}/shots`, {recursive: true});
const routes = ['/', '/about-us/', '/services/', '/services/e-learning-simulators/', '/products/', '/products/simqo/', '/portfolio/', '/contact-us/'];
const widths = process.env.WIDTHS ? process.env.WIDTHS.split(',').map(Number) : [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
const heightFor = w => w <= 430 ? 844 : w <= 1024 ? 1024 : w >= 1920 ? 1080 : 900;
const extra = [{name: 'landscape-667x375', width: 667, height: 375, mobile: true}, {name: 'landscape-844x390', width: 844, height: 390, mobile: true}];
const shotWidths = new Set([390, 768, 1440]);
const slug = r => r === '/' ? 'home' : r.split('/').filter(Boolean).join('-');

const browser = await chromium.launch();
const results = [], links = new Set();
const run = async ({route, width, height, theme = 'dark', mobile = width <= 430, name = String(width), shot = false}) => {
  const r = {route, viewport: name, width, height, theme, errors: [], consoleErrors: [], checks: {}};
  const ctx = await browser.newContext({viewport: {width, height}, isMobile: mobile, hasTouch: mobile, colorScheme: theme});
  await ctx.addInitScript(t => {try {localStorage.setItem('lp-theme', t);} catch {}}, theme);
  await ctx.route('**/*', rt => {const u = new URL(rt.request().url()); return u.origin === new URL(base).origin || /^(data|blob):/.test(u.protocol) ? rt.continue() : rt.abort();});
  const page = await ctx.newPage();
  page.on('pageerror', e => r.errors.push(e.message));
  page.on('console', m => {if (m.type() !== 'error') return; const url = m.location()?.url || ''; if (/35th_national_games_tour/.test(url)) return; if (/ERR_FAILED|net::ERR_/.test(m.text())) return; r.consoleErrors.push(m.text().slice(0, 200));});
  try {
    const res = await page.goto(base + route, {waitUntil: 'load', timeout: 45000});
    r.checks.status = res.status();
    await page.waitForTimeout(400);
    r.checks.theme = await page.evaluate(() => document.documentElement.dataset.theme);
    r.checks.h1 = (await page.locator('h1').first().textContent())?.replace(/\s+/g, ' ').trim();
    r.checks.navProducts = await page.locator('#lp-primary-menu > li > a[href="/products/"]').count() === 1;
    r.checks.canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    // Scroll through so every reveal and lazy element initialises. Instant scrolls: the site
    // sets scroll-behavior: smooth, and overlapping smooth scrolls cancel each other.
    for (let i = 0; i < 120; i++) {const end = await page.evaluate(() => {scrollBy({top: innerHeight * 0.8, behavior: 'instant'}); return scrollY + innerHeight >= document.documentElement.scrollHeight - 4;}); await page.waitForTimeout(70); if (end) break;}
    await page.waitForTimeout(1400);
    const o = await page.evaluate(() => ({scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth}));
    r.checks.noHorizontalOverflow = o.scrollWidth <= o.clientWidth + 1; r.checks.overflow = o;
    // The closing CTA must be visible (not just present).
    await page.evaluate(() => {const c = [...document.querySelectorAll('.lp-cta')].at(-1); c?.scrollIntoView({behavior: 'instant', block: 'center'});});
    await page.waitForTimeout(1300);
    r.checks.ctaVisible = await page.evaluate(() => {const c = [...document.querySelectorAll('.lp-cta')].at(-1); if (!c) return null; const b = c.querySelector('.lp-buttons'); return !!b && +getComputedStyle(b).opacity > 0.5;});
    for (const href of await page.$$eval('a[href]', as => as.map(a => a.getAttribute('href')))) if (href && href.startsWith('/')) links.add(href.split('#')[0] || '/');
    if (width <= 1024) {
      await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'})); await page.waitForTimeout(300);
      const toggle = page.locator('[data-nav-toggle]');
      await toggle.click();
      await page.waitForTimeout(950);
      const open = await page.evaluate(() => {const n = document.querySelector('[data-nav]').getBoundingClientRect(); const p = document.querySelector('#lp-primary-menu > li > a[href="/products/"]').getBoundingClientRect(); return {expanded: document.querySelector('[data-nav-toggle]').getAttribute('aria-expanded'), full: Math.round(n.height) >= innerHeight - 1 && Math.round(n.width) >= innerWidth - 1, productsLinkReachable: p.height > 0, locked: getComputedStyle(document.documentElement).overflow === 'hidden'};});
      if (shot && theme === 'dark') await page.screenshot({path: `${dir}/shots/${slug(route)}-${name}-menu.png`});
      await page.keyboard.press('Escape'); await page.waitForTimeout(1300);
      const closed = await page.evaluate(() => ({expanded: document.querySelector('[data-nav-toggle]').getAttribute('aria-expanded'), hidden: getComputedStyle(document.querySelector('[data-nav]')).visibility === 'hidden'}));
      r.checks.mobileMenu = open.expanded === 'true' && open.full && open.productsLinkReachable && open.locked && closed.expanded === 'false' && closed.hidden;
      if (!r.checks.mobileMenu) r.checks.mobileMenuDetail = {open, closed};
    } else {
      await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'})); await page.waitForTimeout(300);
      await page.locator('#lp-primary-menu > li > a[href="/products/"]').hover(); await page.waitForTimeout(1200);
      r.checks.productsDropdown = await page.evaluate(() => {const m = document.querySelector('.lp-mega--products'); const cs = getComputedStyle(m); const rr = m.getBoundingClientRect(); return cs.visibility === 'visible' && +cs.opacity > 0.9 && rr.right <= innerWidth && rr.left >= 0;});
      if (shot && theme === 'dark' && route === '/products/simqo/') await page.screenshot({path: `${dir}/shots/products-dropdown-${name}.png`});
      await page.mouse.move(5, height - 5);
    }
    if (route === '/products/simqo/') {
      const facade = page.locator('.lp-yt__facade');
      r.checks.facadeNoIframeBeforeClick = await page.locator('.lp-yt iframe').count() === 0;
      await facade.scrollIntoViewIfNeeded(); await facade.click(); await page.waitForTimeout(300);
      r.checks.facadeIframeAfterClick = (await page.locator('.lp-yt iframe').getAttribute('src'))?.startsWith('https://www.youtube-nocookie.com/embed/oq4yDEmn1TY') === true;
    }
    if (shot) {
      await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'})); await page.waitForTimeout(500);
      await page.screenshot({path: `${dir}/shots/${slug(route)}-${name}-${theme}.png`, fullPage: true});
      r.screenshot = `${dir}/shots/${slug(route)}-${name}-${theme}.png`;
    }
  } catch (e) {r.errors.push('QA: ' + e.message.split('\n')[0]);}
  await ctx.close();
  const bools = Object.entries(r.checks).filter(([, v]) => typeof v === 'boolean');
  r.passed = r.errors.length === 0 && r.consoleErrors.length === 0 && r.checks.status === 200 && bools.every(([, v]) => v) && r.checks.ctaVisible !== false;
  results.push(r);
  console.log(r.passed ? 'PASS' : 'FAIL', route, name, theme, r.passed ? '' : JSON.stringify({errors: r.errors, consoleErrors: r.consoleErrors, checks: r.checks}));
};
try {
  for (const route of routes) {
    for (const width of widths) await run({route, width, height: heightFor(width), shot: shotWidths.has(width)});
    if (process.env.WIDTHS) continue; // targeted rerun: widths only
    for (const width of [390, 1440]) await run({route, width, height: heightFor(width), theme: 'light', shot: true});
    for (const e of extra) await run({route, width: e.width, height: e.height, mobile: e.mobile, name: e.name});
  }
  const linkResults = [];
  for (const href of [...links].sort()) {const res = await fetch(base + href, {redirect: 'manual'}); linkResults.push({href, status: res.status}); await res.body?.cancel();}
  const summary = {total: results.length, passed: results.filter(r => r.passed).length, failed: results.filter(r => !r.passed).map(r => `${r.route} ${r.viewport} ${r.theme}`), internalLinks: linkResults.length, brokenLinks: linkResults.filter(l => l.status !== 200)};
  console.log(JSON.stringify(summary, null, 1));
  await saveJSON(`${dir}/report.json`, {label, checkedAt: new Date().toISOString(), base, summary, links: linkResults, results});
} finally {await browser.close();}
