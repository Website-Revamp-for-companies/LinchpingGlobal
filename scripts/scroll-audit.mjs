// Mobile scroll smoothness and reveal latency.
// Usage: PREVIEW_URL=http://localhost:3100 node scripts/scroll-audit.mjs <label> [runs]
// Pixel-class phone: 390x844 @3x, touch, 4x CPU. Each run scrolls the whole page with a
// synthesized touch fling sequence (compositor-driven, like a real finger) and records:
//  - frame intervals (rAF) during the scroll: p50/p95, and frames over 25ms / 50ms
//  - main-thread task, style and layout time spent per second of scrolling
//  - reveal latency: for every [data-reveal] element, ms from first pixel on screen to fully
//    shown (opacity >= .99). "late" = still hidden 400ms after entering the viewport.
import {chromium} from 'playwright';
import {saveJSON} from './shared.mjs';

const base = process.env.PREVIEW_URL || 'http://localhost:3100';
if (!['localhost', '127.0.0.1'].includes(new URL(base).hostname)) throw Error('Local preview only');
const label = process.argv[2] || 'baseline';
const runs = Number(process.argv[3] || 2);
const routes = (process.env.ROUTES || '/,/about-us/,/services/,/portfolio/,/products/simqo/').split(',');
const innerEnd = ([bottom, height]) => bottom >= height - 4;
const median = xs => {const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)] ?? 0;};
const pct = (xs, p) => {const s = [...xs].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(s.length * p))] ?? 0;};

const probe = () => {
  const st = window.__scroll = {frames: [], reveals: [], recording: false};
  let last = 0;
  const loop = t => {if (st.recording && last) st.frames.push(t - last); last = t; requestAnimationFrame(loop);};
  requestAnimationFrame(loop);
  addEventListener('DOMContentLoaded', () => {
    const seen = new Map();
    const io = new IntersectionObserver(es => {for (const e of es) if (e.isIntersecting && !seen.has(e.target)) seen.set(e.target, performance.now());}, {threshold: 0});
    document.querySelectorAll('[data-reveal]').forEach(n => io.observe(n));
    const done = new Set();
    const check = () => {
      for (const [n, t0] of seen) if (!done.has(n) && +getComputedStyle(n).opacity >= 0.99) {done.add(n); st.reveals.push(performance.now() - t0);}
      requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  });
};

const browser = await chromium.launch();
const out = {label, base, checkedAt: new Date().toISOString(), runs, results: []};
try {
  for (const route of routes) {
    const samples = [];
    for (let r = 0; r < runs; r++) {
      const ctx = await browser.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 3, isMobile: true, hasTouch: true});
      await ctx.route('**/*', rt => new URL(rt.request().url()).origin === new URL(base).origin || /^(data|blob):/.test(rt.request().url()) ? rt.continue() : rt.abort());
      await ctx.addInitScript(probe);
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send('Performance.enable');
      await cdp.send('Emulation.setCPUThrottlingRate', {rate: 4});
      await page.goto(base + route, {waitUntil: 'load', timeout: 60000});
      await page.waitForTimeout(3000);
      const metrics = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
      const before = await metrics();
      await page.evaluate(() => {window.__scroll.recording = true;});
      const t0 = Date.now();
      // Finger flings of 600px, repeated until the bottom: ~what a visitor reading the page does.
      for (let i = 0; i < 60; i++) {
        const y0 = await page.evaluate(() => scrollY);
        if (innerEnd(await page.evaluate(() => [innerHeight + scrollY, document.documentElement.scrollHeight]))) break;
        // 'default' on a touch context is dispatched as a compositor gesture; 'touch' does not
        // scroll in headless Chromium.
        await cdp.send('Input.synthesizeScrollGesture', {x: 195, y: 600, yDistance: -600, speed: 1200, gestureSourceType: 'default', repeatCount: 1});
        await page.waitForTimeout(250);
        if (await page.evaluate(() => scrollY) === y0) break;
      }
      await page.evaluate(() => {window.__scroll.recording = false;});
      const secs = (Date.now() - t0) / 1000;
      const after = await metrics();
      const {frames, reveals} = await page.evaluate(() => window.__scroll);
      const hidden = await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter(n => +getComputedStyle(n).opacity < 0.99 && n.getBoundingClientRect().height > 0).length);
      samples.push({
        scrollSecs: +secs.toFixed(1), frames: frames.length,
        frameP50: +median(frames).toFixed(1), frameP95: +pct(frames, 0.95).toFixed(1),
        over25: frames.filter(f => f > 25).length, over50: frames.filter(f => f > 50).length,
        pctSmooth: +(100 * frames.filter(f => f <= 25).length / Math.max(1, frames.length)).toFixed(1),
        taskMsPerSec: +((after.TaskDuration - before.TaskDuration) * 1000 / secs).toFixed(1),
        styleMsPerSec: +((after.RecalcStyleDuration - before.RecalcStyleDuration) * 1000 / secs).toFixed(1),
        layoutMsPerSec: +((after.LayoutDuration - before.LayoutDuration) * 1000 / secs).toFixed(1),
        revealCount: reveals.length, revealP50: Math.round(median(reveals)), revealP90: Math.round(pct(reveals, 0.9)),
        revealLate: reveals.filter(x => x > 400).length, stillHiddenAtEnd: hidden,
      });
      await ctx.close();
    }
    const keys = Object.keys(samples[0]);
    const med = Object.fromEntries(keys.map(k => [k, median(samples.map(s => s[k]))]));
    out.results.push({route, median: med, samples});
    console.log(route.padEnd(18), JSON.stringify(med));
  }
} finally {await browser.close();}
await saveJSON(`migration/evidence/scroll-smoothness/${label}.json`, out);
