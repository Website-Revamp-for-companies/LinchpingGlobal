import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import {readFile,readdir,access} from 'node:fs/promises';
import path from 'node:path';
import type {Snapshot} from '../lib/snapshot';
import dynamic from 'next/dynamic';
// The legacy snapshot renderer (and its HTML parser) is only a rollback path: keep it out of the
// bundle every native page downloads.
const SnapshotPage = dynamic(() => import('../components/SnapshotPage').then(m => m.SnapshotPage));
import {SiteBody,isNativeRoute,isServiceRoute,isProductRoute,LOCAL_TOUR,serviceRoutes,productRoutes} from '../components/site/SiteBody';
import {metadataFor} from '../content/site';

type Metadata = Omit<Snapshot,'body'>;
type Props = {snapshot:Metadata; renderer:'native'; tourLocal:boolean} | {snapshot:Snapshot; renderer:'snapshot'; tourLocal:boolean};
const dir=()=>path.join(process.cwd(),'migration','snapshots');
async function snapshots():Promise<Snapshot[]>{return Promise.all((await readdir(dir())).filter(x=>x.endsWith('.json')).map(async x=>JSON.parse(await readFile(path.join(dir(),x),'utf8')) as Snapshot));}
const toParams=(route:string)=>({params:{slug:route.split('/').filter(Boolean)}});
export const getStaticPaths:GetStaticPaths=async()=>({paths:[...(await snapshots()).map(s=>toParams(s.route)),...serviceRoutes.map(toParams),...productRoutes.map(toParams)],fallback:false});
export const getStaticProps:GetStaticProps<Props>=async({params})=>{
  const slug=Array.isArray(params?.slug)?params.slug:[];
  const route=slug.length?'/'+slug.join('/')+'/':'/';
  const all=await snapshots();
  // Service and product pages are native-only (no WordPress capture exists for them): they reuse
  // the /services/ capture for document-level metadata.
  const nativeOnly=isServiceRoute(route)||isProductRoute(route);
  const base=nativeOnly?all.find(s=>s.route==='/services/'):all.find(s=>s.route===route);
  if(!base)return {notFound:true};
  const snapshot={...base,route};
  let tourLocal=false;
  if(route==='/portfolio/'){
    try{await access(path.join(process.cwd(),'public','35th_national_games_tour','index.html'));tourLocal=true;}catch{/* Unimported tour uses reference URL. */}
  }
  // Keep a deliberate rollback switch for regression comparisons and newly captured routes.
  if(!nativeOnly&&(process.env.LINCHPIN_RENDERER==='snapshot'||!isNativeRoute(route))){
    if(tourLocal)snapshot.body=snapshot.body.replace(/(<iframe\b[^>]*\bsrc=["'])https:\/\/linchpinglobal\.net\/35th_national_games_tour\/?(["'])/gi,`$1${LOCAL_TOUR}$2`);
    return {props:{snapshot,renderer:'snapshot',tourLocal}};
  }
  // Do not serialize the captured HTML body into the native page's __NEXT_DATA__.
  const {body: _body,...metadata}=snapshot;
  // The redesigned native routes use only the new design system: drop the captured WordPress
  // stylesheets, legacy body classes and duplicate generator/canonical tags.
  metadata.styles=[];
  metadata.bodyClass='lp-body';
  metadata.bodyStyle='';
  metadata.head=metadata.head.filter(x=>!/name=["']generator|rel=["']canonical|msapplication/i.test(x));
  return {props:{snapshot:metadata,renderer:'native',tourLocal}};
};
export default function Page(props:Props){
  const {snapshot}=props;
  const native=isNativeRoute(snapshot.route)||isServiceRoute(snapshot.route)||isProductRoute(snapshot.route);
  const metadata=native?metadataFor(snapshot.route):null;
  return <><Head><title>{metadata?.title||snapshot.title}</title>{metadata&&<meta name="description" content={metadata.description}/>}<link rel="canonical" href={`https://linchpinglobal.net${snapshot.route}`}/>{metadata&&<meta property="og:title" content={metadata.title}/>}{metadata&&<meta property="og:description" content={metadata.description}/>}{metadata&&<meta name="theme-color" content="#05070c" media="(prefers-color-scheme: dark)"/>}{metadata&&<meta name="theme-color" content="#f3f4f7" media="(prefers-color-scheme: light)"/>}</Head>{props.renderer==='snapshot'?<SnapshotPage snapshot={props.snapshot}/>:native?<SiteBody route={snapshot.route} tourLocal={props.tourLocal}/>:null}</>;
}
