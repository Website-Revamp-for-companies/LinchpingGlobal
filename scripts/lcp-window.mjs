// LCP with a long observation window (10s), mobile 4x CPU: the hero's revealed text can be the
// LCP element and paints only after its entrance, so short windows under-report it.
// Usage: node scripts/lcp-window.mjs <baseUrl> [label]
import {chromium} from 'playwright';
const base = process.argv[2], label = process.argv[3] || base;
const routes = ['/', '/services/', '/portfolio/', '/about-us/', '/contact-us/'];
const b = await chromium.launch(); const out = {};
for (const route of routes) {
  const xs = [];
  for (let r = 0; r < 3; r++) {
    const ctx = await b.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 3, isMobile: true, hasTouch: true});
    await ctx.addInitScript(() => {window.__lcp = 0; new PerformanceObserver(l => {for (const e of l.getEntries()) window.__lcp = e.startTime;}).observe({type: 'largest-contentful-paint', buffered: true});});
    await ctx.route('**/*', rt => new URL(rt.request().url()).hostname === 'localhost' ? rt.continue() : rt.abort());
    const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', {rate: 4});
    await p.goto(base + route, {waitUntil: 'load'}); await p.waitForTimeout(10000);
    xs.push(Math.round(await p.evaluate(() => window.__lcp))); await ctx.close();
  }
  xs.sort((a, c) => a - c); out[route] = xs[1];
  console.log(label, route, 'LCP median', xs[1], xs.join(','));
}
await b.close();
