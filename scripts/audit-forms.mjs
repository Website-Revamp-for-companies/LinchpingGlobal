import {chromium} from 'playwright';
import {saveJSON,origin} from './shared.mjs';
const browser=await chromium.launch();const results=[];
try{for(const route of ['/','/contact-us/']){
 const ctx=await browser.newContext({viewport:{width:1440,height:900}});try{
 await ctx.route('**/*',r=>['GET','HEAD','OPTIONS'].includes(r.request().method())?r.continue():r.abort());
 const page=await ctx.newPage();const response=await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:60000});if(!response?.ok())throw Error('HTTP '+response?.status());
 for(let i=0;i<40;i++){const end=await page.evaluate(()=>{scrollBy(0,innerHeight*.8);return scrollY+innerHeight>=document.documentElement.scrollHeight-4;});await page.waitForTimeout(120);if(end)break;}
 await page.waitForTimeout(2500);
 const widgets=await page.locator('.elementor-widget-form, form').evaluateAll(nodes=>nodes.map(n=>({id:n.getAttribute('data-id'),tag:n.tagName,visible:!!n.getClientRects().length,text:(n.innerText||'').trim(),fields:[...n.querySelectorAll('input:not([type=hidden]),select,textarea,button')].map(f=>({tag:f.tagName,type:f.getAttribute('type'),name:f.getAttribute('name'),placeholder:f.getAttribute('placeholder'),required:f.required===true,labels:[...(f.labels||[])].map(l=>l.innerText)}))})));
 results.push({route,widgets});
 }catch(e){results.push({route,error:e.message});process.exitCode=1;}finally{await ctx.close();}
 await saveJSON('migration/evidence/form-audit/report.json',{results,checkedAt:new Date().toISOString(),note:'Read-only rendered form inventory; no values, hidden fields, credentials or submissions collected.'});
}}finally{await browser.close();console.log(JSON.stringify(results,null,2));}
