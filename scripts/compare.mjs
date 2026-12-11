import {chromium} from 'playwright';
import {PNG} from 'pngjs';
import pixelmatch from 'pixelmatch';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {origin,viewports,routeKey,chooseRoutes,saveJSON} from './shared.mjs';
const progressFile='migration/progress.json',progress=JSON.parse(await readFile(progressFile,'utf8'));
const local=process.env.PREVIEW_URL||'http://localhost:3000';
if(!['localhost','127.0.0.1','[::1]'].includes(new URL(local).hostname))throw Error('Comparison target must be local.');
const args=process.argv.slice(2);
const labelIndex=args.indexOf('--label');
const label=labelIndex<0?'comparison':args[labelIndex+1];
if(!label||!/^[-a-zA-Z0-9_]+$/.test(label))throw Error('Invalid comparison label');
const routes=chooseRoutes(args,progress.pages).filter(route=>{
  if(progress.pages.find(p=>p.path===route)?.status==='imported')return true;
  console.log('[COMPARE] Not imported:',route);return false;
});
if(!routes.length)throw Error('No imported routes selected.');
for(const route of routes){
  const target=local.replace(/\/$/,'')+route;
  console.log('[COMPARE] Preflight',target);
  try{
    const res=await fetch(target,{signal:AbortSignal.timeout(30000),redirect:'manual'});
    await res.body?.cancel();
    if(!res.ok)throw Error('HTTP '+res.status);
  }catch(e){throw Error(`Local preview unavailable at ${target}. Start Next.js and verify curl before comparing. ${e.message}`,{cause:e});}
}
const browser=await chromium.launch();
async function shot(url,vp,filename){console.log('[COMPARE] Opening', vp.name, url);const ctx=await browser.newContext({viewport:{width:vp.width,height:vp.height},deviceScaleFactor:1,reducedMotion:'no-preference'});try{await ctx.route('**/*',r=>['GET','HEAD','OPTIONS'].includes(r.request().method())?r.continue():r.abort());const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>errors.push(r.url()+' '+r.failure()?.errorText));const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});if(!res?.ok())throw Error('HTTP '+res?.status());await page.waitForTimeout(1200);await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,5000))]));console.log('[COMPARE] Taking initial screenshot');await page.screenshot({path:filename+'-initial.png',timeout:30000});console.log('[COMPARE] Scrolling page');for(let i=0;i<80;i++){const done=await page.evaluate(()=>{scrollBy(0,innerHeight*.85);return scrollY+innerHeight>=document.documentElement.scrollHeight-4;});await page.waitForTimeout(120);if(done)break;}await page.waitForTimeout(2500);await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(600);console.log('[COMPARE] Taking full screenshot');await page.screenshot({path:filename+'-full.png',fullPage:true,timeout:30000});return errors;}finally{await ctx.close();}}
async function diff(a,b,output){const x=PNG.sync.read(await readFile(a)),y=PNG.sync.read(await readFile(b));if(x.width!==y.width||x.height!==y.height)return {dimensionMismatch:true,reference:[x.width,x.height],preview:[y.width,y.height]};const result=new PNG({width:x.width,height:x.height});const pixels=pixelmatch(x.data,y.data,result.data,x.width,x.height,{threshold:.1});await writeFile(output,PNG.sync.write(result));return {differencePercent:100*pixels/(x.width*x.height),pixels};}
try{for(const route of routes){const record=progress.pages.find(p=>p.path===route);if(record?.status!=='imported'){console.log('Not imported:',route);continue;}const dir=`migration/evidence/${routeKey(route)}/${label}`;await mkdir(dir,{recursive:true});const results=[];for(const vp of viewports){const entry={viewport:vp.name};try{entry.referenceErrors=await shot(origin+route,vp,`${dir}/${vp.name}-reference`);entry.previewErrors=await shot(local.replace(/\/$/,'')+route,vp,`${dir}/${vp.name}-preview`);for(const mode of ['initial','full'])entry[mode]=await diff(`${dir}/${vp.name}-reference-${mode}.png`,`${dir}/${vp.name}-preview-${mode}.png`,`${dir}/${vp.name}-${mode}-diff.png`);}catch(e){entry.error=e.message;process.exitCode=1;}results.push(entry);console.log('[COMPARE]',JSON.stringify(entry));await saveJSON(`${dir}/partial-report.json`,{route,results});}await saveJSON(`${dir}/report.json`,{route,results,checkedAt:new Date().toISOString(),note:'Pixel comparison is not acceptance. v0.2 waits 2500ms after scrolling for entrance animations and counters; old baseline used only 600ms after returning to top. Video frames can differ. Compare reference and preview within the same run.'});record.visualStatus=results.some(r=>r.error||r.initial?.dimensionMismatch||r.full?.dimensionMismatch)?'comparison-incomplete':'comparison-recorded-review-required';record.comparison=`${dir}/report.json`;await saveJSON(progressFile,progress);console.log(route,JSON.stringify(results,null,2));}}finally{await browser.close();}
