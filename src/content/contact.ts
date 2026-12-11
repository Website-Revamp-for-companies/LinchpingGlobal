// Contact page content. Source: docs/WEBSITE-CONTENT-MASTER.md, section 8.

export const contactContent = {
  hero: {
    eyebrow: 'Contact Us',
    title: 'Let’s Envision Your *Big Picture Together.*',
    intro: 'Tell us what you are building—whether it is an Agentic AI system, an automated business workflow, a computer-vision or remote-sensing platform, an E-Learning Simulator, a Proprietary Real Estate platform, or a Large-Scale Visualization.',
  },
  form: {
    title: 'Request a Free *Consultation*',
    fields: {name: 'Full Name', email: 'Work Email', company: 'Company / Organization', sector: 'Organization type', interest: 'Area of Interest', brief: 'Project Brief / Goals'},
    sectors: ['Private Enterprise', 'Real Estate', 'Public Sector', 'Healthcare', 'Education'],
    submit: 'Request Free Consultation',
    // There is no form endpoint yet: submitting opens a pre-filled email to the address below.
    note: 'Your inquiry will be sent directly to our team. We will be in touch shortly.',
  },
  areas: [
    'Agentic AI & Multi-Agent Systems',
    'AI Automation [Workflows/Documents/Calling/Voice/Campaigning/Chatting]',
    'AI Product Development',
    'Computer Vision & Image Processing',
    'Remote Sensing & Geospatial AI',
    'E-Learning Simulators',
    'Large-Scale Visualization',
    'Real Estate Proprietary Solution',
    'Public Sector Solution',
  ],
  steps: [
    {title: 'Envision', text: 'We align on your goals.'},
    {title: 'Empower', text: 'We scope the architecture.'},
    {title: 'Evaluate', text: 'We define success metrics.'},
  ],
} as const;
