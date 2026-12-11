import {lstat,readdir,mkdir,copyFile,readFile,rename,rm,realpath} from 'node:fs/promises';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {saveJSON} from './shared.mjs';
export const tourPath='/35th_national_games_tour';
export async function scanTour(dir){
 const root=await realpath(dir); const files=[];
 async function walk(current){for(const entry of await readdir(current,{withFileTypes:true})){const full=path.join(current,entry.name),relative=path.relative(root,full);if(entry.isSymbolicLink())throw Error('Symlink rejected: '+relative);if(entry.isDirectory())await walk(full);else if(entry.isFile()){const s=await lstat(full);if(/\.(php\d*|phtml|cgi|asp[x]?|exe|dll|sh|bat|ps1)$/i.test(relative)||relative.split(path.sep).some(p=>p.startsWith('.')))throw Error('Unexpected executable or hidden file: '+relative);files.push({relative,bytes:s.size});}else throw Error('Unsupported entry: '+relative);}}
 await walk(root);const index=files.find(f=>f.relative==='index.html');if(!index||!index.bytes)throw Error('Expected a nonempty index.html at the root of the original tour export.');return {root,files};
}
export async function importTour(dir,project=process.cwd()){
 const {root,files}=await scanTour(dir);const target=path.join(project,'public',tourPath.slice(1));const staging=target+'.staging-'+randomUUID();
 try{await lstat(target);throw Error('Tour already imported; existing files preserved. Move the existing directory to a backup before replacing.');}catch(e){if(e.code!=='ENOENT')throw e;}
 try{await mkdir(staging,{recursive:true});for(const f of files){const dest=path.join(staging,f.relative);await mkdir(path.dirname(dest),{recursive:true});await copyFile(path.join(root,f.relative),dest);}
 await rename(staging,target);
 }catch(e){await rm(staging,{recursive:true,force:true});throw e;}
 const report={source:'Owner-supplied original static tour export',entry:tourPath+'/index.html',files:files.length,bytes:files.reduce((a,f)=>a+f.bytes,0),status:'imported-unverified',note:'No completeness claim. Test panorama navigation, audio, video, hotspots and network independence locally.',importedAt:new Date().toISOString()};
 await saveJSON(path.join(project,'migration','tour-import.json'),report);return report;
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve(fileURLToPath(import.meta.url))){const input=process.argv[2];if(!input)throw Error('Usage: npm run import:tour -- /path/to/original/export-directory');console.log(await importTour(input));}
