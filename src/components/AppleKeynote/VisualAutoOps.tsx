import React from 'react';

export const VisualAutoOps: React.FC = () => {
  return (
    <div className="relative w-full h-64 sm:h-72 flex items-center justify-center select-none overflow-hidden rounded-2xl bg-gradient-to-b from-[#1E1A24]/80 via-[#18161D]/50 to-transparent">
      {/* Ambient background purple/blue glow */}
      <div className="absolute w-48 h-48 rounded-full bg-purple-500/15 blur-3xl animate-glow-pulse pointer-events-none"></div>

      {/* Main Container: Smart Gate & Automated Document Pipeline */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Floating Interactive Hub */}
        <div className="relative w-56 h-36 bg-[#16171D] border border-white/10 rounded-2xl p-4 shadow-2xl flex flex-col justify-between group-hover:scale-105 transition-transform duration-300">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
              <span className="text-[10px] font-mono font-bold text-white/90">16 PROPERTIES</span>
            </div>
            <span className="text-[9px] font-mono text-purple-400 bg-purple-500/20 px-2 py-0.5 rounded-full border border-purple-400/30">
              PUPPETEER
            </span>
          </div>

          {/* Metric Rows */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-white/60">Parking Telemetry</span>
              <span className="text-[11px] font-mono font-bold text-emerald-400">70% Less Labor</span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
              <div className="w-[70%] h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full"></div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-white/60">SaaS License Cut</span>
              <span className="text-[11px] font-mono font-bold text-amber-300">$7/user/mo Saved</span>
            </div>
          </div>

          {/* Bottom live indicator */}
          <div className="flex items-center justify-between text-[8px] font-mono text-white/40 pt-1 border-t border-white/5">
            <span>SOCKET.IO REALTIME</span>
            <span className="text-emerald-400">99.98% UPTIME</span>
          </div>
        </div>

        {/* Pill Tag */}
        <div className="mt-3 bg-white/[0.06] border border-white/10 rounded-full px-3 py-1 text-[11px] font-mono text-purple-300 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
          <span>16-Hotel Automated Logistics & Verification</span>
        </div>
      </div>
    </div>
  );
};
