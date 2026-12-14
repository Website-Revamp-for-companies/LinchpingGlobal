// Portfolio closing CTA ("Have a big-picture initiative in mind?") visibility probe.
// For each way of arriving at the section, records how long until the heading words and the
// button are actually visible (computed transform/opacity), not merely present in the DOM.
// Usage: PREVIEW_URL=http://localhost:3100 node scripts/repro-portfolio-cta.mjs <label>
import {chromium, webkit, devices} from 'playwright';
import {saveJSON} from './shared.mjs';

const base = process.env.PREVIEW_URL || 'http://localhost:3100';
const label = process.argv[2] || 'baseline';
const dir = `migration/evidence/stability-sprint/portfolio-cta-${label}`;
const state = () => {
  const cta = [...document.querySelectorAll('.lp-cta')].at(-1);
  if (!cta) return {present: false};
  const title = cta.querySelector('.lp-cta__title'), words = [...cta.querySelectorAll('.lp-split__i')], btns = cta.querySelector('.lp-buttons');
  const r = cta.getBoundingClientRect();
  const wordsShown = words.filter(w => getComputedStyle(w).transform === 'none' || /matrix\(1, 0, 0, 1, 0, 0\)/.test(getComputedStyle(w).transform)).length;
  return {present: true, inViewport: r.top < innerHeight && r.bottom > 0, titleIn: title.classList.contains('is-in'), words: words.length, wordsShown, buttonOpacity: +getComputedStyle(btns).opacity, buttonIn: btns.classList.contains('is-in')};
};
const visible = s => s.present && s.inViewport && s.wordsShown === s.words && s.buttonOpacity > 0.95;
const waitVisible = async (page, ms = 6000) => {
  const t0 = Date.now(); let s;
  while (Date.now() - t0 < ms) {s = await page.evaluate(state); if (visible(s)) return {visibleAfterMs: Date.now() - t0, ...s}; await page.waitForTimeout(100);}
  return {visibleAfterMs: null, ...s};
};
const toBottom = page => page.evaluate(() => {const c = [...document.querySelectorAll('.lp-cta')].at(-1); scrollTo(0, c.offsetTop - innerHeight * 0.2);});

const engines = [
  {name: 'chromium-pixel7', type: chromium, device: devices['Pixel 7'], cpu: 4},
  {name: 'chromium-desktop', type: chromium, device: {viewport: {width: 1440, height: 900}}, cpu: 1},
  {name: 'webkit-iphone13', type: webkit, device: devices['iPhone 13'], cpu: 1},
];
const report = {label, checkedAt: new Date().toISOString(), results: []};
for (const engine of engines) {
  const browser = await engine.type.launch();
  try {
    for (const scenario of ['direct-jump', 'gradual-scroll', 'refresh-at-bottom', 'from-other-page-then-back', 'resize-after-load', 'js-init-failure']) {
      const ctx = await browser.newContext({...engine.device});
      const page = await ctx.newPage();
      if (engine.cpu > 1) {const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', {rate: engine.cpu});}
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      if (scenario === 'js-init-failure') {
        // Simulate the animation runtime failing to start: an exception thrown inside the
        // first hero mount (the canvas context) aborts everything mounted after it.
        await page.addInitScript(() => {const orig = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (...a) {if (this.matches('[data-ecosystem]')) throw new Error('simulated canvas failure'); return orig.apply(this, a);};});
      }
      await page.goto(base + '/portfolio/', {waitUntil: 'domcontentloaded'});
      let res;
      if (scenario === 'direct-jump' || scenario === 'js-init-failure') {await page.waitForTimeout(1500); await toBottom(page); res = await waitVisible(page);}
      else if (scenario === 'gradual-scroll') {await page.waitForTimeout(1500); for (let i = 0; i < 40; i++) {const end = await page.evaluate(() => {scrollBy(0, innerHeight * 0.7); return scrollY + innerHeight >= document.documentElement.scrollHeight - 4;}); await page.waitForTimeout(80); if (end) break;} await toBottom(page); res = await waitVisible(page);}
      else if (scenario === 'refresh-at-bottom') {await page.waitForTimeout(1500); await toBottom(page); await page.waitForTimeout(400); await page.reload({waitUntil: 'domcontentloaded'}); await page.waitForTimeout(300); await toBottom(page); res = await waitVisible(page);}
      else if (scenario === 'from-other-page-then-back') {await page.waitForTimeout(1000); await toBottom(page); await page.waitForTimeout(800); await page.goto(base + '/contact-us/', {waitUntil: 'domcontentloaded'}); await page.waitForTimeout(600); await page.goBack({waitUntil: 'domcontentloaded'}); await page.waitForTimeout(300); await toBottom(page); res = await waitVisible(page);}
      else {await page.waitForTimeout(1500); await page.setViewportSize({width: 1024, height: 700}); await page.waitForTimeout(200); await page.setViewportSize(engine.device.viewport || {width: 390, height: 844}); await toBottom(page); res = await waitVisible(page);}
      res.errors = [...new Set(errors)];
      res.engine = engine.name; res.scenario = scenario;
      await page.screenshot({path: `${dir}/${engine.name}-${scenario}.png`});
      console.log(JSON.stringify(res));
      report.results.push(res);
      await ctx.close();
    }
  } finally {await browser.close();}
}
await saveJSON(`${dir}/report.json`, report);
