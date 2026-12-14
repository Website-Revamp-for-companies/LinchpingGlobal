// A/B: main-thread cost of the running 3D tour with the original vs the debounced embed bridge.
// Usage: PREVIEW_URL=http://localhost:3101 node scripts/tour-cost.mjs <original-embed.js>
import {chromium} from 'playwright';
import {readFile} from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:3101';
const orig = await readFile(process.argv[2], 'utf8');
const b = await chromium.launch();
for (const variant of ['original-embed', 'debounced-embed', 'original-embed', 'debounced-embed']) {
  const ctx = await b.newContext({viewport: {width: 1440, height: 900}});
  if (variant === 'original-embed') await ctx.route('**/linchpin-embed.js', r => r.fulfill({body: orig, contentType: 'application/javascript'}));
  const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p); await cdp.send('Performance.enable');
  await p.goto(base + '/portfolio/', {waitUntil: 'load'});
  await p.evaluate(() => document.querySelector('[data-tour-iframe]').scrollIntoView({block: 'center'}));
  await p.waitForTimeout(9000);
  const m = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
  const a = await m(); await p.waitForTimeout(4000); const z = await m();
  console.log(variant, 'scriptMs/s', Math.round((z.ScriptDuration - a.ScriptDuration) * 250), 'taskMs/s', Math.round((z.TaskDuration - a.TaskDuration) * 250));
  await ctx.close();
}
await b.close();
