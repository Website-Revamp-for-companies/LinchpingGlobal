// Portfolio page content. Source: docs/WEBSITE-CONTENT-MASTER.md, section 7.
export const portfolioContent = {
  hero: {
    eyebrow: 'Portfolio',
    title: 'Work That Turns Vision Into *Measurable Impact.*',
    intro: 'Every project we create has one purpose: to make advanced technology simple, effective, and impactful. With over 313 projects delivered worldwide and 1.2M+ users engaged, our portfolio spans Agentic AI, AI Automation, Computer Vision, Image Processing, Remote Sensing, E-Learning Simulators, Proprietary Real Estate Systems, Large-Scale Visualization, and Public Sector initiatives.',
  },
  // Filter tab id → label. `all` shows everything.
  categories: [
    {id: 'all', label: 'All'},
    {id: 'ai', label: 'AI & Automation'},
    {id: 'vision', label: 'Computer Vision & Image Processing'},
    {id: 'remote', label: 'Remote Sensing'},
    {id: 'sim', label: 'E-Learning Simulators'},
    {id: 'viz', label: 'Large-Scale Visualization'},
    {id: 're', label: 'Real Estate Solutions'},
    {id: 'public', label: 'Public Sector'},
  ],
  featured: {
    title: '35th National Games',
    subtitle: 'Large-Scale Public Sector Virtual Tour',
    category: 'Public Sector · Large-Scale Visualization · Virtual Tours',
    cats: ['public', 'viz'],
    overview: 'An interactive multi-zone spatial experience mapping key event infrastructure and access corridors—including the Roundabout, Pedestrian Bridge, Flyover Bridge, and Street View—enabling seamless digital navigation for stakeholders and the public.',
    zones: ['Roundabout', 'Pedestrian Bridge', 'Flyover Bridge', 'Street View'],
    launch: 'Launch Interactive 3D Tour',
  },
  // Second showcase. Everything below is read off the owner-supplied walkthrough of the
  // live platform (see scripts/make-bluemall-clip.mjs); no outcome figures are claimed.
  blueMall: {
    title: 'Blue Mall',
    subtitle: 'Mall Security & Operations Through CCTV Automation',
    category: 'Computer Vision · Agentic AI · Security Automation',
    cats: ['vision', 'ai'],
    overview: 'A single operations picture for a live retail environment: the CCTV AI Alert Center watches the camera wall and raises incidents as they happen — a vehicle travelling the wrong way, a blocked fire exit, a vacant guard post, smoking in a restricted area — each one card-ready with the clip, the location and a guard to assign. An on-page AI assistant answers questions about the footage in plain language, the Executive Dashboard rolls the floor up into live operations and compliance tiles, and the Interactive Floor Plan places every camera, alert and team on the real mall levels.',
    zones: ['AI Alert Center', 'Live Camera Wall', 'AI Assistant', 'Incident Review', 'Executive Dashboard', 'Interactive Floor Plan'],
    media: {
      src: '/media/portfolio/blue-mall-cctv.mp4',
      poster: '/media/portfolio/blue-mall-cctv.jpg',
      alt: 'The Blue Mall platform: the CCTV AI Alert Center camera wall and live incident cards, a single-camera review, the Executive Dashboard, and the interactive floor plan for levels 2 and 3.',
    },
  },
  // Case-study framework from the content master. Each card shows how a case study in that
  // category is structured; replace with published case studies as they are approved.
  framework: {
    eyebrow: 'Case Study Framework',
    title: 'Every Project, Measured *the Same Way.*',
    intro: 'Each engagement is documented through our ideology: the challenge we envisioned, the system we built to empower, and the results we evaluate.',
    items: [
      {title: 'E-Learning Simulator', note: 'Industrial / Healthcare / VR Training Simulator', cats: ['sim'], visual: 'simulator',
        envision: 'Training challenge & learning goal', empower: 'Interactive 3D/VR simulator mechanics built', evaluate: 'Training time reduction / learner engagement metrics'},
      {title: 'Agentic AI & Multi-Agent System', note: 'Operations · Voice · Campaigning', cats: ['ai'], visual: 'agents',
        envision: 'Operational workflow bottleneck', empower: 'Multi-agent architecture + AI calling/voice/chatting/campaigning integration', evaluate: 'Hours saved / response speed / conversion lift'},
      {title: 'Real Estate Proprietary Global Solution', note: 'Global investor & buyer experience', cats: ['re', 'viz'], visual: 'floorplan',
        envision: 'Global investor/buyer experience goal', empower: 'Proprietary interactive 3D platform & analytics', evaluate: 'Sales engagement / international reach metrics'},
      {title: 'AI Product Development', note: 'From market gap to adopted product', cats: ['ai'], visual: 'automation',
        envision: 'Market gap & product strategy', empower: 'Full-stack AI product build', evaluate: 'Active users / adoption metrics'},
      {title: 'Computer Vision / Remote Sensing', note: 'Visual & geospatial monitoring', cats: ['vision', 'remote'], visual: 'vision',
        envision: 'Visual or geospatial monitoring challenge', empower: 'Image-processing pipeline, trained vision models, GIS integration, and decision dashboard', evaluate: 'Analysis time saved / detection accuracy / monitored area / response improvement'},
    ],
  },
  bottomCta: {title: 'Have a big-picture initiative *in mind?*', button: 'Let’s Work Together'},
} as const;
