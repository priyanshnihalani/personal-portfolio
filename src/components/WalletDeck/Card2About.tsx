import React from 'react';

export const Card2About: React.FC = () => {
  return (
    <div
      id="section-about"
      style={{ top: '110px' }}
      className="sticky z-20 w-full rounded-[28px] sm:rounded-[32px] bg-[#14141A] border border-white/[0.08] shadow-[0_-25px_50px_rgba(0,0,0,0.85)] p-6 sm:p-10 mb-24 transition-transform duration-300 min-h-[82vh] flex flex-col justify-between"
    >
      {/* 40px Top Header Tab Area (Remains visible when Card 3 stacks over it) */}
      <div className="h-10 flex items-center justify-between border-b border-white/[0.06] pb-3 mb-6 select-none">
        <span className="text-xs font-mono uppercase tracking-widest text-[#6E6E73] font-semibold">
          02 / PHILOSOPHY & CRAFT
        </span>
        <span className="text-[11px] font-mono text-[#86868B] hidden sm:inline">
          ENGINEERING DNA & IMPACT
        </span>
      </div>

      {/* Editorial Statement */}
      <div className="space-y-4 mb-8 max-w-4xl">
        <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white tracking-[-0.03em] leading-[1.2] font-sans">
          I engineer production systems that eliminate human friction, automate high-volume operations, and scale quietly.
        </h2>
        <p className="text-sm sm:text-base text-[#A1A1A6] leading-relaxed max-w-3xl">
          Full-stack software engineer with 1+ year of experience delivering real-time platforms. Whether it&apos;s cutting a 4-month enterprise financial reconciliation down to 20 minutes, building serverless WebRTC file-sharing networks, or deploying GenAI pipelines on AWS, I care about measurable outcomes, clean schema design, and seamless user experiences.
        </p>
      </div>

      {/* 4-Tile Bento Grid (Clean, Spacious, No nested box clutter) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 flex-1 items-stretch">
        
        {/* Tile 1: 99% Milestone */}
        <div className="rounded-[22px] bg-[#1A1A22] border border-white/[0.06] p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-all shadow-lg">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#34A853] font-bold block mb-1">
              PROVEN PRODUCTION METRIC
            </span>
            <div className="text-5xl sm:text-6xl font-extrabold text-white font-mono tracking-tight my-2">
              99%
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] leading-relaxed mt-3">
            Operational time slashed on financial reconciliation platforms at Techrover Solutions (3-4 months manual verification cut to 20-30 minutes).
          </p>
        </div>

        {/* Tile 2: Core Stack */}
        <div className="rounded-[22px] bg-[#1A1A22] border border-white/[0.06] p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-all shadow-lg">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#4285F4] font-bold block mb-1">
              FULL-STACK ARCHITECTURE
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight my-2">
              Core Stack
            </h3>
            <div className="flex flex-wrap gap-2 my-3">
              {['React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'AWS'].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono bg-white/[0.06] text-white/90 border border-white/[0.08] px-3 py-1 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] leading-relaxed">
            End-to-end ownership from database schema and backend APIs to polished UI components and CI/CD pipelines.
          </p>
        </div>

        {/* Tile 3: Real-Time & P2P */}
        <div className="rounded-[22px] bg-[#1A1A22] border border-white/[0.06] p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-all shadow-lg">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#FBBC05] font-bold block mb-1">
              DISTRIBUTED SYSTEMS
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight my-2">
              Real-Time & P2P
            </h3>
            <div className="flex flex-wrap gap-2 my-3">
              {['Socket.IO', 'WebRTC DataChannels', 'Redis Caching', 'Message Queues'].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono bg-white/[0.06] text-white/90 border border-white/[0.08] px-3 py-1 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] leading-relaxed">
            Zero-server bandwidth P2P file streaming, low-latency WebSocket events, and async job queues for peak resilience.
          </p>
        </div>

        {/* Tile 4: Roots & Languages */}
        <div className="rounded-[22px] bg-[#1A1A22] border border-white/[0.06] p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-all shadow-lg">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#EA4335] font-bold block mb-1">
              BACKGROUND & ROOTS
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight my-2">
              BCA Graduate & Polyglot
            </h3>
            <p className="text-xs sm:text-sm text-[#86868B] leading-relaxed my-2">
              Bachelor of Computer Applications (BCA) graduate from Noble University (Junagadh, Gujarat). Grounded in core computer science, database design, and algorithmic problem solving.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
            {['English', 'Gujarati', 'Sindhi', 'Hindi'].map((lang) => (
              <span
                key={lang}
                className="text-xs font-mono text-[#A1A1A6] bg-white/[0.04] px-2.5 py-0.5 rounded-md"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
