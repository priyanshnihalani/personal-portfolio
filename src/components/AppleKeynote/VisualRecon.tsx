import React from 'react';

export const VisualRecon: React.FC = () => {
  return (
    <div className="relative w-full h-64 sm:h-72 flex items-center justify-center select-none overflow-hidden rounded-2xl bg-gradient-to-b from-[#201A18]/80 via-[#1A1615]/50 to-transparent">
      {/* Ambient background warm orange/amber glow */}
      <div className="absolute w-48 h-48 rounded-full bg-amber-500/15 blur-3xl animate-glow-pulse pointer-events-none"></div>

      {/* Main Tachometer / Speed Dial Widget */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Outer Circular Ring Dial */}
        <div className="relative w-44 h-44 rounded-full border-4 border-white/[0.08] bg-[#141416] p-3 shadow-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
          {/* Dial Arc SVG */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background Track */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="7"
              strokeDasharray="251.2"
              strokeDashoffset="62.8"
            />
            {/* Red slow zone (3-4 months) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#EF4444"
              strokeWidth="7"
              strokeDasharray="251.2"
              strokeDashoffset="220"
              strokeLinecap="round"
            />
            {/* Green Turbo Zone (99% Time reduction) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#10B981"
              strokeWidth="7"
              strokeDasharray="251.2"
              strokeDashoffset="80"
              strokeLinecap="round"
              className="drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]"
            />
          </svg>

          {/* Dial Center Info */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
              SPEEDUP
            </span>
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight my-0.5">
              99%
            </span>
            <span className="text-[10px] text-white/50 font-medium">
              Time Reduction
            </span>
          </div>
        </div>

        {/* Speed Comparison Tag Below */}
        <div className="mt-3 flex items-center gap-2 bg-white/[0.06] border border-white/10 rounded-full px-3 py-1 text-[11px] font-mono">
          <span className="text-red-400 line-through">3–4 Months</span>
          <span className="text-white/40">➔</span>
          <span className="text-emerald-400 font-bold">20–30 Mins</span>
        </div>
      </div>
    </div>
  );
};
