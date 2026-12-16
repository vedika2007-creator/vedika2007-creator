export interface RepoAuditItem {
  name: string;
  url: string;
  liveUrl?: string;
  category: 'Full-Stack' | 'Frontend MVP' | 'Desktop App' | 'AI Research' | 'Early Prototype' | 'Campus Web' | 'Omitted';
  status: 'Featured · Live Demo' | 'Featured · Complete' | 'Featured · Research Stage' | 'Featured · Early Scaffold' | 'Community Showcase' | 'Not Featured';
  summary: string;
  stack: string[];
  bannerAsset?: string;
}

export interface SvgAssetItem {
  id: string;
  filename: string;
  path: string;
  dimensions: string;
  role: string;
}

export const FEATURED_PROJECTS: RepoAuditItem[] = [
  {
    name: 'TalentForge',
    url: 'https://github.com/vedika2007-creator/TalentForge',
    liveUrl: 'https://talent-forge-theta.vercel.app',
    category: 'Full-Stack',
    status: 'Featured · Live Demo',
    summary:
      'Dual-portal talent discovery and career development platform connecting student skills and verified certificates with organization and recruiter opportunities, complete with JWT/bcrypt auth and admin analytics.',
    stack: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'SQLite'],
    bannerAsset: '/assets/project-talentforge.svg',
  },
  {
    name: 'TaskFlow-ActionIQ',
    url: 'https://github.com/vedika2007-creator/TaskFlow-ActionIQ',
    liveUrl: 'https://taskflow-sigma-hazel.vercel.app',
    category: 'Full-Stack',
    status: 'Featured · Live Demo',
    summary:
      'Full-stack task management application featuring Firebase & Google sign-in, categorized workflows, completion tracking, administrative routes, and an Express REST API tested with Jest and Supertest.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Firebase'],
    bannerAsset: '/assets/project-taskflow.svg',
  },
  {
    name: 'WebsterAI-AICareerGuide',
    url: 'https://github.com/vedika2007-creator/WebsterAI-AICareerGuide',
    category: 'Frontend MVP',
    status: 'Featured · Complete',
    summary:
      'Multi-page student career guidance MVP built as Team Lead & Main Developer to unify internship prediction, CV feedback, personalized learning roadmaps, eligibility checks, and deadline tracking.',
    stack: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
    bannerAsset: '/assets/project-websterai.svg',
  },
  {
    name: 'ShopKartPro',
    url: 'https://github.com/vedika2007-creator/ShopKartPro',
    category: 'Desktop App',
    status: 'Featured · Complete',
    summary:
      'Multithreaded Java Swing desktop e-commerce simulation implementing abstract class inheritance across product categories, dynamic JTable UI, background stock-sync and payment threads, and custom exceptions.',
    stack: ['Java', 'Java Swing', 'OOP', 'Multithreading'],
    bannerAsset: '/assets/project-shopkart.svg',
  },
  {
    name: 'Micro-Expression-Analysis-and-Emotion-Prediction',
    url: 'https://github.com/vedika2007-creator/Micro-Expression-Analysis-and-Emotion-Prediction',
    category: 'AI Research',
    status: 'Featured · Research Stage',
    summary:
      'Academic computer-vision research project studying subtle facial muscle movements across CASME, CASME II, SAMM, SMIC, and MMEW datasets toward a custom dataset and deep learning pipeline.',
    stack: ['Python', 'PyTorch', 'TensorFlow', 'OpenCV', 'MediaPipe'],
    bannerAsset: '/assets/project-microexpression.svg',
  },
  {
    name: 'AtherGrid-Climate-Twin',
    url: 'https://github.com/vedika2007-creator/AtherGrid-Climate-Twin',
    category: 'Early Prototype',
    status: 'Featured · Early Scaffold',
    summary:
      'Early-stage concept and frontend interface for visualizing regional heatwave, flood, and rainfall modules across India. Backend and Python prediction scripts remain scaffolded.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    bannerAsset: '/assets/project-athergrid.svg',
  },
];

