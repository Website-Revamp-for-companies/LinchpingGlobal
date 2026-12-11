import {request} from 'playwright';
import {readFile,writeFile,mkdir,stat} from 'node:fs/promises';
import {hash,saveJSON,chooseRoutes} from './shared.mjs';
const progress=JSON.parse(await readFile('migration/progress.json','utf8'));
const manifest=JSON.parse(await readFile('migration/assets.json','utf8'));
const ctx=await request.newContext({userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
const hostAllowed=url=>url.protocol==='https:'&&['fonts.googleapis.com','fonts.gstatic.com'].includes(url.hostname);
async function fetchAsset(raw,kind){const u=new URL(raw);if(!hostAllowed(u))throw Error('Unexpected font host: '+u.hostname);const cached=manifest[u.href];if(cached?.status==='saved'){try{await stat('public'+cached.local);return cached.local;}catch{}}
 const response=await ctx.get(u.href,{maxRedirects:0,timeout:30000});if(!response.ok())throw Error('Font HTTP '+response.status());const mime=response.headers()['content-type']||'';let data=await response.body();if(data.length>10*1024*1024)throw Error('Font asset too large');
 let ext=kind==='css'?'.css':(/\.(woff2?|ttf|otf)$/i.exec(u.pathname)?.[0]||'');if(kind==='css'&&!mime.includes('text/css'))throw Error('Unexpected stylesheet MIME');if(kind==='font'&&!ext)throw Error('Unexpected font extension');
 if(kind==='css'){let css=data.toString('utf8'),out='',end=0;for(const m of css.matchAll(/url\(\s*['"]?([^)'"\s]+)['"]?\s*\)/g)){out+=css.slice(end,m.index)+'url("'+await fetchAsset(new URL(m[1],u).href,'font')+'")';end=m.index+m[0].length;}data=Buffer.from(out+css.slice(end));}
 const local='/legacy-assets/'+hash(u.href).slice(0,32)+ext;await writeFile('public'+local,data);manifest[u.href]={status:'saved',local,bytes:data.length,contentType:mime};await saveJSON('migration/assets.json',manifest);return local;
}
try{for(const route of chooseRoutes(process.argv.slice(2),progress.pages)){const record=progress.pages.find(p=>p.path===route);if(!record?.snapshot)continue;const snapshot=JSON.parse(await readFile(record.snapshot,'utf8'));const resolved=[];const failures=[];for(let i=0;i<snapshot.styles.length;i++){const m=snapshot.styles[i].match(/href="(https:\/\/fonts\.googleapis\.com\/[^\"]+)"/);if(!m)continue;const raw=m[1].replaceAll('&amp;','&');try{const local=await fetchAsset(raw,'css');snapshot.styles[i]=snapshot.styles[i].replace(m[1],local);resolved.push(raw);}catch(e){failures.push({url:raw,error:e.message});process.exitCode=1;}}
 snapshot.issues=snapshot.issues.filter(x=>!resolved.some(u=>x==='External asset: '+u));record.issues=snapshot.issues;record.fontLocalization={resolved,failures,checkedAt:new Date().toISOString()};await saveJSON(record.snapshot,snapshot);await saveJSON('migration/progress.json',progress);console.log(route,JSON.stringify(record.fontLocalization,null,2));}}finally{await ctx.dispose();}
