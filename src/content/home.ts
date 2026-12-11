// Home page content. Source: docs/WEBSITE-CONTENT-MASTER.md, section 4.
export const homeContent = {
  hero: {
    eyebrow: 'ENVISION | EMPOWER | EVALUATE',
    title: 'Creating & Enabling Technology to Achieve *the Big Picture.*',
    lead: 'Your global technology partner in Agentic AI, AI Automation, Computer Vision, Image Processing, Remote Sensing, E-Learning Simulators, Large-Scale 3D Visualization, and Proprietary Digital Solutions: engineered for businesses, real estate leaders, and the public sector.',
    primaryCta: 'Start Your Project',
    secondaryCta: 'Explore Our Portfolio',
    // Capability strip beneath the hero.
    capabilities: [
      {icon: 'chip', label: 'Agentic AI', href: '/services/agentic-ai/'},
      {icon: 'layers', label: 'AI Automation', href: '/services/ai-automation/'},
      {icon: 'scan', label: 'Computer Vision', href: '/services/computer-vision-remote-sensing/'},
      {icon: 'image', label: 'Image Processing', href: '/services/computer-vision-remote-sensing/'},
      {icon: 'satellite', label: 'Remote Sensing', href: '/services/computer-vision-remote-sensing/'},
      {icon: 'play', label: 'E-Learning Simulators', href: '/services/e-learning-simulators/'},
      {icon: 'cube', label: 'Large-Scale 3D Visualization', href: '/services/visualization/'},
      {icon: 'stack', label: 'Proprietary Digital Solutions', href: '/services/real-estate-solutions/'},
    ],
  },
  // Hero footage: supplied capability clips, cross-faded in sequence behind the copy.
  // Order set by the client: real estate, the three command-wall panels, agentic,
  // computer vision, then VR training.
  showreel: [
    {id: 'realestate', label: 'Real Estate Digital Twins', href: '/services/real-estate-solutions/',
      video: '/media/hero/real-estate-digital-twin.mp4', poster: '/media/hero/real-estate-digital-twin.jpg',
      alt: 'A 3D digital twin of a tower with unit floor plans opening out, then an interior walkthrough of an apartment.'},
    // The supplied command-wall clip is a three-panel composition; rather than shrink the
    // whole frame, each panel is cropped out and played in turn (client's call).
    {id: 'wall-vr', label: 'VR Learning & LMS Metrics', href: '/services/e-learning-simulators/',
      video: '/media/hero/wall-vr-lms.mp4', poster: '/media/hero/wall-vr-lms.jpg',
      alt: 'A learner in a VR headset working through a training module beside a dashboard reading module complete, 100% success.'},
    {id: 'wall-sim', label: 'Simulation & Information Analysis', href: '/services/e-learning-simulators/',
      video: '/media/hero/wall-simulation.mp4', poster: '/media/hero/wall-simulation.jpg',
      alt: 'An information warfare analysis board plotting signal flows and intensity across a world map.'},
    {id: 'wall-mod', label: 'Automated AI Moderation', href: '/services/ai-automation/',
      video: '/media/hero/wall-moderation.mp4', poster: '/media/hero/wall-moderation.jpg',
      alt: 'A social feed being screened automatically, with a post withheld and flagged as hate speech.'},
    {id: 'agentic', label: 'Agentic AI & Voice Agents', href: '/services/agentic-ai/',
      video: '/media/hero/agentic-voice-coding.mp4', poster: '/media/hero/agentic-voice-coding.jpg',
      alt: 'A voice agent waveform beside a team workspace where a coding agent picks up a task and writes code.'},
    {id: 'vision', label: 'Computer Vision & Detection', href: '/services/computer-vision-remote-sensing/',
      video: '/media/hero/computer-vision-detection.mp4', poster: '/media/hero/computer-vision-detection.jpg',
      alt: 'A detection dashboard drawing labelled boxes around people, vehicles and a bus in a live street scene.'},
    {id: 'vr', label: 'VR Training Simulator', href: '/services/e-learning-simulators/',
      video: '/media/hero/vr-training-simulator.mp4', poster: '/media/hero/vr-training-simulator.jpg',
      alt: 'First-person view of a VR valve-repair training module, with task progress and system readouts on floating panels.'},
  ],
  training: {
    eyebrow: 'Our Lead Practice',
    title: 'Immersive 3D and VR training simulators',
    intro: 'Interactive E-Learning, VR & Simulation Training for Pharmaceutical industrial Manufacturing, education, healthcare, and industrial workflows—enabling risk-free skill mastery and measurable learning outcomes.',
    // `icon` names resolve against the Glyph set in ContentPrimitives; `short` is the
    // label used on the strip under the showcase clip.
    stages: [
      {key: 'Envision', icon: 'target', title: 'Training challenge & learning goal', text: 'We map where real-world mistakes are costly or impossible, and what mastery must look like.'},
      {key: 'Empower', icon: 'cube', title: 'Interactive 3D/VR simulator mechanics', text: 'Scenario-based practice in 3D and VR—on the web, desktop, or headset.'},
      {key: 'Evaluate', icon: 'chart', title: 'Assessment & learner tracking', text: 'Scenario-based assessment and learner performance tracking to prove training time reduction and engagement.'},
    ],
    sectors: [
      {icon: 'health', short: 'Healthcare', title: 'Pharmaceutical Manufacturing', text: 'Realistic medical training simulations, device demos, and patient education tools.'},
      {icon: 'factory', short: 'Industrial', title: 'Industrial', text: 'Hands-on equipment and safety procedures without risk to people or plant.'},
      {icon: 'people', short: 'Corporate', title: 'Corporate', text: 'Standardized onboarding and skills training that scales across teams.'},
      {icon: 'book', short: 'Academic', title: 'Academic', text: 'Interactive 3D learning that turns theory into practice.'},
    ],
  },
  realEstate: {
    eyebrow: 'Real Estate Technology',
    title: 'Real Estate & *Immersive Property Experiences*',
    intro: 'Custom-built digital ecosystems giving real life experiences, interactive property sales platforms, cinematic 3D visualization, and AI-assisted buyer journeys for real estate developers and master planners.',
    footage: [
      {title: 'Daylight', src: '/media/real-estate/day.mp4', poster: '/media/real-estate/day.jpg', alt: 'Architectural visualization of a residential development, its landscaped surroundings and outdoor amenities in daylight.'},
      {title: 'Nightfall', src: '/media/real-estate/night.mp4', poster: '/media/real-estate/night.jpg', alt: 'Nighttime architectural visualization of illuminated residential towers, balconies and a swimming pool.'},
    ],
    stages: [
      {key: 'Envision', icon: 'target', title: 'Property vision & buyer experience', text: 'Define the development story, buyer journey, and global sales experience around your project.'},
      {key: 'Empower', icon: 'cube', title: 'Immersive 3D & digital sales platforms', text: 'Bring properties to life with digital twins, interactive unit exploration, 3D walkthroughs and live inventory.'},
      {key: 'Evaluate', icon: 'chart', title: 'Buyer engagement & sales intelligence', text: 'Connect buyer journeys with AI-assisted lead qualification and measure engagement across your sales channels.'},
    ],
    sectors: [
      {icon: 'cube', short: 'Developers', title: 'Real Estate Developers', text: 'Present off-plan projects through immersive digital experiences.'},
      {icon: 'target', short: 'Planners', title: 'Master Planners', text: 'Explore developments and their spatial context.'},
      {icon: 'people', short: 'Sales Teams', title: 'Sales Galleries', text: 'Guide buyers through interactive property presentations.'},
      {icon: 'chart', short: 'Investors', title: 'Investor Relations', text: 'Present global property opportunities with clarity.'},
    ],
  },
  bento: {
    eyebrow: 'Intelligent Automation',
    title: 'Your Operations, *on Autopilot.*',
    intro: 'Agentic AI, voice-driven command, coding agents and visual intelligence—working together as one system.',
  },
  // Static values by design (the old animated counters rendered “0+”).
  metrics: [
    {value: '313+', label: 'Projects Delivered Worldwide'},
    {value: '1.2M+', label: 'Users Engaged With Our Digital Experiences'},
    {value: 'End-to-End', label: 'Prototype-to-Production Engineering'},
    {value: 'Global', label: 'Delivery Across Private & Public Sectors'},
  ],
  ideology: {
    eyebrow: 'Our Ideology in Action',
    title: 'How We Achieve *the Big Picture*',
    intro: 'At Linchpin Global, we do not build disconnected tools. We envision the strategic outcome, empower your organization with purpose-built technology, and evaluate performance so innovation turns into lasting impact.',
    // Illustrations supplied by the client, one per step, shown in the pinned frame.
    items: [
      {title: 'Envision', image: '/media/ideology/envision.png',
        alt: 'A lightbulb drawn inside a thought bubble.',
        text: 'Strategic discovery, architecture planning, and aligning AI, visual intelligence, geospatial data, or spatial technology with your core growth goals.'},
      {title: 'Empower', image: '/media/ideology/empower.png',
        alt: 'Three colleagues carrying an oversized lightbulb together.',
        text: 'Rapid prototyping and full-scale engineering across multi-agent AI, intelligent automation, computer vision, remote-sensing analytics, interactive simulators, and proprietary global platforms.'},
      // Photo composite rather than flat art, so it keeps its own frame (see
      // scripts/cutout-ideology-images.mjs).
      {title: 'Evaluate', image: '/media/ideology/evaluate.png', framed: true,
        alt: 'A lightbulb between a thumbs-up hand and a thumbs-down hand.',
        text: 'Continuous benchmarking, user analytics, and iterative optimization post-launch.'},
    ],
  },
  solutions: {
    eyebrow: 'Core Solutions & Capabilities',
    title: 'Smart Digital Solutions *Built for Scale*',
    intro: 'From autonomous enterprise AI ecosystems to large-scale civic visualization, we build technology that bridges vision and execution.',
  },
  mindset: {
    eyebrow: 'The Linchpin Mindset',
    title: 'The Linchpin *Mindset*',
    body: 'Linchpin Global is a USA-based technology company partnering with forward-thinking organizations to connect ambitious ideas with operational reality. We combine deep engineering discipline with human-centered design—whether deploying multi-agent AI automation, extracting intelligence from imagery and remote-sensing data, launching a proprietary global real estate platform, or visualizing large-scale public infrastructure. We are not just an agency; we are your technology partner for the big picture.',
  },
  values: {
    eyebrow: 'The Value We Bring',
    title: 'Why Organizations Choose *Linchpin Global*',
    pillars: [
      {title: 'Envision With Clarity', items: [
        {title: 'Attentive Listening', text: 'We begin by deeply understanding your operational bottlenecks, audience, and long-term vision before writing a single line of code.'},
        {title: 'Strategic Creativity', text: 'Every visual, simulation, and AI workflow is designed to serve a clear strategic purpose—not novelty for its own sake.'},
        {title: 'Transparent Communication', text: 'Clear roadmaps, honest timelines, and direct collaboration at every milestone.'},
      ]},
      {title: 'Empower With Precision', items: [
        {title: 'Complete Solutions', text: 'Unified execution across AI engineering, automation, computer vision, image processing, remote sensing, 3D visualization, simulation, and product deployment under one roof.'},
        {title: 'Timely Precision', text: 'Agile sprint delivery tailored to both rapid prototypes and complex enterprise or public-sector architectures.'},
      ]},
      {title: 'Evaluate For Lasting Impact', items: [
        {title: 'Results-Driven Engineering', text: 'Every system is built around measurable KPIs—engagement, conversion, training retention, or operational hours saved.'},
        {title: 'Continuous Excellence', text: 'Ongoing testing, refinement, and optimization as your data, users, and markets evolve.'},
        {title: 'Lasting Partnerships', text: 'Dedicated post-launch support and long-term co-innovation as your technology footprint grows.'},
      ]},
    ],
  },
  faqs: [
    {question: 'What industries does Linchpin Global serve?', answer: 'We serve enterprise businesses, global real estate developers, public sector & government institutions, e-learning & education providers, healthcare organizations, hospitality, and commercial venues.'},
    {question: 'What types of AI solutions do you build?', answer: 'We specialize in full-lifecycle AI Product Development, Agentic AI, and Multi-Agent Systems—alongside practical AI Automation for business workflows, document processing, inbound/outbound AI calling, voice agents, automated campaigning, intelligent chat systems, and enterprise integrations.'},
    {question: 'What computer vision, image processing, and remote sensing solutions do you build?', answer: 'We develop visual-intelligence systems for object detection, classification, segmentation, tracking, quality inspection, change detection, mapping, and geospatial analysis using camera, drone, satellite, medical, or industrial imagery.'},
    {question: 'How do your E-Learning Simulators and Large-Scale Visualizations work?', answer: 'We create interactive 3D/VR training simulators for hands-on learning and high-precision virtual environments for large-scale real estate, infrastructure, and civic projects—accessible via web, desktop, or VR hardware.'},
    {question: 'What are your proprietary global real estate solutions?', answer: 'Beyond standard 3D renders and virtual tours, we build custom proprietary platforms that integrate interactive unit exploration, digital twin visualization, buyer analytics, and AI-powered lead engagement for global property portfolios.'},
    {question: 'Can you handle both the technology backend and the visual experience together?', answer: 'Yes. Our core strength is combining custom software, AI automation, visual intelligence, geospatial analytics, 3D/spatial visualization, and proprietary platforms into one seamless, end-to-end solution.'},
    {question: 'What is your typical project timeline?', answer: 'Rapid prototypes, interactive virtual tours, and focused AI automations can be launched in rapid sprint cycles (starting from 48–72 hours for focused assets), while large-scale simulators, proprietary platforms, and multi-agent enterprise systems follow customized milestone roadmaps.'},
    {question: 'Do you provide post-launch support and evaluation?', answer: 'Yes. Consistent with our Evaluate pillar, we offer ongoing monitoring, model tuning, updates, and technical support to ensure long-term ROI.'},
    {question: 'How do we start a project with Linchpin Global?', answer: 'Book a free consultation through our Contact page or reach us directly on WhatsApp. We will align on your goals (Envision), scope the architecture (Empower), and define success metrics (Evaluate).'},
  ],
  bottomCta: {
    title: 'Let’s Envision, Empower & Evaluate *Your Next Breakthrough.*',
    body: 'Partner with Linchpin Global to turn complex technology into your competitive advantage.',
    primary: 'Book a Free Consultation',
    secondary: 'View Case Studies',
  },
} as const;
