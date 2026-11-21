import React from 'react';
import { sound } from '../../utils/soundEngine';
import { Sparkles, Radio, Zap, ArrowUpRight } from 'lucide-react';

export const Card1Work: React.FC = () => {
  return (
    <div
      id="section-work"
      style={{ top: '70px' }}
      className="sticky z-10 w-full rounded-[28px] sm:rounded-[32px] bg-[#111115] border border-white/[0.08] shadow-[0_-25px_50px_rgba(0,0,0,0.85)] p-6 sm:p-10 mb-24 transition-transform duration-300 min-h-[82vh] flex flex-col justify-between"
    >
      {/* 40px Top Header Tab Area (Remains visible when Card 2 stacks over it) */}
      <div className="h-10 flex items-center justify-between border-b border-white/[0.06] pb-3 mb-6 select-none">
        <span className="text-xs font-mono uppercase tracking-widest text-[#6E6E73] font-semibold">
          01 / FLAGSHIP WORK
        </span>
        <span className="text-[11px] font-mono text-[#86868B] hidden sm:inline">
          3 SYSTEMS DELIVERED
        </span>
      </div>

      {/* Main Headline */}
      <div className="space-y-3 mb-8">
        <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white tracking-[-0.03em] leading-tight font-sans">
          Systems Engineered from Ground Zero.
        </h2>
        <p className="text-sm sm:text-base text-[#86868B] max-w-2xl leading-relaxed">
          High-throughput distributed architectures, zero-server peer-to-peer data pipes, and AI-accelerated engines that run in production.
        </p>
      </div>

      {/* 3 Product Showcase Cards (Clean Grid Row) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 flex-1 items-stretch">
        
        {/* Product 1: Profiliio */}
        <div 
          onClick={() => sound.playPop(520, 0.04)}
          className="rounded-[22px] bg-[#17171D] border border-white/[0.06] p-6 flex flex-col justify-between hover:border-white/20 transition-all group cursor-pointer shadow-lg"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-[10px] font-mono text-purple-300">
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span>AI Resume Engine</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-emerald-400">
                98% ATS
              </span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-purple-300 transition-colors">
              Profiliio
            </h3>
            <p className="text-xs sm:text-sm text-[#86868B] mt-2.5 leading-relaxed">
              AI-powered resume optimization engine with real-time ATS scoring, automatic section alignment, and instant markdown parsing.
            </p>
          </div>

          <div className="pt-6">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {['React', 'TypeScript', 'Groq API', 'PostgreSQL'].map((t) => (
                <span
                  key={t}
                  className="text-[10px] font-mono bg-white/[0.04] text-white/80 border border-white/[0.08] px-2.5 py-0.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-[#6E6E73] font-mono pt-2 border-t border-white/[0.06]">
              <span>Production App</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>

        {/* Product 2: Sanchaya */}
        <div 
          onClick={() => sound.playPop(540, 0.04)}
          className="rounded-[22px] bg-[#17171D] border border-white/[0.06] p-6 flex flex-col justify-between hover:border-white/20 transition-all group cursor-pointer shadow-lg"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-mono text-blue-300">
                <Radio className="w-3 h-3 text-blue-400" />
                <span>Zero Server Cost</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-blue-400">
                P2P Mesh
              </span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
              Sanchaya
            </h3>
            <p className="text-xs sm:text-sm text-[#86868B] mt-2.5 leading-relaxed">
              Serverless peer-to-peer file transfer over WebRTC DataChannels with chunked flow control, direct browser streaming, and zero cloud storage bills.
            </p>
          </div>

          <div className="pt-6">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {['WebRTC', 'Socket.IO', 'Node.js', 'STUN/TURN'].map((t) => (
                <span
                  key={t}
                  className="text-[10px] font-mono bg-white/[0.04] text-white/80 border border-white/[0.08] px-2.5 py-0.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-[#6E6E73] font-mono pt-2 border-t border-white/[0.06]">
              <span>Distributed Architecture</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>

        {/* Product 3: Reconciliation Platform */}
        <div 
          onClick={() => sound.playPop(560, 0.04)}
          className="rounded-[22px] bg-[#17171D] border border-white/[0.06] p-6 flex flex-col justify-between hover:border-white/20 transition-all group cursor-pointer shadow-lg"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-300">
                <Zap className="w-3 h-3 text-emerald-400" />
                <span>Financial Core</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-emerald-400">
                -99% Time
              </span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
              Reconciliation Engine
            </h3>
            <p className="text-xs sm:text-sm text-[#86868B] mt-2.5 leading-relaxed">
              Enterprise financial verification system delivered at Techrover Solutions, replacing 3-4 months of manual audit with a 20-minute batch run.
            </p>
          </div>

          <div className="pt-6">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {['PostgreSQL', 'Redis', 'Message Queues', 'React'].map((t) => (
                <span
                  key={t}
                  className="text-[10px] font-mono bg-white/[0.04] text-white/80 border border-white/[0.08] px-2.5 py-0.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-[#6E6E73] font-mono pt-2 border-t border-white/[0.06]">
              <span>System of Record</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
