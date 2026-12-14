import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import path from 'node:path';
const require=createRequire(import.meta.url);
const ts=require(process.env.LINCHPIN_TEST_TYPESCRIPT||'typescript');
const root=path.resolve('src/components/site');
const manifest=JSON.parse(readFileSync('migration/NATIVE-V05.json','utf8'));
const Fragment=Symbol('fragment');
const jsx=(type,props)=>({type,props});
const modules=new Map();
// A structural test, not a browser or real React renderer.
function load(file){
  if(modules.has(file))return modules.get(file).exports;
  const m={exports:{}};modules.set(file,m);
  const result=ts.transpileModule(readFileSync(file,'utf8'),{fileName:file,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
  assert.deepEqual(result.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error),[],file);
  new Function('require','module','exports',result.outputText)(id=>{
    if(id==='react/jsx-runtime')return {jsx,jsxs:jsx,Fragment};
    if(id==='react')return {useEffect:()=>{},useState:value=>[typeof value==='function'?value():value,()=>{}],useRef:value=>({current:value===undefined?null:value})};
    if(id==='react-dom')return {preconnect:()=>{}};
    if(id.includes('native-interactions'))return {mountNativeInteractions:()=>{}};
    assert(id.startsWith('.'),'Unexpected component dependency: '+id);
    const base=path.resolve(path.dirname(file),id);
    const resolved=['.tsx','.ts'].map(extension=>base+extension).find(candidate=>{try{readFileSync(candidate);return true;}catch{return false;}});
    assert(resolved,'Unresolved component dependency: '+id);
    return load(resolved);
  },m,m.exports);
  return m.exports;
}
function flatten(n){
  if(n==null||typeof n==='boolean')return [];
  if(Array.isArray(n))return n.flatMap(flatten);
  if(typeof n==='string'||typeof n==='number')return String(n).trim()?[String(n)]:[];
  if(typeof n.type==='function')return flatten(n.type(n.props));
  if(n.type===Fragment)return flatten(n.props.children);
  const {children,...props}=n.props;
  if('data-settings' in props)props['data-settings']=JSON.parse(props['data-settings']);
  return [{tag:n.type,props,children:flatten(children)}];
}
const digest=x=>createHash('sha256').update(x).digest('hex');
function all(nodes){return nodes.flatMap(n=>typeof n==='string'?[]:[n,...all(n.children)]);}
const {SiteBody,nativeRoutes,LOCAL_TOUR,serviceRoutes}=load(path.join(root,'SiteBody.tsx'));
const expectedText={
  '/':['Creating & Enabling Technology to Achieve the Big Picture.','End-to-End','Frequently Asked Questions'],
  '/about-us/':['The Link Between Your Vision and Global Impact.','USA-based technology company','Our Culture & Approach'],
  '/services/':['Technology Enabled for the Big Picture.','Agentic AI & Multi-Agent Systems for Businesses','Computer Vision, Image Processing & Remote Sensing','Public Sector Digital Solutions'],
  '/portfolio/':['Work That Turns Vision Into Measurable Impact.','35th National Games','Large-Scale Public Sector Virtual Tour'],
  '/contact-us/':['Let’s Envision Your Big Picture Together.','hello@linchpinglobal.net','Request Free Consultation'],
};
for(const [route,info] of Object.entries(manifest.routes))test(`native component structure matches audited capture: ${route}`,()=>{
  const snapshot=JSON.parse(readFileSync(info.snapshot,'utf8'));
  assert.equal(digest(snapshot.body),info.sourceBodySha256,'Captured body has changed; review conversion instead of silently regenerating');
  const tree=flatten(SiteBody({route,tourLocal:false}));
  const nodes=all(tree), text=nodes.flatMap(node=>node.children.filter(value=>typeof value==='string')).join(' ');
  assert.equal(nodes.filter(n=>n.props.id==='masthead').length,1);assert.equal(nodes.filter(n=>n.props.id==='colophon').length,1);
  assert.equal(nodes.filter(n=>n.tag==='li'&&n.props.className?.includes('current-menu-item')).length,1);
  assert.equal(nodes.filter(n=>n.tag==='h1').length,1);
  assert(!nodes.some(n=>n.props.className==='lp-cursor'),'Mouse tracker must not render');
  const logos=nodes.filter(n=>n.tag==='img'&&n.props.className==='lp-logo__image');
  assert.equal(logos.length,2,'Header and footer must use the approved Linchpin logo');
  assert(logos.every(n=>n.props.src==='/media/logo.webp'&&n.props.width==='440'&&n.props.height==='135'&&n.props.alt==='Linchpin Global — Envision | Empower | Evaluate'));
  for(const phrase of expectedText[route])assert(text.includes(phrase),`${route} is missing approved content: ${phrase}`);
  assert(!nodes.some(n=>n.tag==='script'||'dangerouslySetInnerHTML' in n.props));
});
test('redesign renders complete home and services datasets',()=>{
  const home=all(flatten(SiteBody({route:'/',tourLocal:false})));
  assert.equal(home.filter(n=>n.tag==='details').length,9);
  assert.equal(home.filter(n=>n.props.className==='lp-metric').length,4);
  assert.equal(home.filter(n=>n.props.className==='lp-solutions').length,0);
  assert.equal(home.filter(n=>n.props.className==='lp-mindset').length,0);
  assert.equal(home.filter(n=>n.props.className==='lp-values').length,0);
  assert(home.some(n=>n.tag==='canvas'&&n.props['data-ecosystem']==='sphere'));
  const services=all(flatten(SiteBody({route:'/services/',tourLocal:false})));
  const sections=services.filter(n=>n.tag==='section'&&String(n.props.className).split(' ').includes('lp-svc'));
  assert.equal(sections.length,7);
  assert.deepEqual(sections.map(n=>n.props.id),['e-learning-simulators','ai-automation','agentic-ai','computer-vision-remote-sensing','visualization','real-estate-solutions','public-sector-healthcare']);
  const serviceVideos=services.filter(n=>n.tag==='video'&&'data-service-video' in n.props);
  assert.equal(serviceVideos.length,7,'Each full service section must use relevant footage');
  assert.equal(services.filter(n=>String(n.props.className||'').includes('lp-ov')).length,0,'Redundant overview cards must stay removed');
  assert.equal(services.filter(n=>String(n.props.className||'').includes('lp-svcnav')).length,0,'Services sticky navigation must stay removed');
  assert.equal(services.filter(n=>n.props.id==='content').length,1,'Hero scroll target must remain after navigation removal');
  assert(serviceVideos.every(v=>v.props['data-src']&&v.props.poster&&v.props['aria-label']&&v.props.muted&&v.props.loop));
});
test('portfolio loads the local full-screen tour on approach, with sound enabled',()=>{
  const nodes=all(flatten(SiteBody({route:'/portfolio/',tourLocal:true})));
  const frames=nodes.filter(n=>n.tag==='iframe'&&'data-tour-iframe' in n.props);
  assert.equal(frames.length,1);
  // Deferred: the runtime copies data-tour-src into src once the visitor dwells on the stage.
  assert.equal(frames[0].props.src,undefined);
  assert.equal(frames[0].props['data-tour-src'],LOCAL_TOUR);
  assert(String(frames[0].props.allow).includes('autoplay'));
  assert.equal(nodes.filter(n=>'data-tour-launch' in n.props).length,0);
  const audio=nodes.find(n=>'data-tour-audio' in n.props);
  assert(audio&&audio.props['aria-pressed']==='false'&&audio.props['aria-label']==='Turn tour sound off');
  const title=nodes.find(n=>n.tag==='h2'&&n.props.className==='lp-tour__title');
  assert(title&&title.children.includes('Large-Scale Public Sector Virtual Tour'));
  assert.equal(nodes.filter(n=>'data-filter' in n.props).length,0,'Portfolio must not render redundant filters');
  const blueMall = nodes.find(
  n => n.tag === 'section' && n.props.id === 'blue-mall'
);

assert(blueMall, 'Blue Mall case study must be present');

const caseVideos = nodes.filter(
  n =>
    n.tag === 'video' &&
    n.props.className === 'lp-case__video'
);

assert.equal(
  caseVideos.length,
  1,
  'Blue Mall must have one showcase video'
);

assert(
  caseVideos[0].props['data-src'] &&
  caseVideos[0].props.poster &&
  caseVideos[0].props['aria-label'],
  'Blue Mall video must have its media and accessibility attributes'
);

assert.equal(
  nodes.filter(n =>
    String(n.props.className || '')
      .split(/\s+/)
      .includes('lp-case')
  ).length,
  1,
  'Only one case study section must be rendered'
);
  assert.equal(Object.keys(nativeRoutes).length,5);
});

test('every service has its own page with one h1, relevant hero footage and links back to services',()=>{
  assert.equal(serviceRoutes.length,7);
  for(const route of serviceRoutes){
    const nodes=all(flatten(SiteBody({route,tourLocal:false})));
    assert.equal(nodes.filter(n=>n.tag==='h1').length,1,route);
    const videos=nodes.filter(n=>n.tag==='video'&&'data-service-video' in n.props);
    assert.equal(videos.length,1,route);
    assert(videos[0].props.src&&videos[0].props.poster&&videos[0].props['aria-label'],route);
    assert(nodes.some(n=>n.tag==='a'&&n.props.href==='/services/'),route);
    assert.equal(nodes.filter(n=>n.tag==='li'&&String(n.props.className).includes('current-menu-item')).length,1,route);
  }
});
test('home hero runs the supplied clips in the client order, with no reel chrome',()=>{
  const nodes=all(flatten(SiteBody({route:'/',tourLocal:false})));
  const videos=nodes.filter(n=>n.tag==='video'&&'data-reel-video' in n.props);
  assert.equal(videos.length,7);
  assert.deepEqual(videos.map(v=>v.props['data-src']),[
    '/media/hero/real-estate-digital-twin.mp4',
    '/media/hero/wall-vr-lms.mp4',
    '/media/hero/wall-simulation.mp4',
    '/media/hero/wall-moderation.mp4',
    '/media/hero/agentic-voice-coding.mp4',
    '/media/hero/computer-vision-detection.mp4',
    '/media/hero/vr-training-simulator.mp4',
  ]);
  // Only the first clip ships a src; the rest attach on demand.
  assert.equal(videos.filter(v=>v.props.src).length,1);
  for(const v of videos){assert(v.props.poster,'poster');assert(v.props.alt||v.props['aria-label'],'alt');assert(v.props.muted);assert(v.props.loop);}
  // The captions and tab strip under the footage were removed.
  assert.equal(nodes.filter(n=>'data-reel-tab' in n.props).length,0);
  assert.equal(nodes.filter(n=>String(n.props.className||'').includes('lp-reel__link')).length,0);
  // Capability strip replaces them.
  const caps=nodes.filter(n=>String(n.props.className||'')==='lp-caps__label');
  assert.equal(caps.length,8);
  assert.equal(caps[0].children[0],'Agentic AI');
  assert(nodes.some(n=>'data-theme-toggle' in n.props));
});

test('homepage Real Estate practice follows E-Learning and uses two unique portrait films',()=>{
  const nodes=all(flatten(SiteBody({route:'/',tourLocal:false})));
  const section=nodes.find(n=>n.tag==='section'&&n.props.id==='real-estate');
  assert(section);
  const training=nodes.find(n=>n.tag==='section'&&n.props.className==='lp-training');
  const bento=nodes.find(n=>n.tag==='section'&&n.props.className==='lp-bento-wrap');
  assert(nodes.indexOf(training)<nodes.indexOf(section)&&nodes.indexOf(section)<nodes.indexOf(bento));
  const children=all(section.children);
  const clips=children.filter(n=>n.tag==='video');
  assert.deepEqual(clips.map(v=>v.props['data-src']),['/media/real-estate/day.mp4','/media/real-estate/night.mp4']);
  assert(clips.every(v=>v.props.muted&&v.props.loop&&v.props.playsInline&&v.props.poster&&!v.props.src&&'data-service-video' in v.props));
  for(const clip of clips) for(const asset of [clip.props['data-src'],clip.props.poster]) assert(readFileSync('public'+asset).length>0);
  assert.equal(children.filter(n=>n.props.className==='lp-training__key').length,3);
  assert.equal(children.filter(n=>n.props.className==='lp-training__sector-text').length,4);
  assert.equal(children.filter(n=>n.tag==='a'&&n.props.href==='/services/real-estate-solutions/').length,4);
});
