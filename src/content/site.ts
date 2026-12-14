// Global brand, navigation, header and footer content.
// Source: docs/WEBSITE-CONTENT-MASTER.md (December 2026), sections 1–3.
// Text wrapped in *asterisks* remains a marked accent phrase; headings render it in the same upright typeface.
import {servicesContent, findService, serviceRoute} from './services';
import {simqo} from './products';

export const siteContent = {
  name: 'Linchpin Global',
  ideology: 'ENVISION | EMPOWER | EVALUATE',
  pillars: ['Envision', 'Empower', 'Evaluate'],
  statement: 'Creating and enabling technology to achieve the big picture.',
  logoAlt: 'Linchpin Global — Envision | Empower | Evaluate',
  nav: [
    {label: 'Home', href: '/'},
    {label: 'About Us', href: '/about-us/'},
    {label: 'Services', href: '/services/'},
    {label: 'Products', href: '/products/'},
    {label: 'Portfolio', href: '/portfolio/'},
    {label: 'Contact Us', href: '/contact-us/'},
  ],
  primaryCta: {label: 'Start Your Project', href: '/contact-us/#contact'},
  contact: {
    location: 'United States',
    email: 'info@linchpinglobal.net',
    // backupEmail: 'linchpinglobal.dev@gmail.com',
    mobile: '+92 333 2145588',
    phone: '+92 21 37235519',
    phoneHref: 'tel:+922137235519',
    mobileHref: 'tel:+923332145588',
    whatsapp: 'https://wa.me/923332145588',
    whatsappLabel: 'WhatsApp Us',
  },
  newsletter: {
    heading: 'Join Our Newsletter',
    description: 'Stay updated on Agentic AI, intelligent automation, computer vision, remote sensing, 3D simulations, and proprietary digital solutions.',
    cta: 'Subscribe',
  },
  consultation: 'Ready to build for the big picture? Get your free consultation today!',
  // Add each profile URL when available; entries without an href render as plain labels.
  social: [
    {label: 'LinkedIn', href: 'https://www.linkedin.com/company/linchpin-global'},
    {label: 'Behance', href: ''},
    {label: 'Instagram', href: ''},
    {label: 'X (Twitter)', href: ''},
    {label: 'YouTube', href: 'https://www.youtube.com/@LinchpinGlobal'},
  ],
  copyright: '© 2026 Linchpin Global | All Rights Reserved',
} as const;

export const routeMetadata = {
  '/': {
    title: 'Linchpin Global | Creating & Enabling Technology to Achieve the Big Picture',
    description: 'Agentic AI, AI automation, computer vision, image processing, remote sensing, e-learning simulators, large-scale 3D visualization and proprietary digital solutions for business, real estate and the public sector.',
  },
  '/about-us/': {
    title: 'About Linchpin Global | Envision, Empower, Evaluate',
    description: 'A USA-based technology company connecting ambitious ideas with operational reality — 313+ projects delivered and 1.2M+ users engaged.',
  },
  '/services/': {
    title: 'Services & Solutions | Linchpin Global',
    description: 'Agentic AI, AI product development and automation, computer vision and remote sensing, e-learning simulators, large-scale visualization, real estate platforms and public-sector technology.',
  },
  '/portfolio/': {
    title: 'Portfolio | Linchpin Global',
    description: 'Work that turns vision into measurable impact — AI, visual intelligence, remote sensing, simulators, real estate systems, visualization and public-sector initiatives.',
  },
  '/products/': {
    title: 'Products | Proprietary Solutions by Linchpin Global',
    description: 'Proprietary products developed by Linchpin Global, including SIMQO: immersive 3D industrial simulation and VR training for pharmaceutical manufacturing.',
  },
  '/products/simqo/': {
    title: 'SIMQO | Simulation + Quality Operations | VR Training by Linchpin Global',
    description: 'SIMQO is an immersive 3D industrial simulation and VR training solution by Linchpin Global, with pharmaceutical manufacturing as its flagship application. Request a demo.',
  },
  '/contact-us/': {
    title: 'Contact Linchpin Global | Start Your Project',
    description: 'Book a free consultation for your Agentic AI, automation, computer vision, remote sensing, simulator, real estate or visualization initiative.',
  },
} as const;

export function metadataFor(route: string): {title: string; description: string} | null {
  if (route in routeMetadata) return routeMetadata[route as keyof typeof routeMetadata];
  const m = route.match(/^\/services\/([^/]+)\/$/);
  const service = m ? findService(m[1]) : undefined;
  return service ? {title: `${service.short} | ${service.title} | Linchpin Global`, description: service.summary} : null;
}
/** Products shown in the header dropdown and the products index. */
export const productNav = [{label: simqo.name, href: simqo.route, tagline: simqo.expansion, poster: simqo.poster}];
export const serviceNav = servicesContent.items.map(s => ({label: s.short, href: serviceRoute(s.id), tagline: s.tagline, visual: s.visual}));
