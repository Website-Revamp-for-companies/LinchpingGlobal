import {chromium} from '/home/user/Downloads/linchpin-redesign-v2/linchpin/node_modules/playwright/index.mjs';

const BASE = 'http://127.0.0.1:4313';
const ROUTES = ['/', '/about-us/', '/services/', '/portfolio/', '/contact-us/', '/services/agentic-ai/'];
const WIDTHS = [320, 360, 390, 414, 480, 600, 700, 768, 820, 912, 1024, 1100, 1180, 1280, 1366, 1440, 1512, 1600, 1728, 1920, 2560];
const only = process.argv[2] ? process.argv[2].split(',') : null;

const browser = await chromium.launch();
const results = [];
for (const width of WIDTHS) {
  const height = width < 700 ? 844 : width < 1100 ? 1000 : 900;
  const ctx = await browser.newContext({viewport: {width, height}, deviceScaleFactor: 1});
  const page = await ctx.newPage();
  for (const route of (only || ROUTES)) {
    await page.goto(BASE + route, {waitUntil: 'load'});
    await page.evaluate(async () => {
      // settle entrance animations and scroll-driven layout
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise(r => setTimeout(r, 900));
      window.scrollTo(0, 0);
      await new Promise(r => setTimeout(r, 400));
    });
    const data = await page.evaluate(() => {
      const docW = document.documentElement.clientWidth;
      const scrollW = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      // elements whose content box overflows the viewport horizontally
      const over = [];
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        if (r.right > docW + 1 || r.left < -1) {
          over.push({sel: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0,3).join('.') : ''), left: Math.round(r.left), right: Math.round(r.right)});
        }
      }
      // text clipped by an ancestor with overflow hidden
      const clipped = [];
      const measure = (el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const rects = [...range.getClientRects()];
        if (!rects.length) return null;
        return {l: Math.min(...rects.map(r => r.left)), r: Math.max(...rects.map(r => r.right))};
      };
      for (const el of document.querySelectorAll('h1,h2,h3,h4,p,span,a,li,button,strong,em,div')) {
        if (!el.childNodes.length) continue;
        const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1);
        if (!hasText) continue;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        if (parseFloat(cs.opacity) === 0) continue;
        const t = measure(el);
        if (!t) continue;
        // find nearest clipping ancestor
        let a = el.parentElement, clipBox = null, clipSel = null;
        while (a) {
          const acs = getComputedStyle(a);
          if (acs.overflowX === 'hidden' || acs.overflowX === 'clip' || acs.overflowX === 'auto' || acs.overflowX === 'scroll') {
            const ar = a.getBoundingClientRect();
            clipBox = ar; clipSel = a.tagName.toLowerCase() + (typeof a.className === 'string' && a.className ? '.' + a.className.trim().split(/\s+/)[0] : '');
            break;
          }
          a = a.parentElement;
        }
        const limitL = clipBox ? Math.max(0, clipBox.left) : 0;
        const limitR = clipBox ? Math.min(docW, clipBox.right) : docW;
        const lossL = limitL - t.l, lossR = t.r - limitR;
        if (lossL > 2 || lossR > 2) {
          clipped.push({
            sel: el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0,2).join('.') : ''),
            text: el.textContent.trim().slice(0, 42),
            cutLeft: Math.round(Math.max(0, lossL)), cutRight: Math.round(Math.max(0, lossR)),
            clipper: clipSel, fontSize: cs.fontSize
          });
        }
      }
      return {docW, scrollW, hOverflow: scrollW - docW, over: over.slice(0, 12), clipped: clipped.slice(0, 15)};
    });
    results.push({width, route, ...data});
  }
  await ctx.close();
}
await browser.close();

let bad = 0;
for (const r of results) {
  const issues = [];
  if (r.hOverflow > 1) issues.push(`page scrolls ${r.hOverflow}px horizontally`);
  if (r.over.length) issues.push(`${r.over.length} element(s) past viewport`);
  if (r.clipped.length) issues.push(`${r.clipped.length} clipped text run(s)`);
  if (issues.length) {
    bad++;
    console.log(`\n✗ ${r.width}px  ${r.route}  — ${issues.join('; ')}`);
    for (const o of r.over) console.log(`    over: ${o.sel} [${o.left}..${o.right}] vs ${r.docW}`);
    for (const c of r.clipped) console.log(`    clip: ${c.sel} "${c.text}" cutL=${c.cutLeft} cutR=${c.cutRight} by ${c.clipper} @${c.fontSize}`);
  }
}
console.log(`\n${results.length - bad}/${results.length} route/width combinations clean.`);
