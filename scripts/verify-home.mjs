import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {viewports,saveJSON} from './shared.mjs';
const url=process.env.PREVIEW_URL||'http://localhost:3000';
if(!['localhost','127.0.0.1','[::1]'].includes(new URL(url).hostname))throw Error('Verification target must be local.');
const browser=await chromium.launch(),results=[];
const dir='migration/evidence/home/verification-v03';await mkdir(dir,{recursive:true});
try{for(const vp of viewports){const context=await browser.newContext({viewport:{width:vp.width,height:vp.height},reducedMotion:'reduce'});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));const result={viewport:vp.name,checks:{},errors};
try{
 await context.route('**/*',r=>['GET','HEAD','OPTIONS'].includes(r.request().method())?r.continue():r.abort());
 const res=await page.goto(url,{waitUntil:'domcontentloaded'});assert.equal(res?.status(),200);await page.waitForSelector('#ht-ctc-chat',{state:'visible'});result.checks.whatsappVisible=true;
 const chat=page.locator('#ht-ctc-chat');assert.equal(await chat.getAttribute('aria-label'),'WhatsApp us');
 const menu=page.locator('.hfe-nav-menu__toggle').first();if(vp.name==='mobile'){await page.waitForSelector('.hfe-nav-menu__toggle[aria-expanded="false"]',{state:'attached'});
 const icon=menu.locator('svg').first();await icon.click();assert.equal(await menu.getAttribute('aria-expanded'),'true');assert(await page.locator('nav.linchpin-menu-open').isVisible());
 await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');
 await menu.locator('svg').first().click();assert.equal(await menu.getAttribute('aria-expanded'),'true');
 await page.locator('body').dispatchEvent('click');assert.equal(await menu.getAttribute('aria-expanded'),'false');
 await menu.focus();await page.keyboard.press('Enter');assert.equal(await menu.getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');result.checks.mobileMenu=true;}
 for(let i=0;i<80;i++){const done=await page.evaluate(()=>{scrollBy(0,innerHeight*.85);return scrollY+innerHeight>=document.documentElement.scrollHeight-4;});await page.waitForTimeout(120);if(done)break;}
 await page.waitForTimeout(2500);
 const counters=await page.locator('.elementor-counter-number').allTextContents();assert.deepEqual(counters,['313','48','1.2','120']);result.checks.counters=counters;
 const titles=page.locator('.elementor-toggle .elementor-tab-title');let count=0;for(const title of await titles.all()){if(!await title.isVisible())continue;await title.scrollIntoViewIfNeeded();const id=await title.getAttribute('aria-controls');const panel=page.locator('#'+id);await title.click();assert.equal(await title.getAttribute('aria-expanded'),'true');assert(await panel.isVisible());await title.click();assert.equal(await title.getAttribute('aria-expanded'),'false');assert(!await panel.isVisible());count++;}assert(count>0);result.checks.accordions=count;
 await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(300);await page.screenshot({path:`${dir}/${vp.name}.png`,fullPage:true});
 assert.deepEqual(errors,[]);result.passed=true;
}catch(e){result.passed=false;result.failure=e.message;process.exitCode=1;}finally{results.push(result);await context.close();}}}finally{await browser.close();await saveJSON(`${dir}/report.json`,{checkedAt:new Date().toISOString(),method:'Next.js local browser smoke test; reduced motion enabled for deterministic counters. No actual WhatsApp message or form submitted.',results});console.log(JSON.stringify(results,null,2));}