export const REPOSITORY_AUDIT: RepoAuditItem[] = [
  ...FEATURED_PROJECTS,
  {
    name: 'GDG-WORKSHOP-LANDING-PAGE',
    url: 'https://github.com/vedika2007-creator/GDG-WORKSHOP-LANDING-PAGE',
    category: 'Campus Web',
    status: 'Community Showcase',
    summary: 'Responsive workshop series landing page built for GDG On Campus PCE with countdown, timeline, FAQ, and modal previews.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    name: 'Alegria-2026',
    url: 'https://github.com/vedika2007-creator/Alegria-2026',
    category: 'Campus Web',
    status: 'Community Showcase',
    summary: 'Web showcase for Pillai Group of Institutions’ intercollegiate festival Alegria 2026 built with React and TypeScript.',
    stack: ['React', 'TypeScript', 'Vite'],
  },
  {
    name: 'vedika2007-creator',
    url: 'https://github.com/vedika2007-creator/vedika2007-creator',
    category: 'Campus Web',
    status: 'Community Showcase',
    summary: 'Profile README repository containing automated GitHub contribution snake workflow (.github/workflows/snake.yml) and foundational C programs.',
    stack: ['Markdown', 'SVG', 'C', 'GitHub Actions'],
  },
  {
    name: 'Trial-Website',
    url: 'https://github.com/vedika2007-creator/Trial-Website',
    liveUrl: 'https://vedika2007-creator.github.io/Trial-Website/',
    category: 'Omitted',
    status: 'Not Featured',
    summary: 'Personal interactive surprise web experiment deployed via GitHub Pages; omitted from featured engineering cards.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    name: 'Birthday-Website',
    url: 'https://github.com/vedika2007-creator/Birthday-Website',
    category: 'Omitted',
    status: 'Not Featured',
    summary: 'Personal celebratory web experiment with local Java server file; omitted from featured engineering cards.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Java'],
  },
  {
    name: 'DynamicGraphSSLProjects',
    url: 'https://github.com/vedika2007-creator/DynamicGraphSSLProjects',
    category: 'Omitted',
    status: 'Not Featured',
    summary: 'Empty placeholder repository (25-byte README only); excluded to avoid unverified claims.',
    stack: ['None'],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    items: 'Python · Java · TypeScript · JavaScript · C · SQL',
  },
  {
    title: 'Frontend Development',
    items: 'React · Vite · Tailwind CSS · HTML5 · CSS3',
  },
  {
    title: 'Backend Development',
    items: 'FastAPI · Node.js · Express.js · REST APIs · PyJWT & bcrypt',
  },
  {
    title: 'Databases',
    items: 'Firebase Cloud Firestore · SQLite · Relational SQL Schemas',
  },
  {
    title: 'AI & Machine Learning',
    items: 'Computer Vision Research · PyTorch · TensorFlow · OpenCV · MediaPipe · NumPy',
  },
  {
    title: 'Developer Tools',
    items: 'Git · GitHub · VS Code · Firebase Auth · Jest · Supertest · Vercel',
  },
];

export const SVG_ASSETS: SvgAssetItem[] = [
  {
    id: 'hero',
    filename: 'vedika-hero.svg',
    path: 'assets/vedika-hero.svg',
    dimensions: '1200 × 400',
    role: 'Primary Animated Profile Hero',
  },
  {
    id: 'footer',
    filename: 'vedika-footer.svg',
    path: 'assets/vedika-footer.svg',
    dimensions: '1200 × 160',
    role: 'Minimal Animated Closing Footer',
  },
  {
    id: 'divider',
    filename: 'section-divider.svg',
    path: 'assets/section-divider.svg',
    dimensions: '1200 × 24',
    role: 'Icy-Blue Section Divider',
  },
  {
    id: 'talentforge',
    filename: 'project-talentforge.svg',
    path: 'assets/project-talentforge.svg',
    dimensions: '560 × 130',
    role: 'TalentForge Card Header',
  },
  {
    id: 'taskflow',
    filename: 'project-taskflow.svg',
    path: 'assets/project-taskflow.svg',
    dimensions: '560 × 130',
    role: 'TaskFlow-ActionIQ Card Header',
  },
  {
    id: 'websterai',
    filename: 'project-websterai.svg',
    path: 'assets/project-websterai.svg',
    dimensions: '560 × 130',
    role: 'WebsterAI Card Header',
  },
  {
    id: 'shopkart',
    filename: 'project-shopkart.svg',
    path: 'assets/project-shopkart.svg',
    dimensions: '560 × 130',
    role: 'ShopKartPro Card Header',
  },
  {
    id: 'microexpression',
    filename: 'project-microexpression.svg',
    path: 'assets/project-microexpression.svg',
    dimensions: '560 × 130',
    role: 'Micro-Expression AI Card Header',
  },
  {
    id: 'athergrid',
    filename: 'project-athergrid.svg',
    path: 'assets/project-athergrid.svg',
    dimensions: '560 × 130',
    role: 'AtherGrid Card Header',
  },
];
