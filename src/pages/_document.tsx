import Document,{Html,Head,Main,NextScript} from 'next/document';
import parse from 'html-react-parser';
import {Fragment,type CSSProperties} from 'react';
import type {Snapshot} from '../lib/snapshot';
function parseStyle(raw:string):CSSProperties|undefined{if(!raw)return undefined;const el=parse(`<div style="${raw.replaceAll('&','&amp;').replaceAll('"','&quot;')}"></div>`);if(Array.isArray(el)||typeof el==='string')return undefined;return (el.props as {style?:CSSProperties}).style;}
export default class SiteDocument extends Document {
  render(){const s=this.props.__NEXT_DATA__.props?.pageProps?.snapshot as Omit<Snapshot,'body'>|undefined;return <Html lang={s?.lang||'en'} className={s?.htmlClass}><Head>{s?.head.filter(x=>!/^<meta\s+charset=/i.test(x)&&!/^<meta\s+name=["']viewport/i.test(x)).map((x,i)=><Fragment key={`meta-${i}`}>{parse(x)}</Fragment>)}{s?.styles.map((x,i)=><Fragment key={`style-${i}`}>{parse(x)}</Fragment>)}<style>{'#__next { display: contents; }'}</style><link rel="stylesheet" href="/linchpin-native.css" /><script dangerouslySetInnerHTML={{__html:"(function(d){d.classList.add('js');var t;try{t=localStorage.getItem('lp-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';d.dataset.theme=t})(document.documentElement)"}}/></Head><body className={s?.bodyClass} style={parseStyle(s?.bodyStyle||'')}><Main/><NextScript/></body></Html>;}
}
