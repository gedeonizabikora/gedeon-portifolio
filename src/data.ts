import { ServiceItem, SkillItem, ProjectItem, TimelineItem, TestimonialItem } from './types.js';

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Web Development',
    description: 'Developing heavy-duty scalable backends, server interfaces, and resilient integrations designed to support responsive online ecosystems.',
    icon: 'Terminal'
  },
  {
    id: 's2',
    title: 'Frontend Development',
    description: 'Transforming custom wireframes into ultra-clean, pixel-perfect reactive apps utilizing state-of-the-art architectures.',
    icon: 'Cpu'
  },
  {
    id: 's3',
    title: 'Responsive Website Design',
    description: 'Designing highly fluid visual frameworks that maintain proportional precision, balance, and legible aesthetics across all form factors.',
    icon: 'Layers'
  },
  {
    id: 's4',
    title: 'UI/UX Interactive Audit',
    description: 'Refactoring existing platforms with elite micro-animations, glassmorphic accents, eye-safe dark themes, and optimized flow paths.',
    icon: 'Sparkles'
  },
  {
    id: 's5',
    title: 'Vue.js Enterprise Apps',
    description: 'Creating high-performance clients featuring pinpoint reactive bindings, modular component pipelines, and robust state management.',
    icon: 'Code'
  },
  {
    id: 's6',
    title: 'Premium Portfolio Creation',
    description: 'Sculpting high-contrast layouts, sleek typography hierarchies, and premium visual interfaces engineered for absolute professional presence.',
    icon: 'Crown'
  }
];

