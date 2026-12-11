import {chromium} from '/home/user/Downloads/linchpin-redesign-v2/linchpin/node_modules/playwright/index.mjs';
const WIDTHS = [320,360,390,414,480,600,768,820,1024,1100,1180,1280,1366,1440,1512,1600,1728,1920,2560];
const b = await chromium.launch();
console.log('viewport  container  textWidth  fontSize   overflow');
for (const w of WIDTHS) {
  const ctx = await b.newContext({viewport:{width:w,height:900}});
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:4311/', {waitUntil:'load'});
  const d = await p.evaluate(() => {
    const box = document.querySelector('.lp-footer__word');
    const span = box.querySelector('span');
    const r = document.createRange(); r.selectNodeContents(span);
    const rects = [...r.getClientRects()];
    const tw = Math.max(...rects.map(x=>x.right)) - Math.min(...rects.map(x=>x.left));
    const cw = box.getBoundingClientRect().width;
    return {cw, tw, fs: getComputedStyle(span).fontSize};
  });
  console.log(String(w).padEnd(9), Math.round(d.cw).toString().padEnd(10), Math.round(d.tw).toString().padEnd(10), d.fs.padEnd(10), (d.tw>d.cw+1?'CLIPPED '+Math.round(d.tw-d.cw)+'px':'ok'));
  await ctx.close();
}
await b.close();
