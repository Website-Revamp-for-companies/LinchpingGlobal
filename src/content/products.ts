// Proprietary products. Sources, and nothing beyond them:
//  - the December 2026 product brief: SIMQO (Simulation + Quality Operations) is a proprietary
//    Linchpin Global product; an immersive 3D industrial simulation and VR-based training
//    solution with pharmaceutical manufacturing as its flagship industry application;
//  - Linchpin Global's own SIMQO film, "VR Training for Pharmaceutical Manufacturing | SIMQO 3D
//    Simulation" (YouTube oq4yDEmn1TY), frame map in migration/VR-CLIP-FRAME-ANALYSIS.md and
//    migration/evidence/vr-clip-frames/. Captions, steps and LMS screens quoted below are
//    read off that film.
// Deliberately NOT used: the film's third-party statistics (PwC study), the case-study cards
// naming other organisations, and the regulatory panel — they are not SIMQO results, clients or
// certifications. No outcome figures are claimed. See migration/SIMQO-PRODUCT.md.

export const SIMQO_VIDEO_ID = 'oq4yDEmn1TY';

export const simqo = {
  id: 'simqo',
  name: 'SIMQO',
  expansion: 'Simulation + Quality Operations',
  route: '/products/simqo/',
  tagline: 'Practice. Prove. Progress.',
  summary: 'An immersive 3D industrial simulation and VR training solution developed by Linchpin Global, with pharmaceutical manufacturing as its flagship application.',
  poster: {
    src: '/media/simqo/simqo-film-1280.jpg', webp: '/media/simqo/simqo-film-1280.webp',
    small: '/media/simqo/simqo-film-640.jpg', smallWebp: '/media/simqo/simqo-film-640.webp',
    width: 1280, height: 720,
    alt: 'SIMQO, Practice. Prove. Progress.: a trainee in a cleanroom gown and VR headset works a bioreactor through holographic procedure panels, titled Pharma Training in VR.',
  },
  // Footage from the same film, already cut for the site (no SIMQO watermark; see the frame analysis).
  heroMedia: {
    src: '/media/training/vr-headset-session.mp4', poster: '/media/training/vr-headset-session.jpg',
    alt: 'From the SIMQO film: a learner in a VR headset, then the in-headset view of gowning, the hallway to the granulation room and the mixing cycle, ending with real cleanroom operators.',
  },
  hero: {
    eyebrow: 'Proprietary Product · SIMQO',
    title: 'SIMQO: Simulation + *Quality Operations.*',
    intro: 'SIMQO is Linchpin Global’s own immersive 3D industrial simulation and VR training solution. Learners rehearse critical manufacturing procedures inside a virtual plant, starting with pharmaceutical manufacturing, before they ever step onto the production floor.',
  },
  introduction: {
    eyebrow: 'Product Introduction',
    title: 'Precision is not optional. *Practice should not be either.*',
    body: [
      'In regulated manufacturing, the procedure is the product. SIMQO brings those procedures into a fully interactive 3D environment where a learner, headset on and controllers in hand, carries them out step by step: entering the cleanroom, gowning, moving to the right room and operating the equipment.',
      'Every step is guided, every action is checked, and every session ends with a saved result, so training managers can see who has practised what and where people need more support.',
    ],
  },
  // Framed from the film's own captions ("Precision is not optional", "Critical procedures",
  // "Learn safely", "Build confidence"); general, not quantified.
  challenges: {
    eyebrow: 'Industrial Training Challenges',
    title: 'Why critical procedures are *hard to train for.*',
    items: [
      {icon: 'factory', title: 'Live lines are not classrooms', text: 'Practising on real equipment means taking production time, materials and cleanroom access away from operations.'},
      {icon: 'health', title: 'Mistakes are costly', text: 'A missed gowning step or a wrong sequence at a control panel in a controlled environment can compromise a batch.'},
      {icon: 'book', title: 'Procedures live on paper', text: 'Written SOPs explain a sequence, but they do not let a new operator rehearse it with their own hands.'},
      {icon: 'chart', title: 'Readiness is hard to see', text: 'Without a record of each practice session, it is difficult to know who is ready and where the skill gaps are.'},
    ],
  },
  capabilities: {
    eyebrow: 'Immersive Simulation',
    title: 'A virtual plant you can *walk into.*',
    intro: 'What the SIMQO film shows a learner doing inside the simulation.',
    items: [
      {label: 'Immersive 3D environments', text: 'Cleanroom corridors, airlocks, gowning rooms and process rooms modelled as interactive 3D spaces.'},
      {label: 'VR headset & hand controllers', text: 'Learners pick up, select and operate with tracked controllers, so the procedure is performed, not just watched.'},
      {label: 'Step-by-step guidance', text: 'On-screen prompts walk through each task, for example “Load the IBC” at the RMG touch panel, then “Start mixing”.'},
      {label: 'Instant feedback & scoring', text: 'Correct actions are acknowledged as they happen (+10) and each module closes with “Training complete” and a saved score.'},
      {label: 'Safety prompts', text: 'Prompts flag hazardous moments, such as “Please stand clear” while the lifter positions the IBC.'},
      {label: 'Learn safely, build confidence', text: 'Repeat a procedure as often as needed, with no risk to people, product or equipment.'},
    ],
  },
  pharma: {
    eyebrow: 'Flagship Application',
    title: 'Pharmaceutical *manufacturing.*',
    intro: 'SIMQO’s flagship module follows an operator through a pharmaceutical production sequence, as shown in the film.',
    steps: [
      {title: 'Enter the cleanroom', text: 'Airlock entry and hand washing before the controlled area.'},
      {title: 'Gown correctly', text: 'Garments and shoe covers in sequence, confirmed with “Gowning complete”.'},
      {title: 'Move to the granulation room', text: 'Follow the hallway to the right process room.'},
      {title: 'Load the IBC', text: 'Select “Load IBC” at the RMG touch panel and stand clear while the lifter loads the RMG.'},
      {title: 'Start mixing', text: 'Run the mixing cycle from the touch panel and wait for it to finish.'},
      {title: 'Training complete', text: 'The session ends and the learner’s score is saved.'},
    ],
  },
  evaluation: {
    eyebrow: 'Learning & Competency Evaluation',
    title: 'From practice to *proof of progress.*',
    intro: 'Behind the headset, a learning dashboard turns each session into a record a training team can act on.',
    items: [
      {key: 'Assign', text: 'Give learners the modules they need.'},
      {key: 'Assess', text: 'Review completed sessions and scores.'},
      {key: 'Track progress', text: 'Follow each learner across modules over time.'},
      {key: 'Skill gaps', text: 'See where individuals or teams need more practice.'},
      {key: 'AI support', text: 'AI assistance built into the learning dashboard.'},
    ],
  },
  methodology: {
    eyebrow: 'Our Methodology',
    title: 'Envision. Empower. *Evaluate.*',
    items: [
      {key: 'Envision', title: 'Map the procedure', text: 'We start from the real process: the critical steps, the common errors and what competent performance looks like.'},
      {key: 'Empower', title: 'Practise it in simulation', text: 'Learners carry the procedure out in an immersive 3D/VR environment, guided step by step until it becomes second nature.'},
      {key: 'Evaluate', title: 'Prove the progress', text: 'Scores, completions and skill gaps are captured for every session, so readiness is visible rather than assumed.'},
    ],
  },
  video: {
    eyebrow: 'Case-Study Video',
    title: 'See SIMQO *in action.*',
    intro: 'VR training for pharmaceutical manufacturing: the SIMQO 3D simulation, from cleanroom entry to the learning dashboard.',
    label: 'Play the SIMQO case-study video: VR Training for Pharmaceutical Manufacturing',
    title_attr: 'VR Training for Pharmaceutical Manufacturing | SIMQO 3D Simulation',
  },
  demo: {
    title: 'See SIMQO *with your own procedures.*',
    body: 'Book a demo and we will walk you through the simulation and the learning dashboard, and how a module could be built around your process.',
    cta: 'Request a Demo',
    href: '/contact-us/#contact',
  },
} as const;

export const productsContent = {
  hero: {
    eyebrow: 'Products',
    title: 'Proprietary products, built by *Linchpin Global.*',
    intro: 'Alongside the systems we engineer for clients, we build and own products of our own. Each one is shaped by the same ideology: envision the problem, empower people with technology, evaluate the result.',
  },
  items: [simqo],
} as const;