export const SKILLS: SkillItem[] = [
  { name: 'Vue.js & Pinia', category: 'Frontend', percentage: 95 },
  { name: 'JavaScript (ESNext)', category: 'Language', percentage: 92 },
  { name: 'HTML5 Semantic Layout', category: 'Frontend', percentage: 98 },
  { name: 'CSS3 & Tailwind CSS', category: 'Styling', percentage: 96 },
  { name: 'Node.js & Express', category: 'Backend', percentage: 88 },
  { name: 'TypeScript', category: 'Language', percentage: 90 },
  { name: 'RESTful API Engineering', category: 'Backend', percentage: 89 },
  { name: 'Git & Agile Dev', category: 'Workflow', percentage: 91 }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Vuesion - Glassmorphic HR Management Portal',
    category: 'Vue.js',
    description: 'An enterprise-grade personnel analytics dashboard styled with heavy glassmorphism, glowing telemetry cards, automated interactive lists, and custom filtering controls built with Vue 3 and Tailwind.',
    technologies: ['Vue.js', 'Vite', 'Pinia', 'Tailwind CSS', 'ChartJS'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
    demoUrl: '#',
    githubUrl: 'https://github.com/gedeonizabikora/vuesion-portal',
    featured: true
  },
  {
    id: 'p2',
    title: 'OmniChannel - High-Performance Express Storefront',
    category: 'Full Stack',
    description: 'A robust full stack ecommerce solution featuring localized database stores, secure credit pipelines, email confirmation dispatches, and an integrated real-time inventory supervisor.',
    technologies: ['Node.js', 'Express', 'SQLite', 'React', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    demoUrl: '#',
    githubUrl: 'https://github.com/gedeonizabikora/omnichannel-store',
    featured: true
  },
  {
    id: 'p3',
    title: 'SyncFlow - Real-time Collaborative Board',
    category: 'Frontend',
    description: 'A smooth interactive kanban planner utilizing responsive drag-and-drop feedback, micro-animations, fast client-side backups, and multiple filter queries.',
    technologies: ['React', 'TypeScript', 'Motion', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    demoUrl: '#',
    githubUrl: 'https://github.com/gedeonizabikora/syncflow-board'
  },
  {
    id: 'p4',
    title: 'VueMotion - Cinematic Presentation Engine',
    category: 'Vue.js',
    description: 'An award-winning presentation slide organizer powered by interactive 3D perspective transforms, custom timeline controllers, and smooth canvas render hooks.',
    technologies: ['Vue.js', 'Vite', 'Three.js', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1541462608141-2ff580ee0e66?q=80&w=600&auto=format&fit=crop',
    demoUrl: '#',
    githubUrl: 'https://github.com/gedeonizabikora/vuemotion-engine'
  },
  {
    id: 'p5',
    title: 'EchoStream - Audio Processing REST Service',
    category: 'Backend',
    description: 'A secured, high-throughput microservice that transcribes complex audio files, processes metadata, and manages backup payloads inside self-contained Docker pipelines.',
    technologies: ['Node.js', 'Express', 'JWT', 'FFmpeg', 'Docker'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop',
    demoUrl: '#',
    githubUrl: 'https://github.com/gedeonizabikora/echostream-service'
  },
  {
    id: 'p6',
    title: 'Neptune - Quantum Cyber-Defense Client',
    category: 'Frontend',
    description: 'A high-contrast interactive cybersecurity interface with circular defense metrics, simulated intrusion warnings, visual timeline logging, and smooth layout triggers.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop',
    demoUrl: '#',
    githubUrl: 'https://github.com/gedeonizabikora/neptune-defense'
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 't1',
    type: 'experience',
    title: 'Lead Full Stack & Vue.js Developer',
    institution: 'Apex Technologies',
    period: '2024 - Present',
    description: 'Headed frontend re-architecture of the core enterprise dashboard from a legacy framework into a sleek, component-driven Vue 3 stack.',
    highlights: [
      'Boosted client-side interaction performance by an average of 42%',
      'Spearheaded transition to modular Tailwind systems, eliminating 15,000+ lines of redundant CSS',
      'Engineered localized backup pipelines and state managers handling 5M+ monthly actions'
    ]
  },
  {
    id: 't2',
    type: 'experience',
    title: 'Senior Frontend Developer',
    institution: 'WebSculpt Studio',
    period: '2022 - 2024',
    description: 'Designed highly polished portfolio layouts, brand platforms, and high-fidelity custom animations for elite international clients.',
    highlights: [
      'Delivered 20+ custom responsive platforms with perfect lighthouse metrics (98+ performance)',
      'Mentored 4 junior developers in reactive JavaScript practices and CSS layout optimization'
    ]
  },
  {
    id: 't3',
    type: 'education',
    title: 'Full Stack Web Engineering Certification',
    institution: 'Elite Tech Institute',
    period: '2021 - 2022',
    description: 'Immersive industry training specializing in high-throughput node servers, modern styling patterns, database schema architecture, and interactive client structures.'
  },
  {
    id: 't4',
    type: 'education',
    title: 'Bachelor of Software Engineering',
    institution: 'Global Science Academy',
    period: '2017 - 2021',
    description: 'Rigorous academic foundations covering algorithmic performance, state-machine analysis, interactive data visualization theory, and clean code paradigms.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test1',
    name: 'Marcus Vance',
    role: 'Chief Technical Director',
    company: 'AlphaMetrics Inc.',
    content: 'Gedeon is an absolute marvel. He rebuilt our entire reactive web application in Vue 3 and Tailwind inside our tight timeline, resulting in pristine execution, eye-catching glassmorphic visual patterns, and stellar response speeds. His backend database integrations are highly secure and elegant.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop',
    rating: 5
  },
  {
    id: 'test2',
    name: 'Elena Rostova',
    role: 'Lead UI/UX Designer',
    company: 'Zenith Studio',
    content: 'We contracted Gedeon to implement our high-concept motion system. His vanilla JavaScript animation loops, micro-interaction hover counters, and attention to typographic fluid grids surpassed all standard engineering values. His portfolio code is a masterpiece of craftsmanship.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop',
    rating: 5
  },
  {
    id: 'test3',
    name: 'Tariq Al-Fayed',
    role: 'Founder & CEO',
    company: 'Novus Retail',
    content: 'Our engagement metrics skyrocketed after implementing Gedeon\'s custom-crafted customer portal. The fluid responsive dashboard and interactive analytics tools he integrated allowed us to track actions seamlessly. Gedeon is a world-class professional developer.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    rating: 5
  }
];
