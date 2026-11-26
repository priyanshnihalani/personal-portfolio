import React from 'react';
import { Package } from 'lucide-react';

export const VisualSanchaya: React.FC = () => {
  return (
    <div className="relative w-full h-64 sm:h-72 flex items-center justify-center select-none overflow-hidden rounded-2xl bg-gradient-to-b from-[#18201C]/80 via-[#151A18]/50 to-transparent">
      {/* Ambient background green/teal glow */}
      <div className="absolute w-48 h-48 rounded-full bg-emerald-500/15 blur-3xl animate-glow-pulse pointer-events-none"></div>

      {/* Main Container */}
      <div className="relative w-full max-w-[320px] flex items-center justify-between px-3">
        {/* Left Laptop (Sender - Peer A) */}
        <div className="relative z-10 flex flex-col items-center transform transition-transform group-hover:-translate-x-1 duration-300">
          {/* Laptop Screen */}
          <div className="w-24 h-16 bg-[#1B1D22] border border-white/20 rounded-t-lg p-1.5 shadow-2xl relative flex flex-col justify-between">
            {/* Screen Content */}
            <div className="flex items-center justify-between border-b border-white/10 pb-1">
              <span className="text-[7px] font-mono text-emerald-400 font-semibold">PEER A</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            </div>
            <div className="space-y-1">
              <div className="w-full h-1 bg-white/20 rounded-full"></div>
              <div className="w-3/4 h-1 bg-emerald-500/40 rounded-full"></div>
            </div>
            <div className="text-[7px] font-mono text-white/50 text-right">0 EGRESS</div>
          </div>
          {/* Laptop Base */}
          <div className="w-30 h-2 bg-[#2D3139] rounded-b-md border-t border-white/10 shadow-md"></div>
          <div className="w-8 h-1 bg-[#1E2024] rounded-b-sm"></div>
        </div>

        {/* Laser Data Packet Stream Between Laptops */}
        <div className="flex-1 mx-2 relative h-16 flex items-center justify-center">
          {/* Arc path SVG */}
          <svg className="w-full h-12 overflow-visible" viewBox="0 0 100 40">
            <defs>
              <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#34D399" stopOpacity="1" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Glowing trajectory line */}
            <path
              d="M 5 25 Q 50 2 95 25"
              fill="none"
              stroke="url(#beamGradient)"
              strokeWidth="2.5"
              strokeDasharray="4 3"
              className="opacity-70"
            />
          </svg>

          {/* Flying Data Packet / File Capsule */}
          <div className="absolute top-1/2 -translate-y-1/2 bg-[#0D1F18] border border-emerald-400/60 rounded-full px-2 py-0.5 shadow-lg shadow-emerald-500/30 flex items-center gap-1.5 animate-pulse">
            <Package className="w-2.5 h-2.5 text-emerald-300" />
            <span className="text-[8px] font-mono font-bold text-emerald-300">P2P DATA</span>
          </div>
        </div>

        {/* Right Laptop (Receiver - Peer B) */}
        <div className="relative z-10 flex flex-col items-center transform transition-transform group-hover:translate-x-1 duration-300">
          {/* Laptop Screen */}
          <div className="w-24 h-16 bg-[#1B1D22] border border-white/20 rounded-t-lg p-1.5 shadow-2xl relative flex flex-col justify-between">
            {/* Screen Content */}
            <div className="flex items-center justify-between border-b border-white/10 pb-1">
              <span className="text-[7px] font-mono text-blue-400 font-semibold">PEER B</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
            </div>
            <div className="space-y-1">
              <div className="w-5/6 h-1 bg-white/20 rounded-full"></div>
              <div className="w-full h-1 bg-emerald-400 rounded-full"></div>
            </div>
            <div className="text-[7px] font-mono text-emerald-300 text-right font-bold">100% DONE</div>
          </div>
          {/* Laptop Base */}
          <div className="w-30 h-2 bg-[#2D3139] rounded-b-md border-t border-white/10 shadow-md"></div>
          <div className="w-8 h-1 bg-[#1E2024] rounded-b-sm"></div>
        </div>
      </div>

      {/* Zero Server Cost Pill Stamp */}
      <div className="absolute bottom-3 bg-white/[0.06] border border-white/10 rounded-full px-3 py-1 text-[11px] font-mono text-emerald-300 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
        <span>WebRTC Direct Channels • $0 Server Cost</span>
      </div>
    </div>
  );
};
