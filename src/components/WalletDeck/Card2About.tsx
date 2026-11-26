import React from 'react';

export const Card2About: React.FC = () => {
  return (
    <div
      id="section-about"
      className="w-full max-w-5xl rounded-[28px] sm:rounded-[32px] bg-[#14141A] border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.85)] p-5 sm:p-7 lg:p-8 flex flex-col justify-between max-h-[calc(100vh-130px)] overflow-y-auto transition-all duration-300"
    >
      {/* Editorial Statement */}
      <div className="space-y-2 mb-5 max-w-4xl pt-1">
        <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-white tracking-[-0.03em] leading-snug font-sans">
          I engineer production systems that eliminate human friction, automate high-volume operations, and scale quietly.
        </h2>
        <p className="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed max-w-3xl">
          Full-stack software engineer with 1+ year of production experience delivering real-time platforms. Whether it&apos;s cutting a 4-month enterprise reconciliation down to 20 minutes, building serverless WebRTC file-sharing networks, or deploying GenAI pipelines on AWS, I care about measurable outcomes, clean schema design, and high reliability.
        </p>
      </div>

      {/* 4-Tile Bento Grid (Clean, Balanced, 100% Viewport-Fitting) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 flex-1 items-stretch">
        
        {/* Tile 1: 99% Milestone */}
        <div className="rounded-[20px] bg-[#1A1A22] border border-white/[0.06] p-4 sm:p-5 flex flex-col justify-between hover:border-white/20 transition-all shadow-md">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#34A853] font-bold block mb-1">
              PROVEN PRODUCTION METRIC
            </span>
            <div className="text-4xl sm:text-5xl font-extrabold text-white font-mono tracking-tight my-1.5">
              99%
            </div>
          </div>
          <p className="text-xs text-[#86868B] leading-relaxed mt-2">
            Operational time slashed on financial reconciliation platforms at Techrover Solutions (3-4 months manual verification cut to 20-30 minutes).
          </p>
        </div>

        {/* Tile 2: Core Stack */}
        <div className="rounded-[20px] bg-[#1A1A22] border border-white/[0.06] p-4 sm:p-5 flex flex-col justify-between hover:border-white/20 transition-all shadow-md">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#4285F4] font-bold block mb-1">
              FULL-STACK ARCHITECTURE
            </span>
            <h3 className="text-lg font-bold text-white tracking-tight my-1">
              Core Stack
            </h3>
            <div className="flex flex-wrap gap-1.5 my-2">
              {['React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'AWS'].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono bg-white/[0.06] text-white/90 border border-white/[0.08] px-2.5 py-0.5 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <p className="text-xs text-[#86868B] leading-relaxed">
            End-to-end ownership from database schema and backend APIs to polished UI components and CI/CD pipelines.
          </p>
        </div>

        {/* Tile 3: Real-Time & P2P */}
        <div className="rounded-[20px] bg-[#1A1A22] border border-white/[0.06] p-4 sm:p-5 flex flex-col justify-between hover:border-white/20 transition-all shadow-md">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#FBBC05] font-bold block mb-1">
              DISTRIBUTED SYSTEMS
            </span>
            <h3 className="text-lg font-bold text-white tracking-tight my-1">
              Real-Time & P2P
            </h3>
            <div className="flex flex-wrap gap-1.5 my-2">
              {['Socket.IO', 'WebRTC DataChannels', 'Redis Caching', 'Message Queues'].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono bg-white/[0.06] text-white/90 border border-white/[0.08] px-2.5 py-0.5 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <p className="text-xs text-[#86868B] leading-relaxed">
            Zero-server bandwidth P2P file streaming, low-latency WebSocket events, and async job queues for peak resilience.
          </p>
        </div>

        {/* Tile 4: Roots & Languages */}
        <div className="rounded-[20px] bg-[#1A1A22] border border-white/[0.06] p-4 sm:p-5 flex flex-col justify-between hover:border-white/20 transition-all shadow-md">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#EA4335] font-bold block mb-1">
              BACKGROUND & ROOTS
            </span>
            <h3 className="text-lg font-bold text-white tracking-tight my-1">
              BCA Graduate & Polyglot
            </h3>
            <p className="text-xs text-[#86868B] leading-relaxed my-1.5">
              Bachelor of Computer Applications (BCA) graduate from Noble University (Junagadh, Gujarat). Grounded in core computer science, database design, and algorithmic problem solving.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.06]">
            {['English', 'Gujarati', 'Sindhi', 'Hindi'].map((lang) => (
              <span
                key={lang}
                className="text-[11px] font-mono text-[#A1A1A6] bg-white/[0.04] px-2 py-0.5 rounded-md"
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
