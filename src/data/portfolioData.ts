export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  impactMetric: string;
  description: string;
  stack: string[];
  accentColor: string;
  heroHeadline: string;
  shaderParams: {
    noiseScale: number;
    ridgeFreq: number;
    viscosity: number;
    rimTint: [number, number, number];
  };
  flowNodes: string[];
  architectureNotes: string[];
}

export interface CareerEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: 'work' | 'education';
  summary: string;
  highlights: string[];
}

export interface TechColumn {
  category: string;
  items: string[];
}

export const HERO_BIO =
  'Backend First AI Engineer specializing in high-throughput real-time architectures, GenAI pipelines, and resilient distributed systems. Open for full-time & contract roles.';

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'reconciliation-platform',
    index: '01',
    title: 'Reconciliation Platform',
    subtitle: 'Techrover Solutions • Financial Core',
    impactMetric: '-99% Time',
    description:
      'Slashed manual Excel audits from 3–4 months to 20–30 minutes; serves as the team’s system of record with deterministic ledger matching and atomic transaction guarantees.',
    stack: ['PostgreSQL', 'Redis', 'React'],
    accentColor: '#388E9C',
    heroHeadline: 'BACKEND FIRST',
    shaderParams: {
      noiseScale: 1.45,
      ridgeFreq: 26.0,
      viscosity: 0.85,
      rimTint: [0.22, 0.56, 0.61], // #388E9C
    },
    flowNodes: ['Excel Ledgers', 'Redis Queue', 'Hash Matcher', 'PostgreSQL ACID'],
    architectureNotes: [
      'Streamed multi-sheet financial ledgers into indexed PostgreSQL tables using atomic batch transactions.',
      'Redis-backed job queues and deterministic hash-matching eliminated manual reconciliation bottlenecks.',
      'Serves as the single source of truth for finance operations with full audit trail traceability.',
    ],
  },
  {
    id: 'profiliio',
    index: '02',
    title: 'Profiliio',
    subtitle: 'Production App • GenAI Pipelines',
    impactMetric: 'ATS Optimized',
    description:
      'Real-time AI resume platform powered by Llama-3 structured schema extraction on Groq LPU inference with zero-latency dynamic template switching.',
    stack: ['Groq API', 'React', 'AWS CI/CD'],
    accentColor: '#8C8A6D',
    heroHeadline: 'AI ENGINEER',
    shaderParams: {
      noiseScale: 1.75,
      ridgeFreq: 32.0,
      viscosity: 0.72,
      rimTint: [0.55, 0.54, 0.43], // #8C8A6D
    },
    flowNodes: ['Raw Input', 'Groq LPU (Llama 3)', 'Typed JSON AST', 'Dynamic ATS View'],
    architectureNotes: [
      'Deterministic JSON schema extraction via Llama 3 on Groq LPU for sub-second resume parsing.',
      'Decoupled AST-like content model enabling instant layout & ATS-compliant template switching.',
      'Automated build, test, and zero-downtime deployment pipeline on AWS CI/CD.',
    ],
  },
  {
    id: 'sanchaya',
    index: '03',
    title: 'Sanchaya',
    subtitle: 'Distributed Systems • P2P Pipe',
    impactMetric: '$0 Bandwidth',
    description:
      'Direct browser-to-browser chunked RTCDataChannel file streaming with ephemeral STUN/TURN signaling—zero server payload storage and zero relay bandwidth cost.',
    stack: ['WebRTC', 'Socket.IO', 'Node.js'],
    accentColor: '#D97324',
    heroHeadline: 'PRIYANSH NIHALANI',
    shaderParams: {
      noiseScale: 1.6,
      ridgeFreq: 29.0,
      viscosity: 0.92,
      rimTint: [0.85, 0.45, 0.14], // #D97324
    },
    flowNodes: ['Peer A', 'Socket.IO Signaling', 'STUN / TURN ICE', 'RTCDataChannel'],
    architectureNotes: [
      'Backpressure-aware chunked binary streaming over WebRTC RTCDataChannel.',
      'Lightweight Socket.IO signaling plane for SDP offer/answer and ICE candidate negotiation.',
      'End-to-end encrypted peer transfer bypassing centralized object storage.',
    ],
  },
  {
    id: 'smart-parking',
    index: '04',
    title: 'Smart Parking System',
    subtitle: 'Techrover Solutions • 16 Properties',
    impactMetric: '-70% Manpower',
    description:
      'Online reservations, digital payment and QR validation replacing physical cash booths, paired with live slot telemetry across 16 commercial properties.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Socket.IO'],
    accentColor: '#388E9C',
    heroHeadline: 'BACKEND FIRST',
    shaderParams: {
      noiseScale: 1.35,
      ridgeFreq: 24.0,
      viscosity: 0.88,
      rimTint: [0.22, 0.56, 0.61],
    },
    flowNodes: ['QR / Payment', 'Express API', 'PostgreSQL Lock', 'Socket.IO Telemetry'],
    architectureNotes: [
      'Multi-property PostgreSQL concurrency control preventing double-booked parking bays.',
      'Real-time Socket.IO telemetry broadcasting gate and slot occupancy updates.',
      'Cryptographic QR pass verification and automated digital settlement.',
    ],
  },
];

