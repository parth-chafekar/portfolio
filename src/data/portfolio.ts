export type ShadingMode = 'lit' | 'greybox' | 'wireframe';

export type StorySceneId = 'spark' | 'craft' | 'production' | 'recognition';

export type CompetitionSceneId = 'magic_cgi' | 'maac_24fps' | 'maac_mcl' | 'maac_100h';

export interface StoryChapter {
  id: StorySceneId;
  number: string;
  eyebrow: string;
  title: string;
  shadingLabel: string;
  text: string[];
  highlights: string[];
}

export interface ArtStationItem {
  id: string;
  title: string;
  tag: string;
  url: string;
  thumbnail: string;
  wireframe?: string;
  wireframeLabel?: string;
}

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  shadingMode: ShadingMode;
  summary: string;
  tools: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  category: 'Studio & Game' | 'Competitions & Film' | 'Freelance';
  timeframe: string;
  highlight?: string;
  summary: string;
  tags: string[];
  link?: {
    label: string;
    url: string;
  };
}

export interface EducationItem {
  step: string;
  degree: string;
  institution: string;
  detail: string;
  unlocked: string[];
}

export interface AwardItem {
  id: CompetitionSceneId;
  title: string;
  badge: string;
  actionLabel: string;
  whatParthDid: string;
  description: string;
  mediaType: 'render' | 'video' | 'sprint';
  mediaTitle: string;
  mediaImage?: string;
  link?: string;
}

export const PROFILE = {
  name: 'Parth Pankaj Chafekar',
  shortName: 'Parth Chafekar',
  handle: 'curious5d',
  role: '3D Game & Environment Artist',
  tagline: 'Game-ready environments, clean topology, and optimized real-time props.',
  location: 'Vasai (West), Mumbai, India',
  phone: '+91 9372707950',
  email: 'parth.chafekar.2005@gmail.com',
  artstation: 'https://www.artstation.com/curious5d',
  vfxReel: 'https://tinyurl.com/curious5dvfx',
  languages: ['English', 'Hindi', 'Marathi'],
  interests: ['Video Games', 'Art & Craft', "Rubik's Cube", 'Exploring New Techniques'],
  softSkills: ['Dedication', 'Persistence', 'Teamwork', 'Leadership', 'Organized Planning'],
};

