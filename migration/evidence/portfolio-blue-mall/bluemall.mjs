import {chromium} from '/home/user/Downloads/linchpin-redesign-v2/linchpin/node_modules/playwright/index.mjs';
const OUT='/home/user/Downloads/linchpin-redesign-v2/linchpin/migration/evidence/portfolio-blue-mall';
import {mkdirSync} from 'node:fs'; mkdirSync(OUT,{recursive:true});
const sizes=[[390,844,'mobile-390'],[768,1024,'tablet-768'],[1440,900,'laptop-1440'],[1728,1117,'laptop-1728'],[1920,1080,'desktop-1920']];
const b=await chromium.launch();
for(const [w,h,name] of sizes){
  const ctx=await b.newContext({viewport:{width:w,height:h},colorScheme:'dark'});
  const p=await ctx.newPage();
  const errs=[]; p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await p.goto('http://127.0.0.1:4312/portfolio/',{waitUntil:'load'});
  await p.locator('#blue-mall').scrollIntoViewIfNeeded();
  await p.waitForTimeout(3000);
  const d=await p.evaluate(()=>{
    const v=document.querySelector('.lp-case__video');
    const st=document.querySelector('.lp-case__stage').getBoundingClientRect();
    return {playing:!v.paused, t:+v.currentTime.toFixed(2), readyState:v.readyState,
      vw:v.videoWidth, vh:v.videoHeight, stageW:Math.round(st.width), stageH:Math.round(st.height),
      docOverflow: Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-document.documentElement.clientWidth};
  });
  await p.locator('#blue-mall').screenshot({path:`${OUT}/blue-mall-${name}.png`});
  console.log(name, JSON.stringify(d), errs.length?('ERRORS:'+errs.join('|')):'');
  await ctx.close();
}
await b.close();
