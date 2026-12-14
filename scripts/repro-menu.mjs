// Mobile menu stability probe. Records, every animation frame while the menu opens and closes,
// the nav panel's box, visibility and the header's transform, in WebKit (iPhone) and Chromium (Android).
// A stable menu covers the full viewport from the first frame it is visible and never changes size.
// Usage: PREVIEW_URL=http://localhost:3100 node scripts/repro-menu.mjs <label>
import {chromium, webkit, devices} from 'playwright';
import {saveJSON} from './shared.mjs';

const base = process.env.PREVIEW_URL || 'http://localhost:3100';
const label = process.argv[2] || 'baseline';
const dir = `migration/evidence/stability-sprint/menu-${label}`;
const engines = [
  {name: 'webkit-iphone13', type: webkit, device: devices['iPhone 13']},
  {name: 'chromium-pixel7', type: chromium, device: devices['Pixel 7']},
];
const probe = () => {
  const nav = document.querySelector('[data-nav]'), header = document.querySelector('#masthead'), toggle = document.querySelector('[data-nav-toggle]');
  window.__frames = [];
  let t0 = 0, clickAt = [];
  const tick = () => {
    const r = nav.getBoundingClientRect(), cs = getComputedStyle(nav), hs = getComputedStyle(header);
    window.__frames.push({t: Math.round(performance.now() - t0), top: Math.round(r.top), h: Math.round(r.height), w: Math.round(r.width), vis: cs.visibility, clip: cs.clipPath.slice(0, 22), headerTransform: hs.transform, open: document.documentElement.classList.contains('menu-open')});
  };
  // Sample from the first tap for 2.6s on a 16ms timer (headless WebKit throttles rAF).
  toggle.addEventListener('click', () => {
    clickAt.push(performance.now()); window.__clicks = clickAt;
    if (t0) return; t0 = performance.now();
    const id = setInterval(() => {tick(); if (performance.now() - t0 > 2600) clearInterval(id);}, 16);
  }, true);
};
const analyse = (frames, vh, vw) => {
  const firstVisible = frames.find(f => f.vis === 'visible');
  const visible = frames.filter(f => f.vis === 'visible');
  const wrongBox = visible.filter(f => f.h < vh - 2 || f.w < vw - 2 || f.top !== 0);
  const transformedWhileOpen = frames.filter(f => f.open && f.headerTransform !== 'none');
  return {tapToVisibleMs: firstVisible ? firstVisible.t : null, framesSampled: frames.length, visibleFrames: visible.length, panelNotFullViewportFrames: wrongBox.length, firstWrongBox: wrongBox[0] || null, headerTransformedWhileOpenFrames: transformedWhileOpen.length};
};

const report = {label, checkedAt: new Date().toISOString(), engines: []};
for (const engine of engines) {
  const browser = await engine.type.launch();
  const out = {engine: engine.name, scenarios: {}};
  try {
    for (const route of ['/', '/portfolio/']) for (const scenario of ['top-open', 'reveal-then-open', 'open-close']) {
      const ctx = await browser.newContext({...engine.device});
      const page = await ctx.newPage();
      if (engine.name.startsWith('chromium')) {const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', {rate: 4});}
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', m => {if (m.type() === 'error') errors.push(m.text());});
      await page.goto(base + route, {waitUntil: 'load'});
      await page.waitForTimeout(1800);
      const {innerHeight: vh, innerWidth: vw} = await page.evaluate(() => ({innerHeight, innerWidth}));
      if (scenario === 'reveal-then-open') {
        // Scroll down so the header hides, then scroll back up a little: the header slides back
        // in over .6s and the visitor taps the menu while it is still moving.
        for (let i = 0; i < 8; i++) {await page.evaluate(() => scrollBy(0, 300)); await page.waitForTimeout(60);}
        await page.waitForTimeout(800);
        await page.evaluate(() => scrollBy(0, -120));
        await page.waitForTimeout(120);
      }
      await page.evaluate(probe);
      const toggle = page.locator('[data-nav-toggle]');
      // A finger does not wait for the header to finish sliding in: fire the tap in-page.
      if (scenario === 'reveal-then-open') await page.evaluate(() => document.querySelector('[data-nav-toggle]').click());
      else await toggle.tap();
      if (scenario === 'open-close') {await page.waitForTimeout(1100); await toggle.tap();}
      await page.waitForTimeout(2700);
      const frames = await page.evaluate(() => window.__frames);
      const res = analyse(scenario === 'open-close' ? frames.filter(f => f.open || !frames.some(g => g.open)) : frames, vh, vw);
      if (scenario === 'open-close') {
        // After closing, the panel should animate away rather than vanish on the next frame.
        const closeIdx = frames.findIndex((f, i) => i > 0 && frames[i - 1].open && !f.open);
        res.framesVisibleAfterClose = closeIdx < 0 ? null : frames.slice(closeIdx).filter(f => f.vis === 'visible').length;
        res.scrollLockReleased = await page.evaluate(() => getComputedStyle(document.documentElement).overflow !== 'hidden');
      }
      res.errors = errors;
      await page.screenshot({path: `${dir}/${engine.name}${route === '/' ? '-home' : '-portfolio'}-${scenario}.png`});
      out.scenarios[`${route} ${scenario}`] = res;
      console.log(engine.name, route, scenario, JSON.stringify(res));
      await ctx.close();
    }
  } finally {await browser.close();}
  report.engines.push(out);
}
await saveJSON(`${dir}/report.json`, report);
