import React, { useEffect } from 'react';
import { sound } from '../../utils/soundEngine';

interface ExperienceSlidePageProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab?: (tab: 'work' | 'about' | 'contact' | 'resume') => void;
}

export const ExperienceSlidePage: React.FC<ExperienceSlidePageProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
}) => {
  // Listen for Escape key to close the slide-in page
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        sound.playPop(420, 0.05);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const techroverTech = [
    'React.js',
    'Node.js',
    'PostgreSQL',
    'Socket.IO',
    'Redis',
    'Puppeteer',
    'Message Queues',
  ];

  const avadhTech = [
    'React.js',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'REST APIs',
    'JWT Auth',
  ];

  return (
    <div
      className={`fixed inset-0 z-30 bg-[#050505] text-white overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pb-32 ${
        isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Background ambient lighting vignette */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-blue-500/10 via-emerald-500/5 to-transparent blur-[140px] pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 py-10 sm:py-16 space-y-10 sm:space-y-14">
        
        {/* HEADER */}
        <div className="space-y-2 select-none">
          {/* Headline: "Production Systems & High-Scale Deliveries." (36px bold white) */}
          <h1 className="text-white text-3xl sm:text-[36px] font-bold tracking-[-0.03em] leading-tight font-sans">
            Production Systems & High-Scale Deliveries.
          </h1>

          {/* Subtitle: "Proven history of architecting automated platforms that eliminate manual operations." */}
          <p className="text-sm sm:text-[16px] text-[#86868B] leading-relaxed font-normal">
            Proven history of architecting automated platforms that eliminate manual operations.
          </p>
        </div>

        {/* ========================================================== */}
        {/* 2. COMPANY 1: TECHROVER SOLUTIONS (Large Open Card)        */}
        {/* ========================================================== */}
        <div className="bg-[#0F0F11] border border-white/[0.06] rounded-[24px] p-6 sm:p-9 shadow-2xl space-y-8">
          
          {/* Top Meta Row */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/[0.06] pb-5">
            <div>
              <h2 className="text-xl sm:text-[24px] font-bold text-white tracking-tight">
                Techrover Solutions
              </h2>
              <p className="text-[15px] text-[#A1A1A6] font-medium mt-0.5">
                Full-Stack Software Engineer (Trainee)
              </p>
            </div>

            <div className="text-xs sm:text-[14px] font-mono text-[#6E6E73]">
              Sep 2025 – Aug 2026 • Junagadh, Gujarat
            </div>
          </div>

          {/* The Metric Stats Strip: Clean 4-column row (NO borders/boxes around them) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            
            {/* Column 1: 99% Reconciliation */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-[40px] font-bold text-white font-mono tracking-tight leading-none">
                99%
              </div>
              <div className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#34A853]">
                FASTER RECONCILIATION
              </div>
              <p className="text-[13px] text-[#86868B] leading-relaxed">
                Replaced 3–4 month manual verification with 20-minute automated platform (team&apos;s system of record).
              </p>
            </div>

            {/* Column 2: 70% Manpower Cut */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-[40px] font-bold text-white font-mono tracking-tight leading-none">
                70%
              </div>
              <div className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#4285F4]">
                MANPOWER REDUCED
              </div>
              <p className="text-[13px] text-[#86868B] leading-relaxed">
                Automated digital payment parking system across 16 hotel properties, removing cash risk.
              </p>
            </div>

            {/* Column 3: $7/mo Savings Per User */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-[40px] font-bold text-white font-mono tracking-tight leading-none">
                $7/mo
              </div>
              <div className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#FBBC05]">
                SAVINGS PER USER
              </div>
              <p className="text-[13px] text-[#86868B] leading-relaxed">
                Built in-house training platform; automated certificates and offer letters with Puppeteer.
              </p>
            </div>

            {/* Column 4: <50ms Real-Time Dashboards */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-[40px] font-bold text-white font-mono tracking-tight leading-none">
                &lt;50ms
              </div>
              <div className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#EA4335]">
                REAL-TIME DASHBOARDS
              </div>
              <p className="text-[13px] text-[#86868B] leading-relaxed">
                Live operational metrics using Socket.IO, Redis caching, and async queues.
              </p>
            </div>

          </div>

          {/* Bottom Divider & Tech Pills */}
          <div className="border-t border-white/[0.06] pt-6 flex flex-wrap gap-2 items-center">
            {techroverTech.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono bg-white/[0.04] text-white/80 border border-white/[0.08] px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

        </div>

        {/* ========================================================== */}
        {/* 3. COMPANY 2: AVADH WEB (Refined Secondary Card)           */}
        {/* ========================================================== */}
        <div className="bg-[#0F0F11] border border-white/[0.06] rounded-[20px] p-6 sm:p-8 shadow-xl space-y-4">
          
          {/* Top Meta Row */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 border-b border-white/[0.06] pb-4">
            <div className="flex items-baseline gap-3 flex-wrap">
              <h2 className="text-lg sm:text-[20px] font-bold text-white tracking-tight">
                Avadh Web
              </h2>
              <span className="text-xs sm:text-[14px] text-[#A1A1A6] font-medium">
                Full Stack Developer Intern
              </span>
            </div>

            <div className="text-xs sm:text-[13px] font-mono text-[#6E6E73]">
              Feb 2025 – Apr 2025 • Junagadh, Gujarat
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-[14px] text-[#A1A1A6] leading-relaxed">
            Shipped a full-stack content publishing engine end-to-end with complete CRUD workflows, role-based auth, and structured PostgreSQL storage.
          </p>

          {/* Bottom Tech Pills */}
          <div className="pt-2 flex flex-wrap gap-2 items-center">
            {avadhTech.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono bg-white/[0.04] text-white/80 border border-white/[0.08] px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
