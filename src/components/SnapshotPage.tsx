import {useEffect} from 'react';
import parse,{Element,domToReact,attributesToProps,type DOMNode,type HTMLReactParserOptions} from 'html-react-parser';
import {createElement} from 'react';
import type {Snapshot} from '../lib/snapshot';
import {mountNativeInteractions} from '../lib/native-interactions.mjs';
const options:HTMLReactParserOptions={replace(node){
  if(!(node instanceof Element))return;
  if(['script','noscript'].includes(node.name))return <></>;
  if('fetchpriority' in node.attribs){
    const {fetchpriority,...rest}=node.attribs;
    return createElement(node.name,{...attributesToProps(rest,node.name),fetchPriority:fetchpriority},node.children.length?domToReact(node.children as DOMNode[],options):undefined);
  }
}};
export function SnapshotPage({snapshot}:{snapshot:Snapshot}){
  useEffect(()=>mountNativeInteractions(),[snapshot.route]);
  return <>{parse(snapshot.body,options)}</>;
}
