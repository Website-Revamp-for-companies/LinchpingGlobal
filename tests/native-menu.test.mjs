import test from 'node:test';
import assert from 'node:assert/strict';
import {isOutsideMenu} from '../src/lib/native-interactions.mjs';
test('detached SVG target is still inside menu via original event path',()=>{
  const widget={contains:()=>false}, target={}, toggle={};
  assert.equal(isOutsideMenu({target,composedPath:()=>[target,toggle,widget]},widget),false);
});
test('outside event closes menu and older event implementations fall back to containment',()=>{
  const inside={},outside={},widget={contains:n=>n===inside};
  assert.equal(isOutsideMenu({target:outside,composedPath:()=>[outside]},widget),true);
  assert.equal(isOutsideMenu({target:inside},widget),false);
  assert.equal(isOutsideMenu({target:outside},widget),true);
});
import {composeMailto} from '../src/lib/native-interactions.mjs';
test('consultation form builds a labelled, encoded mailto and merges multi-select values',()=>{
  const href=composeMailto('hello@linchpinglobal.net','Free consultation request',[['name','Ada'],['interest','Agentic AI & Multi-Agent Systems'],['interest','E-Learning Simulators'],['company','']]);
  assert(href.startsWith('mailto:hello@linchpinglobal.net?subject=Free%20consultation%20request&body='));
  const body=decodeURIComponent(href.split('body=')[1]);
  assert.equal(body,'Full Name: Ada\nArea of Interest: Agentic AI & Multi-Agent Systems, E-Learning Simulators');
});
