// Local performance audit: Web Vitals proxies, transfer by type, and idle main-thread cost.
// Usage: PREVIEW_URL=http://localhost:3100 node scripts/perf-audit.mjs <label> [runs]
// Mobile runs use a 390x844 touch viewport with 4x CPU throttling (no network throttling: the
// server is local, so byte counts — not timings — are the network signal).
import {chromium} from 'playwright';
import {saveJSON} from './shared.mjs';

const base = process.env.PREVIEW_URL || 'http://localhost:3100';
if (!['localhost', '127.0.0.1'].includes(new URL(base).hostname)) throw Error('Local preview only');
const label = process.argv[2] || 'baseline';
const runs = Number(process.argv[3] || 3);
const routes = (process.env.ROUTES || '/,/portfolio/,/services/,/about-us/,/contact-us/').split(',');
const profiles = [
  {name: 'mobile', viewport: {width: 390, height: 844}, deviceScaleFactor: 3, isMobile: true, hasTouch: true, cpu: 4},
  {name: 'desktop', viewport: {width: 1440, height: 900}, deviceScaleFactor: 1, isMobile: false, hasTouch: false, cpu: 1},
];
const median = xs => {const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)];};

const observer = () => {
  window.__perf = {lcp: 0, cls: 0, longTasks: [], fcp: 0};
  new PerformanceObserver(l => {for (const e of l.getEntries()) window.__perf.lcp = e.startTime;}).observe({type: 'largest-contentful-paint', buffered: true});
  new PerformanceObserver(l => {for (const e of l.getEntries()) if (!e.hadRecentInput) window.__perf.cls += e.value;}).observe({type: 'layout-shift', buffered: true});
  new PerformanceObserver(l => {for (const e of l.getEntries()) window.__perf.longTasks.push([e.startTime, e.duration]);}).observe({type: 'longtask', buffered: true});
  new PerformanceObserver(l => {for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') window.__perf.fcp = e.startTime;}).observe({type: 'paint', buffered: true});
};

const browser = await chromium.launch();
const out = {label, base, checkedAt: new Date().toISOString(), runs, results: []};
try {
  for (const profile of profiles) for (const route of routes) {
    const samples = [];
    for (let r = 0; r < runs; r++) {
      const ctx = await browser.newContext({viewport: profile.viewport, deviceScaleFactor: profile.deviceScaleFactor, isMobile: profile.isMobile, hasTouch: profile.hasTouch});
      await ctx.route('**/*', rt => new URL(rt.request().url()).origin === new URL(base).origin || /^(data|blob):/.test(rt.request().url()) ? rt.continue() : rt.abort());
      await ctx.addInitScript(observer);
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Performance.enable');
      if (profile.cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', {rate: profile.cpu});
      const types = new Map(), bytes = {};
      cdp.on('Network.responseReceived', e => types.set(e.requestId, e.type));
      cdp.on('Network.loadingFinished', e => {const t = types.get(e.requestId) || 'Other'; bytes[t] = (bytes[t] || 0) + e.encodedDataLength;});
      const t0 = Date.now();
      await page.goto(base + route, {waitUntil: 'load', timeout: 60000});
      const loadMs = Date.now() - t0;
      await page.waitForTimeout(3500);
      // Idle cost at the top of the page: what the hero's animations cost per second.
      const before = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
      const frames = await page.evaluate(() => new Promise(res => {let n = 0; const end = performance.now() + 3000; const f = t => {n++; if (t < end) requestAnimationFrame(f); else res(n);}; requestAnimationFrame(f);}));
      const after = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
      const vitals = await page.evaluate(() => window.__perf);
      const tbt = vitals.longTasks.filter(([s]) => s >= vitals.fcp).reduce((a, [, d]) => a + Math.max(0, d - 50), 0);
      samples.push({
        fcp: Math.round(vitals.fcp), lcp: Math.round(vitals.lcp), cls: +vitals.cls.toFixed(4), tbt: Math.round(tbt), loadMs,
        idleScriptMsPerSec: +(((after.ScriptDuration - before.ScriptDuration) * 1000) / 3).toFixed(1),
        idleTaskMsPerSec: +(((after.TaskDuration - before.TaskDuration) * 1000) / 3).toFixed(1),
        idleFps: +(frames / 3).toFixed(1),
        kb: Object.fromEntries(Object.entries(bytes).map(([k, v]) => [k, Math.round(v / 1024)])),
        totalKb: Math.round(Object.values(bytes).reduce((a, b) => a + b, 0) / 1024),
        jsHeapMb: +(after.JSHeapUsedSize / 1048576).toFixed(1),
      });
      await ctx.close();
    }
    const keys = ['fcp', 'lcp', 'cls', 'tbt', 'loadMs', 'idleScriptMsPerSec', 'idleTaskMsPerSec', 'idleFps', 'totalKb', 'jsHeapMb'];
    const result = {profile: profile.name, route, ...Object.fromEntries(keys.map(k => [k, median(samples.map(s => s[k]))])), kbByType: samples.at(-1).kb};
    console.log(JSON.stringify(result));
    out.results.push(result);
  }
} finally {await browser.close();}
await saveJSON(`migration/evidence/stability-sprint/perf-${label}.json`, out);
