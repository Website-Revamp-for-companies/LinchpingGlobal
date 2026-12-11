import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir,readFile} from 'node:fs/promises';
import {viewports,saveJSON} from './shared.mjs';

const base=process.env.PREVIEW_URL||'http://localhost:3000';
if(!['localhost','127.0.0.1','[::1]'].includes(new URL(base).hostname))throw Error('Local preview only');
const expected={
  '/':{h1:'Creating & Enabling Technology to Achieve the Big Picture.',metrics:4,faqs:8,services:0},
  '/about-us/':{h1:'The Link Between Your Vision and Global Impact.',metrics:0,faqs:0,services:0},
  '/services/':{h1:'Technology Enabled for the Big Picture.',metrics:0,faqs:0,services:6},
  '/portfolio/':{h1:'Work That Turns Vision Into Measurable Impact.',metrics:3,faqs:0,services:0},
  '/contact-us/':{h1:'Let’s Envision Your Big Picture Together.',metrics:0,faqs:0,services:0},
};
const label=process.argv[2]||'content-v1';
if(!/^[-a-zA-Z0-9_]+$/.test(label))throw Error('Invalid verification label');
const routes=Object.keys(expected),results=[],dir=`migration/evidence/site-verification-${label}`,file=`${dir}/report.json`;
await mkdir(dir,{recursive:true});
for(const route of routes){const response=await fetch(new URL(route,base),{signal:AbortSignal.timeout(30000)});await response.body?.cancel();assert(response.ok,`${route} HTTP ${response.status}`);}
const browser=await chromium.launch();
try{
  for(const route of routes)for(const vp of viewports){
    const result={route,viewport:vp.name,checks:{},errors:[]};
    console.log('[VERIFY]',route,vp.name);
    const ctx=await browser.newContext({viewport:{width:vp.width,height:vp.height},reducedMotion:'reduce'});
    try{
      await ctx.route('**/*',requestRoute=>{const request=requestRoute.request(),url=new URL(request.url());return ['GET','HEAD','OPTIONS'].includes(request.method())&&(url.origin===new URL(base).origin||['data:','blob:'].includes(url.protocol))?requestRoute.continue():requestRoute.abort();});
      const page=await ctx.newPage();
      page.on('pageerror',error=>result.errors.push(error.message));
      const response=await page.goto(new URL(route,base).href,{waitUntil:'domcontentloaded',timeout:30000});
      assert.equal(response?.status(),200);
      const props=await page.evaluate(()=>JSON.parse(document.getElementById('__NEXT_DATA__').textContent).props.pageProps);
      assert.equal(props.renderer,'native');assert.equal(Object.hasOwn(props.snapshot,'body'),false);result.checks.nativeRenderer=true;
      await page.waitForSelector('#ht-ctc-chat[aria-label="WhatsApp Us"]',{state:'visible'});result.checks.whatsapp=true;
      const nav=page.locator('.modern-nav a'),hrefs=await nav.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')));
      for(const target of routes)assert(hrefs.includes(target),`Missing nav ${target}`);result.checks.navigation=true;
      if(vp.name!=='desktop'){
        const toggle=page.locator('.modern-nav-toggle');await toggle.click();assert.equal(await toggle.getAttribute('aria-expanded'),'true');assert(await page.locator('nav.linchpin-menu-open').isVisible());await page.keyboard.press('Escape');assert.equal(await toggle.getAttribute('aria-expanded'),'false');result.checks.mobileMenu=true;
      }
      assert.equal(await page.locator('h1').textContent(),expected[route].h1);result.checks.h1=true;
      assert.equal(await page.locator('.modern-metric').count(),expected[route].metrics);result.checks.metrics=expected[route].metrics;
      assert.equal(await page.locator('.modern-faq-list details').count(),expected[route].faqs);result.checks.faqs=expected[route].faqs;
      assert.equal(await page.locator('.modern-service').count(),expected[route].services);result.checks.services=expected[route].services;
      const slug=route==='/'?'home':route.split('/').filter(Boolean).join('-');
      const initialScreenshot=`${dir}/${slug}-${vp.name}-initial.png`;await page.screenshot({path:initialScreenshot});result.initialScreenshot=initialScreenshot;
      if(route==='/')assert.deepEqual(await page.locator('.modern-metric strong').allTextContents(),['313+','1.2M+','End-to-End','Global']);
      if(route==='/contact-us/'){assert.equal(await page.locator('#contact').count(),1);assert.equal(await page.locator('form').count(),0);result.checks.noUnconfiguredForm=true;}
      if(route==='/portfolio/'){const frame=page.locator('iframe').first();assert.equal(await frame.count(),1);const src=await frame.getAttribute('src');result.checks.tour={src,independent:src?.startsWith('/35th_national_games_tour/')===true,status:'interactive verification pending'};}
      for(let i=0;i<80;i++){const end=await page.evaluate(()=>{scrollBy(0,innerHeight*.85);return scrollY+innerHeight>=document.documentElement.scrollHeight-4;});await page.waitForTimeout(40);if(end)break;}
      const overflow=await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth}));assert(overflow.scrollWidth<=overflow.clientWidth+1,`Horizontal overflow: ${JSON.stringify(overflow)}`);result.checks.noHorizontalOverflow=true;
      assert.deepEqual(result.errors,[]);result.checks.consoleErrors=0;
      await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(100);
      const screenshot=`${dir}/${slug}-${vp.name}.png`;await page.screenshot({path:screenshot,fullPage:true});result.screenshot=screenshot;
      result.passed=true;
    }catch(error){result.passed=false;result.failure=error.message;process.exitCode=1;}
    finally{await ctx.close();results.push(result);await saveJSON(file,{results,checkedAt:new Date().toISOString(),note:'Local native content verification. External origins and write methods were blocked; form submission and full 3DVista interaction are outside this automated suite.'});}
    console.log(JSON.stringify(result));
  }
}finally{await browser.close();}
const progress=JSON.parse(await readFile('migration/progress.json','utf8'));
for(const page of progress.pages){const checks=results.filter(result=>result.route===page.path);if(checks.length)page.contentVerification={report:file,status:checks.length===3&&checks.every(result=>result.passed)?'passed':'failed',checkedAt:new Date().toISOString()};}
await saveJSON('migration/progress.json',progress);
