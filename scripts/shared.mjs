import { createHash } from 'node:crypto';
import { mkdir, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
export const origin='https://linchpinglobal.net';
export const viewports=[{name:'desktop',width:1440,height:900},{name:'tablet',width:768,height:1024},{name:'mobile',width:390,height:844}];
export const hash=s=>createHash('sha256').update(s).digest('hex');
export const routeKey=route=>route==='/'?'home':hash(route).slice(0,20);
export function normalizeRoute(input,base=origin){try{const u=new URL(input,base);if(u.origin!==origin||u.search||/^\/(wp-admin|wp-json|wp-content|wp-includes|wp-login\.php)(\/|$)/i.test(u.pathname)||/\.[a-z0-9]{1,8}$/i.test(u.pathname))return null;return u.pathname==='/'?'/':u.pathname.replace(/\/+$/,'')+'/';}catch{return null;}}
export async function saveJSON(file,data){await mkdir(path.dirname(file),{recursive:true});await writeFile(file+'.tmp',JSON.stringify(data,null,2)+'\n');await rename(file+'.tmp',file);}
export function assetName(url){const u=new URL(url);const ext=path.extname(u.pathname).toLowerCase();return hash(u.href).slice(0,32)+(/^[.][a-z0-9]{1,8}$/.test(ext)?ext:'.bin');}
export function chooseRoutes(args,records){const idx=args.indexOf('--page');if(idx!==-1){const v=normalizeRoute(args[idx+1]??'');if(!v||!args[idx+1])throw Error('Invalid --page');return [v];}return records.map(r=>r.path);}
