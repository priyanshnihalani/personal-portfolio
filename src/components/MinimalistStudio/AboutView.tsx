import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';
import {
  Code2,
  Radio,
  GraduationCap,
  Languages,
  Server,
  Database,
  Cpu,
  Layout,
  Terminal,
  GitBranch,
  Cloud,
  Sparkles,
  Check,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { StudioFooter } from './StudioFooter';

interface AboutViewProps {
  onOpenContact: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onOpenContact }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const careerRoles = [
    {
      id: 'techrover',
      monogram: 'TS',
      accent: 'bg-neutral-900 text-white dark:bg-white dark:text-black',
      company: 'Techrover Solutions',
      role: 'Software Trainee',
      period: '2025–2026',
      impact:
        'Automated financial reconciliation (3–4 mo Excel audit cut to 20–30 mins) and 16-property parking ops (~70% manpower reduction).',
    },
    {
      id: 'avadh',
      monogram: 'AW',
      accent: 'bg-neutral-200 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100',
      company: 'Avadh Web',
      role: 'Full Stack Developer Intern',
      period: '2025',
      impact:
        'Shipped a role-based publishing platform with PostgreSQL relational modeling, JWT middleware, and responsive React views.',
    },
    {
      id: 'noble',
      monogram: 'NU',
      accent: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 border border-neutral-300/70 dark:border-white/10',
      company: 'Noble University',
      role: 'Bachelor of Computer Applications (BCA)',
      period: '2022–2025',
      impact:
        'Core coursework in Data Structures, Database Management Systems, Software Engineering, and Computer Networks.',
    },
  ];

  const stackCategories = [
    {
      title: 'Frontend',
      items: [
        { name: 'React.js', icon: Layout },
        { name: 'TypeScript', icon: Code2 },
        { name: 'JavaScript (ES6+)', icon: Terminal },
        { name: 'Tailwind CSS', icon: Layers },
        { name: 'Redux Toolkit', icon: Cpu },
      ],
    },
    {
      title: 'Backend & Real-Time',
      items: [
        { name: 'Node.js', icon: Server },
        { name: 'Express.js', icon: Server },
        { name: 'Socket.IO', icon: Radio },
        { name: 'WebRTC DataChannels', icon: Radio },
        { name: 'Redis Caching & Queues', icon: Layers },
        { name: 'Puppeteer', icon: Terminal },
      ],
    },
    {
      title: 'Databases & Data Integrity',
      items: [
        { name: 'PostgreSQL', icon: Database },
        { name: 'Prisma ORM', icon: Database },
        { name: 'Atomic Transactions', icon: ShieldCheck },
        { name: 'SQL Query Tuning', icon: Check },
      ],
    },
    {
      title: 'Applied AI & Infrastructure',
      items: [
        { name: 'Groq API (LPU)', icon: Sparkles },
        { name: 'Llama 3 Schemas', icon: Cpu },
        { name: 'AWS CI/CD', icon: Cloud },
        { name: 'Docker & Git', icon: GitBranch },
      ],
    },
  ];

  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1920px] 3xl:max-w-[2400px] 4xl:max-w-[3000px] 5xl:max-w-[3400px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-28 4xl:px-36 py-8 sm:py-14 animate-editorial-fade">
      
      {/* ============================================================ */}
      {/* 1. ABOUT HEADER & EDITORIAL STATEMENT                        */}
      {/* ============================================================ */}
      <section className="mb-14 3xl:mb-20">
        <div className="flex items-center gap-2 text-xs 3xl:text-sm font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>ABOUT</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[88px] 3xl:text-[104px] 4xl:text-[124px] font-bold text-neutral-900 dark:text-white tracking-tight leading-[1.02] mb-10 font-sans">
          I&apos;m Priyansh, a full stack backend first AI engineer.
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 3xl:gap-24 items-start pt-6 border-t border-neutral-200/80 dark:border-white/[0.08]">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xl sm:text-2xl 3xl:text-3xl 4xl:text-4xl font-light text-neutral-900 dark:text-neutral-100 leading-snug">
              Bridging transactional data integrity, low-latency client pipes, and automated pipelines to eliminate manual operational drag.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-300" />
                <span>EN • GU • SD • HI</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  sound.playPop(560, 0.04);
                  onOpenContact();
                }}
                className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer font-medium"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available Immediately</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg 3xl:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
            <p>
              My work spans high-throughput systems, financial automation, real-time architectures, and GenAI. Working directly with production data lets me design platforms that eliminate manual friction — replacing 3–4 month manual auditing slogs with automated 20–30 minute pipelines.
            </p>
            <p>
              I spend a lot of time thinking about system reliability: how database locks respond, whether an atomic transaction rolls back cleanly, and how real-time WebSocket telemetry behaves under concurrent load. Clean relational schemas in PostgreSQL and low-latency pipes give me confidence.
            </p>
            <p>
              I also build systems on the side: <strong className="text-neutral-900 dark:text-white font-semibold">Sanchaya</strong> is a serverless peer-to-peer file transfer mesh over WebRTC DataChannels, and <strong className="text-neutral-900 dark:text-white font-semibold">Profiliio</strong> is an AI-powered resume parsing and ATS optimization engine accelerated with Groq LPU inference.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. TIGHTLY COMPOSED INTERACTIVE SNAPSHOT DECK                */}
      {/* ============================================================ */}
      <section className="my-16 sm:my-24">
        <div className="relative w-full max-w-2xl 3xl:max-w-3xl mx-auto py-12 px-6 sm:px-10 rounded-3xl bg-white dark:bg-[#121317] border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.45)] flex items-center justify-center overflow-hidden select-none">
          
          <div className="relative w-full h-64 sm:h-72 flex items-center justify-center">
            
            {/* Left Tilted Print: Reconciliation Audit Snapshot */}
            <div
              onMouseEnter={() => {
                sound.playPop(500, 0.03);
                setHoveredId('recon');
              }}
              onMouseLeave={() => setHoveredId(null)}
              className={`absolute left-1/2 -translate-x-[108%] -translate-y-4 w-44 sm:w-52 p-3.5 rounded-2xl bg-neutral-50 dark:bg-[#191B20] border border-neutral-200/90 dark:border-white/10 shadow-lg transform -rotate-6 transition-all duration-300 cursor-pointer ${
                hoveredId === 'recon' ? 'z-40 -translate-y-7 -rotate-2 scale-105' : 'z-10'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-2">
                <span>FINTECH CORE</span>
                <Database className="w-3 h-3 text-emerald-500" />
              </div>
              <div className="text-sm font-bold text-neutral-900 dark:text-white">
                -99% Audit Time
              </div>
              <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 leading-snug">
                3–4 mo Excel → 20–30 min PostgreSQL batch
              </div>
            </div>

            {/* Right Tilted Print: WebRTC P2P Snapshot */}
            <div
              onMouseEnter={() => {
                sound.playPop(530, 0.03);
                setHoveredId('sanchaya');
              }}
              onMouseLeave={() => setHoveredId(null)}
              className={`absolute left-1/2 translate-x-[8%] -translate-y-2 w-44 sm:w-52 p-3.5 rounded-2xl bg-neutral-50 dark:bg-[#191B20] border border-neutral-200/90 dark:border-white/10 shadow-lg transform rotate-6 transition-all duration-300 cursor-pointer ${
                hoveredId === 'sanchaya' ? 'z-40 -translate-y-5 rotate-2 scale-105' : 'z-10'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-2">
                <span>P2P MESH</span>
                <Radio className="w-3 h-3 text-cyan-500" />
              </div>
              <div className="text-sm font-bold text-neutral-900 dark:text-white">
                Sanchaya WebRTC
              </div>
              <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 leading-snug">
                Direct browser stream • $0 server storage
              </div>
            </div>

            {/* Bottom Left Print: Groq LPU Snapshot */}
            <div
              onMouseEnter={() => {
                sound.playPop(560, 0.03);
                setHoveredId('profiliio');
              }}
              onMouseLeave={() => setHoveredId(null)}
              className={`hidden sm:block absolute left-1/2 -translate-x-[96%] translate-y-20 w-48 p-3 rounded-2xl bg-white dark:bg-[#1D1F25] border border-neutral-200/90 dark:border-white/10 shadow-lg transform -rotate-3 transition-all duration-300 cursor-pointer ${
                hoveredId === 'profiliio' ? 'z-40 translate-y-16 rotate-0 scale-105' : 'z-20'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-900 dark:text-white">
                <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                <span>Profiliio AI</span>
              </div>
              <div className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 mt-0.5">
                Groq LPU • Structured ATS
              </div>
            </div>

            {/* Bottom Right Print: BCA Noble Univ */}
            <div
              onMouseEnter={() => {
                sound.playPop(590, 0.03);
                setHoveredId('bca');
              }}
              onMouseLeave={() => setHoveredId(null)}
              className={`hidden sm:block absolute left-1/2 -translate-x-[4%] translate-y-20 w-48 p-3 rounded-2xl bg-white dark:bg-[#1D1F25] border border-neutral-200/90 dark:border-white/10 shadow-lg transform rotate-3 transition-all duration-300 cursor-pointer ${
                hoveredId === 'bca' ? 'z-40 translate-y-16 rotate-0 scale-105' : 'z-20'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-900 dark:text-white">
                <GraduationCap className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-300" />
                <span>BCA Graduate</span>
              </div>
              <div className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 mt-0.5">
                Noble University • 2022–2025
              </div>
            </div>

            {/* Center Foreground Anchor Card: Architectural Identity */}
            <div
              onMouseEnter={() => {
                sound.playPop(610, 0.03);
                setHoveredId('center');
              }}
              onMouseLeave={() => setHoveredId(null)}
              className={`relative z-30 w-64 sm:w-72 p-5 rounded-2xl bg-neutral-950 text-white dark:bg-neutral-900 border border-neutral-800 dark:border-white/15 shadow-2xl transition-all duration-300 cursor-pointer ${
                hoveredId === 'center' ? 'scale-105 -translate-y-1' : ''
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-3">
                <span>SYSTEMS ARCHITECT</span>
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Live
                </span>
              </div>
              <div className="text-base font-bold tracking-tight text-white">
                Priyansh Nihalani
              </div>
              <div className="text-xs text-neutral-400 mt-0.5">
                Full Stack Backend First AI Engineer
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-neutral-400">
                <span>PostgreSQL • Redis • Groq</span>
                <span className="text-neutral-200">1+ Yr</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3 & 4. EDITORIAL CAREER & TECH STACK (NO CARD BLOAT)         */}
      {/* ============================================================ */}
      <section className="mb-24 border-t border-neutral-200/80 dark:border-white/[0.08] pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 3xl:gap-24 items-start">
          
          {/* Left Column: Career (Pure Editorial List matching reference) */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white tracking-tight mb-6">
              Career
            </h2>

            <div className="divide-y divide-neutral-200/70 dark:divide-white/[0.06]">
              {careerRoles.map((item) => (
                <div key={item.id} className="py-5 first:pt-2">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-md text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${item.accent}`}
                      >
                        {item.monogram}
                      </span>
                      <div className="min-w-0">
                        <div className="font-semibold text-neutral-900 dark:text-white text-sm sm:text-base leading-snug">
                          {item.company}
                        </div>
                        <div className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                          {item.role}
                        </div>
                      </div>
                    </div>

                    <span className="text-xs sm:text-sm font-mono text-neutral-400 dark:text-neutral-500 shrink-0 tabular-nums pt-0.5">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mt-2 pl-[38px]">
                    {item.impact}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Tech Stack (Clean Typographic List directly on canvas) */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white tracking-tight mb-6">
              Tech stack
            </h2>

            <div className="space-y-6 pt-2">
              {stackCategories.map((cat) => (
                <div key={cat.title} className="pb-5 border-b border-neutral-200/70 dark:border-white/[0.06] last:border-b-0">
                  <div className="text-xs font-mono text-neutral-400 dark:text-neutral-500 mb-3">
                    {cat.title}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                    {cat.items.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <span
                          key={tool.name}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white transition-colors"
                        >
                          <Icon className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500 shrink-0" />
                          <span>{tool.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. SHARED FOOTER & GIANT WORDMARK                            */}
      {/* ============================================================ */}
      <StudioFooter />

    </div>
  );
};
