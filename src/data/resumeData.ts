import { ResumeData } from '../types/portfolio';

export const RESUME_DATA: ResumeData = {
  name: "Priyansh Nihalani",
  role: "Full-Stack Software Engineer",
  contact: {
    email: "priyansh.nihalani@gmail.com",
    phone: "+91 7041958565",
    location: "Bantva, Gujarat, India",
    linkedin: "https://www.linkedin.com/in/priyanshnihalani",
    github: "https://github.com/priyanshnihalani"
  },
  summary: "Full-stack Software Engineer with 1+ year of experience delivering production-grade systems that automate high-volume operations. Experienced in building real-time architectures (Socket.IO, Redis, WebRTC), GenAI-enhanced apps (Groq API, AWS CI/CD), and high-scale operational platforms with 99%+ time savings.",
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Noble University",
    location: "Junagadh, Gujarat",
    period: "June 2022 – June 2025",
    details: "Focus on Computer Science fundamentals, software engineering, database systems, and object-oriented programming."
  },
  spokenLanguages: [
    { language: "English", proficiency: "Professional Working Proficiency", flagEmoji: "🌐", nativeScript: "English" },
    { language: "Gujarati", proficiency: "Native / Bilingual", flagEmoji: "🇮🇳", nativeScript: "ગુજરાતી" },
    { language: "Sindhi", proficiency: "Native / Heritage", flagEmoji: "🦚", nativeScript: "سنڌي / सिन्धी" },
    { language: "Hindi", proficiency: "Full Professional Fluency", flagEmoji: "🇮🇳", nativeScript: "हिन्दी" }
  ],
  metrics: [
    {
      id: "recon-time",
      stat: "99% Faster",
      label: "Financial Reconciliation",
      subtext: "From 3–4 Months to 20–30 Minutes",
      detail: "Designed and shipped an end-to-end Reconciliation Management Platform, slashing manual accounting verification time across millions of transaction entries.",
      iconName: "Zap",
      color: "green",
      progressFrom: 1,
      progressTo: 99
    },
    {
      id: "manpower-cut",
      stat: "70% Cut",
      label: "Operational Manpower",
      subtext: "Across 16 Hotel Properties",
      detail: "Engineered an automated online Parking Management System eliminating physical booth bottlenecks and streamlining multi-tenant vehicular check-ins.",
      iconName: "Users",
      color: "blue",
      progressFrom: 0,
      progressTo: 70
    },
    {
      id: "license-savings",
      stat: "$7/user/mo",
      label: "SaaS Cost Reduction",
      subtext: "Automated Document Delivery",
      detail: "Architected an in-house Training Management Platform replacing recurring third-party SaaS licenses, automating certificate & offer-letter PDF generation via Puppeteer.",
      iconName: "DollarSign",
      color: "yellow",
      progressFrom: 0,
      progressTo: 100
    }
  ],
  experience: [
    {
      company: "Techrover Solutions",
      role: "Software Trainee",
      period: "Sep 2025 – Aug 2026",
      location: "Junagadh, Gujarat",
      current: true,
      type: "Full-Time Trainee",
      summary: "Architected and delivered mission-critical enterprise platforms automating financial audits, hospitality logistics, and high-frequency real-time event telemetry.",
      keyWins: [
        {
          title: "Reconciliation Management Platform (System of Record)",
          description: "Engineered an automated reconciliation pipeline processing multi-format financial ledgers. Eliminated human errors and cut verification cycles from 3–4 months down to 20–30 minutes (99% reduction).",
          impact: "99% verification time cut",
          badgeColor: "green"
        },
        {
          title: "16-Property Parking Management Platform",
          description: "Built multi-tenant parking reservation and enforcement system with real-time slot telemetry, decreasing manpower requirements by ~70% across 16 hotel properties.",
          impact: "~70% manpower reduction",
          badgeColor: "blue"
        },
        {
          title: "In-House Training & Certificate Engine",
          description: "Architected training operations platform automating employee offer-letters, onboarding workflows, and verification certificates via headless Puppeteer.",
          impact: "$7/user/month saved in licensing",
          badgeColor: "yellow"
        },
        {
          title: "Real-Time Operational Telemetry & Shared React Library",
          description: "Built high-throughput operational dashboards using Socket.IO, PostgreSQL REST APIs, and authored a reusable shared React component library. Integrated Redis caching and background message queues for heavy asynchronous workloads.",
          impact: "Sub-50ms dashboard latency",
          badgeColor: "red"
        }
      ],
      techStack: ["Node.js", "Express.js", "PostgreSQL", "Socket.IO", "Redis", "React.js", "Puppeteer", "Tailwind CSS", "REST APIs"]
    },
    {
      company: "Avadh Web",
      role: "Full Stack Developer Intern",
      period: "Feb 2025 – Apr 2025",
      location: "Junagadh, Gujarat",
      current: false,
      type: "Internship",
      summary: "Developed scalable full-stack web applications, role-based access control modules, and clean responsive user interfaces.",
      keyWins: [
        {
          title: "Full-Stack Publishing & Content Engine",
          description: "Shipped an end-to-end blogging platform with complete CRUD lifecycle, robust role-based authentication (RBAC for Admins, Authors, and Readers), and relational PostgreSQL schema modeling.",
          impact: "Production release with full RBAC",
          badgeColor: "blue"
        },
        {
          title: "Responsive React UI & Secure REST API Layer",
          description: "Engineered responsive client views using modern React state management, combined with structured Express.js middleware for authentication, request sanitation, and error handling.",
          impact: "100% Mobile & Desktop parity",
          badgeColor: "green"
        }
      ],
      techStack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "JWT Authentication", "Tailwind CSS", "REST APIs"]
    }
  ],
  projects: [
    {
      id: "profiliio",
      title: "Profiliio — AI-Powered Resume Builder",
      tagline: "GenAI-driven career optimization with real-time ATS scoring & live preview",
      period: "Jul 2026",
      category: "ai",
      accentColor: "blue",
      metrics: "Hours → Minutes Resume Creation Time",
      description: "A production-ready intelligent resume platform that analyzes candidate experience, aligns skills with target job descriptions using Groq API LLM acceleration, and renders pixel-perfect PDF exports with dynamic template swapping.",
      highlights: [
        "Groq API ultra-fast LLM inference for live ATS keyword gap analysis and bullet point enhancement",
        "Dynamic layout engine switching between ATS-compliant and modern creative templates without data re-entry",
        "Automated CI/CD pipeline deployed on AWS infrastructure with PostgreSQL & Prisma ORM",
        "Interactive live preview engine with sub-second recalculation of keyword match percentages"
      ],
      techStack: ["React.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma", "AWS CI/CD", "Groq API", "Tailwind CSS"],
      liveUrl: "https://profiliio-demo.vercel.app",
      githubUrl: "https://github.com/priyanshnihalani/profiliio-ai-resume"
    },
    {
      id: "sanchaya",
      title: "Sanchaya — Peer-to-Peer File Sharing Platform",
      tagline: "Serverless WebRTC direct data channels with chunked flow control & QR pairing",
      period: "Apr 2025",
      category: "webrtc",
      accentColor: "green",
      metrics: "0 Server Storage Cost | Unlimited P2P Bandwidth",
      description: "A decentralized peer-to-peer file transfer engine built on WebRTC DataChannels and Socket.IO signaling, enabling encrypted device-to-device transfers without passing payload bytes through intermediary servers.",
      highlights: [
        "Direct browser-to-browser WebRTC DataChannels bypassing cloud storage hosting fees",
        "Adaptive chunked flow control and backpressure management preventing memory overflow on large multi-GB transfers",
        "STUN/TURN NAT traversal with instant QR-code room pairing for cross-device mobile-to-laptop syncing",
        "Live transfer telemetry showing chunk-level CRC checksum verification and real-time bandwidth meters"
      ],
      techStack: ["WebRTC DataChannels", "Socket.IO", "STUN/TURN", "Node.js", "React.js", "Tailwind CSS", "Web Crypto API"],
      liveUrl: "https://sanchaya-p2p.vercel.app",
      githubUrl: "https://github.com/priyanshnihalani/sanchaya-p2p-transfer"
    }
  ],
  skillGroups: [
    {
      category: "Languages & Core",
      icon: "Code2",
      description: "Core languages powering browser runtimes and server logic",
      color: "yellow",
      skills: [
        { name: "JavaScript (ES6+)", highlight: true },
        { name: "TypeScript", highlight: true },
        { name: "HTML5", highlight: false },
        { name: "CSS3", highlight: false }
      ]
    },
    {
      category: "Frontend Development",
      icon: "Layout",
      description: "Delivering responsive, accessible, 60fps user experiences",
      color: "blue",
      skills: [
        { name: "React.js", highlight: true },
        { name: "Redux Toolkit", highlight: true },
        { name: "Tailwind CSS", highlight: true },
        { name: "Responsive UI", highlight: false },
        { name: "Component Libraries", highlight: false }
      ]
    },
    {
      category: "Backend & Real-Time",
      icon: "Server",
      description: "High-throughput APIs, messaging layers, and event streaming",
      color: "green",
      skills: [
        { name: "Node.js", highlight: true },
        { name: "Express.js", highlight: true },
        { name: "Socket.IO (Real-time)", highlight: true },
        { name: "WebRTC DataChannels", highlight: true },
        { name: "Redis (Cache & Queues)", highlight: true },
        { name: "PostgreSQL & Prisma", highlight: true },
        { name: "REST APIs", highlight: false },
        { name: "Puppeteer (Automation)", highlight: true }
      ]
    },
    {
      category: "Infra, Cloud & GenAI",
      icon: "Cloud",
      description: "Deployments, tooling, CI/CD, and generative models",
      color: "red",
      skills: [
        { name: "AWS", highlight: true },
        { name: "Groq API / GenAI", highlight: true },
        { name: "CI/CD Pipelines", highlight: true },
        { name: "Git & GitHub", highlight: false },
        { name: "Postman", highlight: false }
      ]
    },
    {
      category: "Engineering Practices",
      icon: "ShieldCheck",
      description: "Scalable design patterns, security, and operational reliability",
      color: "blue",
      skills: [
        { name: "Database Design", highlight: true },
        { name: "Role-Based Auth (RBAC)", highlight: true },
        { name: "Software Architecture", highlight: true },
        { name: "Debugging & Troubleshooting", highlight: false },
        { name: "Performance Optimization", highlight: false }
      ]
    }
  ]
};