export const ADDITIONAL_BUILD = {
  title: 'In-House Training Platform',
  subtitle: 'Techrover Solutions • Internal Automation',
  impactMetric: 'Saved $7/user/mo',
  description:
    'Automated employee offer letters and training certificates via headless Puppeteer PDF pipelines, eliminating recurring third-party SaaS licensing costs.',
  stack: ['Puppeteer', 'Node.js', 'Express'],
};

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    id: 'techrover',
    organization: 'Techrover Solutions',
    role: 'Software Trainee',
    period: 'Sep 2025 – Aug 2026',
    type: 'work',
    summary:
      'Architected the Automated Financial Reconciliation Platform (-99% audit time), 16-Property Parking Management System (-70% manpower), and Puppeteer-automated In-House Training Platform.',
    highlights: [
      'Automated Financial Reconciliation Platform (-99% audit time)',
      '16-Property Smart Parking System (-70% manpower)',
      'Puppeteer-automated In-House Training Platform ($7/user/mo saved)',
    ],
  },
  {
    id: 'avadh-web',
    organization: 'Avadh Web',
    role: 'Full Stack Developer Intern',
    period: 'Feb 2025 – Apr 2025',
    type: 'work',
    summary:
      'Built an end-to-end publishing platform with RBAC (Admin, Author, Reader), relational PostgreSQL schema design, JWT auth middleware, and responsive React views.',
    highlights: [
      'Role-Based Access Control (Admin, Author, Reader)',
      'Relational PostgreSQL schema & JWT authentication middleware',
      'Responsive React editorial and reader interfaces',
    ],
  },
  {
    id: 'noble-university',
    organization: 'Noble University',
    role: 'Bachelor of Computer Applications (BCA)',
    period: 'June 2022 – June 2025',
    type: 'education',
    summary:
      'Core focus: Data Structures & Algorithms, Database Management Systems, Software Engineering, and Computer Networks.',
    highlights: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Software Engineering & Computer Networks',
    ],
  },
];

export const TECH_ARCHITECTURE: TechColumn[] = [
  {
    category: 'Frontend',
    items: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Redux Toolkit'],
  },
  {
    category: 'Backend & Real-Time',
    items: [
      'Node.js',
      'Express.js',
      'Socket.IO',
      'WebRTC DataChannels',
      'Redis Caching & Queues',
      'Puppeteer',
    ],
  },
  {
    category: 'Databases & Integrity',
    items: ['PostgreSQL', 'Prisma ORM', 'Atomic Transactions', 'SQL Query Tuning'],
  },
  {
    category: 'Applied AI & Infra',
    items: ['Groq API (LPU)', 'Llama 3 Schemas', 'AWS CI/CD', 'Docker & Git'],
  },
];

export const CONTACT_INFO = {
  name: 'Priyansh Nihalani',
  title: 'Backend First AI Engineer',
  availability: 'Available Immediately • Open for Full-Time & Contract Roles',
  experience: '1+ Year Experience',
  languages: 'EN • GU • SD • HI',
  email: 'priyansh.nihalani@gmail.com',
  github: 'https://github.com/priyanshnihalani',
  linkedin: 'https://www.linkedin.com/in/priyansh-nihalani/',
};
