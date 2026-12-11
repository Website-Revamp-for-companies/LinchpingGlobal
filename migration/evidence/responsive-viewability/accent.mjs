import {chromium} from '/home/user/Downloads/linchpin-redesign-v2/linchpin/node_modules/playwright/index.mjs';
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:900},colorScheme:'dark'});
const p=await ctx.newPage();
await p.goto('http://127.0.0.1:4313/services/',{waitUntil:'load'});
await p.locator('.lp-cta').last().scrollIntoViewIfNeeded(); await p.waitForTimeout(2200);
const d=await p.evaluate(()=>{
  const out=[];
  for(const el of document.querySelectorAll('.lp-cta__title .lp-split__i, .lp-cta__title .lp-accent')){
    const mask=el.closest('.lp-split__w'); if(!mask) continue;
    const mr=mask.getBoundingClientRect();
    // paint-accurate ink extent: render just this element's glyphs
    const r=document.createRange(); r.selectNodeContents(el);
    const rects=[...r.getClientRects()];
    const inkRight=Math.max(...rects.map(x=>x.right));
    const txt=el.textContent;
    out.push({word:txt, maskRight:+mr.right.toFixed(1), inkRight:+inkRight.toFixed(1),
      pastMask:+(inkRight-mr.right).toFixed(1), trailingSpace:/\s$/.test(txt),
      maskOverflowX:getComputedStyle(mask).overflowX});
  }
  return out;
});
console.table(d);
await b.close();
