// Services content. Source: docs/WEBSITE-CONTENT-MASTER.md, sections 2, 4, 6 and 7.
// Order puts E-Learning, VR & Simulation first (the company's lead offer).
// Lines marked ADDED are not in the content master; they reflect the December 2026 brief
// (voice-based command center, automated coding). Review before launch.
//
// `scene`  — live animated scene used in heroes (vr | satellite | voice | code) or a ServiceVisual kind.
// `visual` — compact animated scene used in lists and cards.
// `eee`    — Envision / Empower / Evaluate framing (from the portfolio case-study templates).
export type Capability = {label?: string; text: string};
export type ServiceMedia = {src: string; poster: string; alt: string};
export type ServiceItem = {
  id: string; visual: string; scene: string; media: ServiceMedia; title: string; short: string; tagline: string; summary: string;
  focus: string; capabilities: readonly Capability[]; outcome: string;
  eee: {envision: string; empower: string; evaluate: string};
  audiences: readonly string[];
};

export const servicesContent = {
  hero: {
    eyebrow: 'Services & Solutions',
    title: 'Technology Enabled for *the Big Picture.*',
    intro: 'Whether you are automating enterprise operations with Multi-Agent AI, extracting intelligence from imagery and remote-sensing data, training teams inside E-Learning Simulators, or showcasing mega-developments globally, our services are structured to deliver complete, measurable systems.',
  },
  process: [
    {title: 'Envision', text: 'Strategic discovery, architecture planning, and aligning the technology with your core growth goals.'},
    {title: 'Empower', text: 'Rapid prototyping and full-scale engineering—from focused sprints to customized milestone roadmaps.'},
    {title: 'Evaluate', text: 'Continuous benchmarking, user analytics, and iterative optimization post-launch.'},
  ],
  items: [
    {id: 'e-learning-simulators', visual: 'simulator', scene: 'vr', short: 'E-Learning & VR Simulators',
      media: {src: '/media/training/vr-headset-session.mp4', poster: '/media/training/vr-headset-session.jpg', alt: 'A learner wearing a VR headset works through an immersive industrial training simulation.'},
      title: 'Simulators for E-Learning & Healthcare Training',
      tagline: 'Practice the real thing—before it is real.',
      summary: 'Immersive, interactive 3D and VR training simulators for education, healthcare, and industrial workflows—enabling risk-free skill mastery and measurable learning outcomes.',
      focus: 'High-retention experiential learning where real-world mistakes are costly or impossible.',
      capabilities: [
        {label: '3D & VR Simulators', text: 'Interactive 3D & VR e-learning simulators for academic, industrial, and corporate training'},
        {label: 'Healthcare & Medical', text: 'Realistic healthcare & medical training simulations, device demos, and patient education tools'},
        {label: 'Assessment & Tracking', text: 'Scenario-based assessment and learner performance tracking (Evaluate)'},
        {label: 'Any Device', text: 'Accessible via web, desktop, or VR hardware'},
      ],
      outcome: 'Faster skill mastery, standardized training at scale, and safer real-world execution.',
      eee: {envision: 'Training challenge & learning goal', empower: 'Interactive 3D/VR simulator mechanics built', evaluate: 'Training time reduction / learner engagement metrics'},
      audiences: ['Healthcare & medical teams', 'Industrial & manufacturing', 'Corporate training', 'Academic & education'],
    },
    {id: 'ai-automation', visual: 'automation', scene: 'voice', short: 'AI Automation & Voice',
      media: {src: '/media/automation/voice-command.mp4', poster: '/media/automation/voice-command.jpg', alt: 'An AI voice command center listens to a spoken instruction and turns it into an automated task.'},
      title: 'AI Product Development & AI Automation',
      tagline: 'Say it once. Let the system run it.',
      summary: 'End-to-end AI product engineering paired with workflow and omni-channel automation across AI Calling, Voice Agents, Document Processing, Automated Campaigning, Conversational AI, and Business-System Integrations to scale operations and customer engagement 24/7.',
      focus: 'Turning AI concepts into production products, automated business workflows, and 24/7 engagement engines.',
      capabilities: [
        // ADDED (December 2026 brief)
        {label: 'Voice-Based Command Center', text: 'Speak a goal and AI agents plan, route, and execute it across your business systems—with live status for your team'},
        {label: 'Custom AI Product Development', text: 'End-to-end SaaS/enterprise AI applications from MVP to scale'},
        {label: 'Workflow & Document Automation', text: 'Intelligent extraction, classification, routing, approvals, reporting, and integrations across business systems'},
        {label: 'AI Calling & Voice Agents', text: 'Natural, low-latency inbound and outbound voice automation'},
        {label: 'AI Campaigning', text: 'Personalized, multi-channel outreach and automated follow-up workflows'},
        {label: 'AI Chatting', text: 'Context-aware conversational assistants across web, WhatsApp, and social channels'},
      ],
      outcome: 'Reduced manual work, consistent customer experiences, faster execution, and custom IP ownership.',
      eee: {envision: 'Market gap, product strategy & workflow bottlenecks', empower: 'Full-stack AI product build + AI calling/voice/chatting/campaigning integration', evaluate: 'Hours saved / response speed / conversion lift / adoption'},
      audiences: ['Enterprise operations', 'Sales & support teams', 'Hospitality & venues', 'Real estate developers'],
    },
    {id: 'agentic-ai', visual: 'agents', scene: 'code', short: 'Agentic AI & Coding Agents',
      media: {src: '/media/automation/coding-agents.mp4', poster: '/media/automation/coding-agents.jpg', alt: 'An autonomous coding agent picks up a task, writes and tests code, and confirms deployment.'},
      title: 'Agentic AI & Multi-Agent Systems for Businesses',
      tagline: 'A team of AI agents that reasons, acts and reports.',
      summary: 'Autonomous AI agents that collaborate across operations, research, sales, and support—reasoning, executing multi-step workflows, and integrating directly with your business tools.',
      focus: 'Moving beyond single chatbots to coordinated teams of specialized AI agents.',
      capabilities: [
        {label: 'Multi-Agent Orchestration', text: 'Multi-agent orchestration across sales, operations, finance, and customer support'},
        {label: 'Tool-Using Agents', text: 'Tool-using AI agents connected to CRMs, ERPs, databases, and APIs'},
        {label: 'Oversight', text: 'Autonomous task planning, verification, and human-in-the-loop oversight'},
        // ADDED (December 2026 brief)
        {label: 'Automated Coding Agents', text: 'AI agents that write, test, and review code alongside your engineering team'},
      ],
      outcome: 'Lower operational overhead, faster decision cycles, and scalable execution across departments.',
      eee: {envision: 'Operational workflow bottleneck', empower: 'Multi-agent architecture + tool and system integrations', evaluate: 'Hours saved / response speed / conversion lift'},
      audiences: ['Enterprise businesses', 'Operations & finance', 'Engineering teams', 'Customer support'],
    },
    {id: 'computer-vision-remote-sensing', visual: 'vision', scene: 'satellite', short: 'Vision & Remote Sensing',
      media: {src: '/media/hero/computer-vision-detection.mp4', poster: '/media/hero/computer-vision-detection.jpg', alt: 'A computer-vision dashboard detects and labels people and vehicles in a live street scene.'},
      title: 'Computer Vision, Image Processing & Remote Sensing',
      tagline: 'Every pixel, turned into a decision.',
      summary: 'Visual-intelligence systems that detect, classify, segment, measure, and monitor objects or changes across camera, drone, satellite, medical, industrial, and geospatial imagery.',
      focus: 'Converting visual and geospatial data into accurate, actionable intelligence for operational and planning decisions.',
      capabilities: [
        {label: 'Detection & Recognition', text: 'Object detection, classification, segmentation, tracking, counting, OCR, and visual search'},
        {label: 'Industrial Vision', text: 'Industrial inspection, defect detection, safety monitoring, and camera-based workflow automation'},
        {label: 'Medical & Scientific', text: 'Medical and scientific image enhancement, measurement, annotation, and decision-support pipelines'},
        {label: 'Satellite & Drone', text: 'Satellite and drone imagery analysis for land-use mapping, agriculture, infrastructure, environmental monitoring, and disaster assessment'},
        {label: 'Geospatial', text: 'Multispectral/hyperspectral processing, change detection, GIS integration, and geospatial dashboards'},
      ],
      outcome: 'Faster visual analysis, consistent quality control, scalable monitoring, and evidence-based decisions from complex imagery.',
      eee: {envision: 'Visual or geospatial monitoring challenge', empower: 'Image-processing pipeline, trained vision models, GIS integration, and decision dashboard', evaluate: 'Analysis time saved / detection accuracy / monitored area / response improvement'},
      audiences: ['Agriculture & land use', 'Infrastructure & utilities', 'Healthcare imaging', 'Manufacturing QA'],
    },
    {id: 'visualization', visual: 'city', scene: 'city', short: 'Visualization & Tours',
      media: {src: '/media/hero/real-estate-digital-twin.mp4', poster: '/media/hero/real-estate-digital-twin.jpg', alt: 'A high-fidelity 3D digital twin opens a tower into floor plans and an interactive interior walkthrough.'},
      title: 'Visualization for Large-Scale Projects & Virtual Tours',
      tagline: 'Make the massive instantly understandable.',
      summary: 'High-fidelity 3D architectural, infrastructure, and urban-scale visualization plus interactive 360° virtual tours for mega-developments, venues, showrooms, hotels, and civic landmarks.',
      focus: 'Making massive architectural, infrastructure, and commercial spaces immediately understandable from anywhere in the world.',
      capabilities: [
        {label: 'Urban & Civic 3D', text: 'Large-scale urban, civic, and infrastructure 3D visualization'},
        {label: 'Multi-Zone Tours', text: 'Multi-zone interactive virtual tours (flyovers, bridges, campuses, stadiums, venues)'},
        {label: 'Commercial Tours', text: 'Commercial virtual tours for hotels, showrooms, retail, and developments'},
      ],
      outcome: 'Stronger stakeholder buy-in, clearer public communication, and accelerated approvals.',
      eee: {envision: 'Stakeholder and public communication goal', empower: 'Large-scale 3D visualization and multi-zone virtual tours', evaluate: 'Stakeholder buy-in / public engagement / approval speed'},
      audiences: ['Mega-developments', 'Venues & stadiums', 'Hotels & showrooms', 'Civic landmarks'],
    },
    {id: 'real-estate-solutions', visual: 'floorplan', scene: 'floorplan', short: 'Real Estate Platforms',
      media: {src: '/media/hero/real-estate-digital-twin.mp4', poster: '/media/hero/real-estate-digital-twin.jpg', alt: 'A real-estate sales platform presents a 3D tower, unit floor plans, and an apartment walkthrough.'},
      title: 'Real Estate Proprietary Global Solutions',
      tagline: 'One global sales experience, built for you.',
      summary: 'Custom-built digital ecosystems, interactive property sales platforms, 3D walkthroughs, and AI-assisted buyer journeys designed specifically for global real estate developers.',
      focus: 'Custom digital ecosystems built for international real estate developers and master planners.',
      capabilities: [
        {label: 'Sales Platforms', text: 'Proprietary interactive sales & visualization platforms (web, kiosk, and VR)'},
        {label: 'Live Inventory', text: 'Real-time unit availability, 3D walkthroughs, and location/amenity exploration'},
        {label: 'AI Buyer Journeys', text: 'Integrated AI lead qualification and global investor presentation tools'},
      ],
      outcome: 'Higher off-plan conversion rates and a unified global sales experience.',
      eee: {envision: 'Global investor/buyer experience goal', empower: 'Proprietary interactive 3D platform & analytics', evaluate: 'Sales engagement / international reach metrics'},
      audiences: ['Global developers', 'Master planners', 'Sales galleries', 'Investor relations'],
    },
    {id: 'public-sector-healthcare', visual: 'civic', scene: 'civic', short: 'Public Sector & Healthcare',
      media: {src: '/media/hero/wall-simulation.mp4', poster: '/media/hero/wall-simulation.jpg', alt: 'A public-sector information dashboard maps signal flows and activity across a large geographic area.'},
      title: 'Public Sector Digital Solutions',
      tagline: 'Public technology people can actually use.',
      summary: 'Scalable digital solutions for government initiatives, civic infrastructure planning, public events, realistic medical simulations, and patient education platforms.',
      focus: 'Empowering civic organizations, public events, and government initiatives with accessible, high-impact technology.',
      capabilities: [
        {label: 'Public Events', text: 'Public-event spatial mapping & interactive virtual tours (e.g., 35th National Games)'},
        {label: 'Smart City', text: 'Infrastructure & smart-city visualization for public engagement'},
        {label: 'Monitoring', text: 'Remote-sensing and computer-vision analysis for infrastructure, land-use, environmental, and public-safety monitoring'},
        {label: 'Citizen Services', text: 'Scalable AI citizen-service automation and e-learning portals'},
      ],
      outcome: 'Greater transparency, modernized public engagement, and efficient service delivery.',
      eee: {envision: 'Civic, event or public-health engagement goal', empower: 'Spatial mapping, visualization, monitoring and citizen-service automation', evaluate: 'Public engagement / transparency / service delivery efficiency'},
      audiences: ['Government initiatives', 'Public events', 'Healthcare & patient education', 'Civic infrastructure'],
    },
  ] as readonly ServiceItem[],
} as const;

export const serviceRoute = (id: string) => `/services/${id}/`;
export const findService = (id: string) => servicesContent.items.find(s => s.id === id);
