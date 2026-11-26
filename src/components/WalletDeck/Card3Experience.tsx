import React from 'react';

export const Card3Experience: React.FC = () => {
  return (
    <div
      id="section-experience"
      className="w-full max-w-5xl rounded-[28px] sm:rounded-[32px] bg-[#181820] border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.85)] p-5 sm:p-7 lg:p-8 flex flex-col justify-between max-h-[calc(100vh-130px)] overflow-y-auto transition-all duration-300"
    >
      {/* Main Headline */}
      <div className="space-y-2 mb-5 pt-1">
        <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-white tracking-[-0.03em] leading-tight font-sans">
          Production Systems & High-Scale Deliveries.
        </h2>
        <p className="text-xs sm:text-sm text-[#86868B] max-w-2xl leading-relaxed">
          Proven history of architecting automated platforms that eliminate manual operations and save enterprise engineering hours.
        </p>
      </div>

      {/* Apple-Style Clean Ledger (100% Viewport-Fitting) */}
      <div className="space-y-4 flex-1">
        
        {/* Company 1: Techrover Solutions */}
        <div className="rounded-[20px] bg-[#1F1F2A] border border-white/[0.06] p-5 sm:p-6 space-y-4 shadow-md">
          {/* Meta Header */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 border-b border-white/[0.06] pb-3">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Techrover Solutions
              </h3>
              <p className="text-xs text-[#A1A1A6] mt-0.5 font-medium">
                Full-Stack Software Engineer (Trainee)
              </p>
            </div>
            <div className="text-xs font-mono text-[#86868B]">
              Sep 2025 – Aug 2026 • Junagadh, Gujarat
            </div>
          </div>

          {/* 4 Big Typographic Statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            {/* Stat 1 */}
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                99%
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#34A853]">
                FASTER RECONCILIATION
              </div>
              <p className="text-[11px] text-[#86868B] leading-relaxed">
                Replaced 3–4 month manual verification with 20-minute automated platform (team&apos;s system of record).
              </p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                70%
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#4285F4]">
                MANPOWER REDUCED
              </div>
              <p className="text-[11px] text-[#86868B] leading-relaxed">
                Automated digital payment parking system across 16 hotel properties, removing cash risks.
              </p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                $7/mo
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#FBBC05]">
                SAVED PER USER
              </div>
              <p className="text-[11px] text-[#86868B] leading-relaxed">
                In-house training platform; automated certificates and offer letters with Puppeteer.
              </p>
            </div>

            {/* Stat 4 */}
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                &lt;50ms
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#EA4335]">
                REAL-TIME DASHBOARDS
              </div>
              <p className="text-[11px] text-[#86868B] leading-relaxed">
                Live operational metrics using Socket.IO, Redis caching, and async job queues.
              </p>
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
            {['React.js', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Redis', 'Puppeteer', 'Message Queues'].map((t) => (
              <span
                key={t}
                className="text-[11px] font-mono bg-white/[0.05] text-white/80 border border-white/[0.08] px-2.5 py-0.5 rounded-full font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Company 2: Avadh Web */}
        <div className="rounded-[20px] bg-[#1F1F2A] border border-white/[0.06] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Avadh Web
              </h3>
              <span className="text-xs text-[#A1A1A6]">• Full Stack Developer Intern</span>
            </div>
            <p className="text-xs text-[#86868B] mt-1 max-w-2xl leading-relaxed">
              Engineered and shipped a full-stack blogging engine with structured PostgreSQL storage, role-based authentication, and responsive client-side routing.
            </p>
          </div>
          <div className="text-xs font-mono text-[#86868B] shrink-0">
            Feb 2025 – Apr 2025 • Junagadh
          </div>
        </div>

      </div>
    </div>
  );
};
