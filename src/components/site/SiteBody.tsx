import {useEffect} from 'react';
import {mountNativeInteractions} from '../../lib/native-interactions.mjs';
import {servicesContent, serviceRoute} from '../../content/services';
import {SiteHeader} from './SiteHeader';
import {SiteFooter} from './SiteFooter';
import {WhatsAppWidget} from './WhatsAppWidget';
import {HomeContent} from './HomeContent';
import {AboutContent} from './AboutContent';
import {ServicesContent} from './ServicesContent';
import {ServiceDetail} from './ServiceDetail';
import {PortfolioContent} from './PortfolioContent';
import {ContactContent} from './ContactContent';

export const nativeRoutes = {'/':30,'/about-us/':875,'/services/':688,'/portfolio/':1440,'/contact-us/':861} as const;
export type NativeRoute = keyof typeof nativeRoutes;
export function isNativeRoute(route:string):route is NativeRoute {
  return Object.prototype.hasOwnProperty.call(nativeRoutes, route);
}
/** Dedicated page per service: /services/<slug>/ */
export const serviceRoutes = servicesContent.items.map(s=>serviceRoute(s.id));
export function isServiceRoute(route:string){return serviceRoutes.includes(route);}
export const ORIGINAL_TOUR = 'https://linchpinglobal.net/35th_national_games_tour';
export const LOCAL_TOUR = '/35th_national_games_tour/index.html';
export function SiteBody({route,tourLocal=false}:{route:string;tourLocal?:boolean}) {
  useEffect(()=>mountNativeInteractions(),[route]);
  const serviceId=isServiceRoute(route)?route.split('/')[2]:null;
  const content = serviceId ? <ServiceDetail id={serviceId}/> : route==='/' ? <HomeContent/> : route==='/about-us/' ? <AboutContent/> : route==='/services/' ? <ServicesContent/> : route==='/portfolio/' ? <PortfolioContent tourSrc={tourLocal?LOCAL_TOUR:ORIGINAL_TOUR}/> : <ContactContent/>;
  const pageId=serviceId?nativeRoutes['/services/']:nativeRoutes[route as NativeRoute];
  return <>
    <div id="page" className="lp-site" data-route={route}>
      <div className="lp-curtain" aria-hidden="true"><span/></div>
      <div className="lp-blobs" aria-hidden="true"><i/><i/><i/></div>
      <SiteHeader pageId={pageId} route={route}/>
      {content}
      <SiteFooter/>
    </div>
    <WhatsAppWidget pageId={pageId}/>
  </>;
}