export const ARTSTATION_WORKS: ArtStationItem[] = [
  {
    id: 'mud-survivor-art',
    title: 'Mud Survivor',
    tag: 'Game Project',
    url: 'https://www.artstation.com/artwork/lEVb15',
    thumbnail:
      'https://cdnb.artstation.com/p/assets/images/images/100/828/021/large/curious-5d-render-0119.webp?1784191279',
    wireframe:
      'https://cdnb.artstation.com/p/assets/images/images/100/828/139/large/curious-5d-wireframe.webp?1784191786',
    wireframeLabel: 'Wireframe',
  },
  {
    id: 'sea-of-thieves-24fps',
    title: 'Sea of Thieves · 24 FPS Ship Environment',
    tag: 'MAAC 24 FPS',
    url: 'https://www.artstation.com/artwork/V2XRbX',
    thumbnail:
      'https://cdnb.artstation.com/p/assets/images/images/093/053/231/large/curious-5d-24-fps-final.jpg?1774451261',
    wireframe:
      'https://cdnb.artstation.com/p/assets/images/images/093/053/233/large/curious-5d-ship-wireframe.webp?1761456486',
    wireframeLabel: 'Ship Wireframe',
  },
  {
    id: 'valorant-gun',
    title: 'Valorant Gun 3D Model',
    tag: 'Weapon Prop',
    url: 'https://www.artstation.com/artwork/vbLwnO',
    thumbnail:
      'https://cdna.artstation.com/p/assets/images/images/097/528/350/large/curious-5d-gun-2.webp?1774448866',
    wireframe:
      'https://cdna.artstation.com/p/assets/images/images/097/528/712/large/curious-5d-test.webp?1774444983',
    wireframeLabel: 'Breakdown',
  },
  {
    id: 'ice-cream-van',
    title: 'Ice Cream Van',
    tag: 'Vehicle / Prop',
    url: 'https://www.artstation.com/artwork/Gvrqd3',
    thumbnail:
      'https://cdna.artstation.com/p/assets/images/images/097/533/820/large/curious-5d-ice-van.webp?1774455601',
    wireframe:
      'https://cdna.artstation.com/p/assets/images/images/097/533/746/large/curious-5d-adsx.webp?1774455244',
    wireframeLabel: 'Detail Pass',
  },
  {
    id: 'motel-street',
    title: 'Abandoned Street Section · Motel & Super Market',
    tag: 'Environment Art',
    url: 'https://www.artstation.com/artwork/Z00wbN',
    thumbnail:
      'https://cdna.artstation.com/p/assets/images/images/103/697/896/large/parth-chafekar-render.jpg?1793461050',
    wireframe:
      'https://cdna.artstation.com/p/assets/images/images/103/697/902/large/parth-chafekar-motel-wireframe.jpg?1793460316',
    wireframeLabel: 'Motel Wireframe',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'spark',
    number: '01',
    eyebrow: 'Chapter 01 · The Spark',
    title: 'Playing games made me ask how worlds are built.',
    shadingLabel: 'Scene: Gamer Desk & Controller',
    text: [
      'When I was young, I used to play a lot of video games. Instead of only playing through levels, I started wondering how those worlds, props, and lighting moods were actually created.',
      'That curiosity pulled me into 3D game art — and I quickly discovered my love for Environment Art.',
    ],
    highlights: ['Curiosity-driven', 'Video Games & Craft', "Rubik's Cube Problem Solving"],
  },
  {
    id: 'craft',
    number: '02',
    eyebrow: 'Chapter 02 · Foundations & Craft',
    title: 'Mastering form, topology, trim sheets & pen-tablet workflows.',
    shadingLabel: 'Scene: Greybox & Wireframe Study',
    text: [
      'After completing my 10th at St. Aloysius English High School (70%) and 12th at Thomas Baptista Junior College (65%), I pursued the Advanced Program in Game Design and Integration (APGDI) at MAAC.',
      'I focused on becoming a stronger Environment Artist — learning fast grey blockouts, thorough reference analysis and planning, clean topology, LODs, trim sheets, and full PBR texturing using a graphics display pen tablet.',
    ],
    highlights: ['MAAC APGDI', 'Fast Grey Blockouts', 'Pen Tablet & Reference Analysis'],
  },
  {
    id: 'production',
    number: '03',
    eyebrow: 'Chapter 03 · Real Productions',
    title: 'Solving real bottlenecks in studios, games & freelance work.',
    shadingLabel: 'Scene: Lit Environment & Props',
    text: [
      'I put my pipeline into practice across studio and game projects. At Intestellar Design Studio (5 months), I built game-ready assets with clean topology and optimized UVs, cutting revision cycles through better upfront blocking.',
      'As a voluntary 3D Modelling & Texturing Artist on Rakhandar Game, I built a complete room environment and filled it with optimized low-poly props. On Mud Survivor, I tackled tough production problems head-on, alongside freelance prop commissions.',
    ],
    highlights: ['Intestellar Design Studio', 'Rakhandar Game', 'Mud Survivor & Freelance'],
  },
  {
    id: 'recognition',
    number: '04',
    eyebrow: 'Chapter 04 · Leadership & Recognition',
    title: 'Delivering under pressure with organized planning.',
    shadingLabel: 'Scene: Trophy & Competition Stage',
    text: [
      'Across many team projects and high-pressure competitions, I have consistently submitted polished work on time — taking on leadership and organized planning when deadlines were tight.',
      'This earned 1st Prize in The Magic of CGI (1-week VFX short film), alongside competing in MAAC 24 FPS (National 3D Environment), MAAC MCL (30s 3D CGI), and the MAAC 100 Hours Challenge.',
    ],
    highlights: ['1st Prize · Magic of CGI', 'MAAC 24 FPS National', 'Team Leadership & On-Time Delivery'],
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'blockout',
    step: '01',
    title: 'Reference & Fast Greybox',
    shadingMode: 'greybox',
    summary:
      'Dissecting real-world references and locking scale, silhouette, and composition in fast grey blockouts.',
    tools: ['Maya', 'Blender', 'UE5'],
  },
  {
    id: 'modeling',
    step: '02',
    title: 'High / Low Poly & LODs',
    shadingMode: 'wireframe',
    summary:
      'Clean edge flow, engine-friendly low-poly meshes, sculpted high-poly detail, and LODs.',
    tools: ['Maya', '3ds Max', 'ZBrush'],
  },
  {
    id: 'uvs',
    step: '03',
    title: 'UVs & Trim Sheets',
    shadingMode: 'wireframe',
    summary:
      'Consistent texel density across modular kits using reusable trim sheets and tightly packed UVs.',
    tools: ['Maya', '3ds Max', 'Blender'],
  },
  {
    id: 'texturing',
    step: '04',
    title: 'PBR Texturing',
    shadingMode: 'lit',
    summary:
      'Pen-tablet surface wear, roughness variation, and performance-friendly channel-packed textures.',
    tools: ['Substance 3D Painter', 'Photoshop'],
  },
  {
    id: 'engine',
    step: '05',
    title: 'UE5 / Unity Render',
    shadingMode: 'lit',
    summary:
      'Engine assembly, lighting passes, collision, and presentation-ready camera framing.',
    tools: ['Unreal Engine 5', 'Unity'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'intestellar',
    title: 'Intestellar Design Studio',
    role: '3D Modelling & Texturing Artist',
    category: 'Studio & Game',
    timeframe: '5 Months',
    highlight: 'Production Studio',
    summary:
      'Built game-ready assets with clean topology and optimized UVs, cutting revision cycles through stronger reference analysis and upfront greyboxing.',
    tags: ['Game-Ready Assets', 'Clean Topology', 'UV Optimization'],
  },
  {
    id: 'rakhandar',
    title: 'Rakhandar Game',
    role: 'Voluntary 3D Modelling & Texturing Artist',
    category: 'Studio & Game',
    timeframe: 'Game Production',
    highlight: 'Room & Props',
    summary:
      'Created a complete room environment filled with custom low-poly props engineered for clean topology and real-time engine performance.',
    tags: ['Environment Art', 'Low-Poly Props', 'Full Pipeline'],
  },
  {
    id: 'mud-survivor',
    title: 'Mud Survivor',
    role: '3D Artist & Problem Solver',
    category: 'Studio & Game',
    timeframe: 'Project',
    summary:
      'Hands-on production project where I solved modeling, optimization, and asset-integration challenges to carry it to completion.',
    tags: ['Problem Solving', '3D Assets', 'Production'],
    link: {
      label: 'View on ArtStation',
      url: 'https://www.artstation.com/artwork/lEVb15',
    },
  },
  {
    id: 'freelance-props',
    title: 'Freelance Prop Commissions',
    role: 'Freelance 3D Prop Artist',
    category: 'Freelance',
    timeframe: 'Freelance',
    summary:
      'Modeled and textured bespoke game-ready props from client reference sheets with clean bakes, PBR materials, and on-time delivery.',
    tags: ['Freelance', 'Prop Modeling', 'PBR Texturing'],
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'magic_cgi',
    title: 'The Magic of CGI — 1st Prize',
    badge: '1st Place · 1 Week',
    actionLabel: 'Toy Artist filming & compositing 3D CGI into live footage',
    whatParthDid:
      'Shot real-life footage, modeled & integrated 3D CGI elements, composited, and delivered a polished VFX short film in just 7 days.',
    description:
      'Won 1st Prize for a VFX short film combining 3D CGI with real-life footage under a strict one-week deadline.',
    mediaType: 'video',
    mediaTitle: 'VFX Short Film · 1-Week Live-Action + 3D CGI',
    link: 'https://tinyurl.com/curious5dvfx',
  },
  {
    id: 'maac_24fps',
    title: 'MAAC 24 FPS — National Event',
    badge: '3D Environment',
    actionLabel: 'Toy Artist rigging & lighting the 3D Ship Environment',
    whatParthDid:
      'Designed, modeled, textured, and optimized a detailed Ship Environment (Sea of Thieves inspired) for national-level 3D presentation.',
    description:
      'Competed at the national level in the 3D category with an optimized, presentation-ready Ship Environment.',
    mediaType: 'render',
    mediaTitle: 'Final Ship Environment Render (ArtStation)',
    mediaImage:
      'https://cdnb.artstation.com/p/assets/images/images/093/053/231/large/curious-5d-24-fps-final.jpg?1774451261',
    link: 'https://www.artstation.com/artwork/V2XRbX',
  },
  {
    id: 'maac_mcl',
    title: 'MAAC MCL — 3D Category',
    badge: '30s CGI Video',
    actionLabel: 'Toy Artist directing a 30-second CGI sequence on a studio rig',
    whatParthDid:
      'Executed modeling, animation staging, lighting, and rendering for a complete 30-second 3D CGI competition piece on schedule.',
    description:
      'Produced a complete 30-second 3D CGI video within the official competition window.',
    mediaType: 'video',
    mediaTitle: '30-Second 3D CGI Competition Video',
    link: 'https://tinyurl.com/curious5dvfx',
  },
  {
    id: 'maac_100h',
    title: 'MAAC 100 Hours Challenge',
    badge: '100h Sprint',
    actionLabel: 'Toy Artist racing the 100-hour clock to finish an esports film',
    whatParthDid:
      'Managed the entire production pipeline—from story to final render—for an esports player’s rags-to-riches short film in 100 hours.',
    description:
      'Completed a full short film from start to finish within a strict 100-hour deadline under extreme time pressure.',
    mediaType: 'sprint',
    mediaTitle: '100-Hour Full Short Film Production',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    step: '01 · SSC (10th Pass)',
    degree: 'Secondary School Certificate — 70%',
    institution: 'St. Aloysius English High School',
    detail: 'Built early curiosity in art, craft, and how video games work.',
    unlocked: ['Visual Curiosity', 'Art & Craft', "Rubik's Cube Logic"],
  },
  {
    step: '02 · HSC (12th Pass)',
    degree: 'Higher Secondary Certificate — 65%',
    institution: 'Thomas Baptista Junior College',
    detail: 'Strengthened discipline and decided to pursue 3D game art seriously.',
    unlocked: ['Structured Planning', 'Reference Study', '3D Foundations'],
  },
  {
    step: '03 · APGDI',
    degree: 'Advanced Program in Game Design & Integration',
    institution: 'MAAC (Maya Academy of Advanced Cinematics)',
    detail: 'Mastered the full game art pipeline, environment art, and real-time engines.',
    unlocked: ['Maya / 3ds Max / ZBrush', 'Substance 3D Painter', 'Unreal Engine 5 & Unity'],
  },
];

export const SKILL_GROUPS = [
  {
    title: '3D Modeling & Sculpting',
    items: ['Autodesk Maya', '3ds Max', 'ZBrush', 'Blender'],
  },
  {
    title: 'Texturing & 2D',
    items: ['Adobe Substance 3D Painter', 'Adobe Photoshop', 'Graphics / Display Pen Tablet'],
  },
  {
    title: 'Game Engines & Post',
    items: ['Unreal Engine 5', 'Unity', 'After Effects', 'Premiere Pro'],
  },
  {
    title: 'Core Craft & Pipeline',
    items: [
      'Environment Art',
      'Fast Grey Blockouts',
      'Reference Analysis',
      'High & Low Poly Modeling',
      'UVs & Trim Sheets',
      'LODs & Optimization',
      'Clean Topology',
    ],
  },
];
