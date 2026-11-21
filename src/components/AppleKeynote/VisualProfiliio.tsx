import React from 'react';

export const VisualProfiliio: React.FC = () => {
  return (
    <div className="relative w-full h-64 sm:h-72 flex items-center justify-center select-none overflow-hidden rounded-2xl bg-gradient-to-b from-[#1E1E24]/80 via-[#18181C]/50 to-transparent">
      {/* Ambient background glow */}
      <div className="absolute w-48 h-48 rounded-full bg-blue-500/15 blur-3xl animate-glow-pulse pointer-events-none"></div>
      <div className="absolute w-36 h-36 rounded-full bg-purple-500/10 blur-2xl top-4 right-8 pointer-events-none"></div>

      {/* Main floating container */}
      <div className="relative flex items-center justify-center animate-float-card">
        {/* Glowing Resume Sheet (Background angled document) */}
        <div className="absolute -right-6 -bottom-4 w-36 h-48 bg-[#1F2026] border border-white/10 rounded-xl shadow-2xl p-3.5 transform rotate-6 transition-transform group-hover:rotate-12 group-hover:scale-105 duration-300">
          {/* Header of resume */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 rounded-full bg-blue-500/30 flex items-center justify-center border border-blue-400/40">
              <span className="text-[9px] font-bold text-blue-300">PN</span>
            </div>
            <div className="space-y-1">
              <div className="w-14 h-1.5 bg-white/40 rounded-full"></div>
              <div className="w-8 h-1 bg-white/20 rounded-full"></div>
            </div>
          </div>

          {/* Skeleton lines of resume */}
          <div className="space-y-1.5 mb-3">
            <div className="w-full h-1 bg-white/20 rounded-full"></div>
            <div className="w-5/6 h-1 bg-white/15 rounded-full"></div>
            <div className="w-4/5 h-1 bg-white/20 rounded-full"></div>
          </div>

          <div className="space-y-1.5 mb-3">
            <div className="w-full h-1 bg-white/15 rounded-full"></div>
            <div className="w-3/4 h-1 bg-blue-400/50 rounded-full"></div>
          </div>

          {/* Glowing ATS Stamp */}
          <div className="absolute bottom-3 right-3 bg-gradient-to-r from-emerald-500/30 to-green-500/20 border border-emerald-400/50 rounded-full px-2 py-0.5 flex items-center gap-1 shadow-lg shadow-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-[10px] font-mono font-bold text-emerald-300">98% ATS</span>
          </div>
        </div>

        {/* 3D / Cartoon AI Robot Head (Centerpiece) */}
        <div className="relative z-10 transform -rotate-3 group-hover:rotate-0 group-hover:scale-110 transition-transform duration-300">
          <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Metallic body gradient */}
              <linearGradient id="robotBodyGrad" x1="0" y1="0" x2="150" y2="150" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3A3D4A" />
                <stop offset="50%" stopColor="#252730" />
                <stop offset="100%" stopColor="#17181F" />
              </linearGradient>

              {/* Visor gradient */}
              <linearGradient id="visorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0B0C10" />
                <stop offset="100%" stopColor="#1E232E" />
              </linearGradient>

              {/* Glow highlight */}
              <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="1" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.8" />
              </radialGradient>
            </defs>

            {/* Antenna stalk */}
            <rect x="73" y="14" width="4" height="20" rx="2" fill="#4B5563" />
            {/* Glowing Antenna Orb */}
            <circle cx="75" cy="14" r="7" fill="#60A5FA" />
            <circle cx="75" cy="14" r="10" fill="#60A5FA" fillOpacity="0.3" className="animate-pulse" />

            {/* Robot Head Shell */}
            <rect x="30" y="32" width="90" height="80" rx="26" fill="url(#robotBodyGrad)" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />

            {/* Side Ear Bolts */}
            <rect x="22" y="60" width="8" height="24" rx="4" fill="#374151" stroke="rgba(255,255,255,0.1)" />
            <rect x="120" y="60" width="8" height="24" rx="4" fill="#374151" stroke="rgba(255,255,255,0.1)" />

            {/* Visor Screen */}
            <rect x="42" y="48" width="66" height="42" rx="14" fill="url(#visorGrad)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />

            {/* Expressive Glowing Eyes */}
            {/* Left Eye */}
            <circle cx="60" cy="68" r="7" fill="url(#eyeGlow)" />
            <circle cx="58" cy="66" r="2.5" fill="#FFFFFF" />

            {/* Right Eye */}
            <circle cx="90" cy="68" r="7" fill="url(#eyeGlow)" />
            <circle cx="88" cy="66" r="2.5" fill="#FFFFFF" />

            {/* Cheerful Digital Smile */}
            <path d="M 64 80 Q 75 87 86 80" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Groq AI Badge on Forehead */}
            <rect x="63" y="38" width="24" height="6" rx="3" fill="#EF4444" fillOpacity="0.8" />
            <text x="75" y="43" textAnchor="middle" fontSize="4.5" fill="#FFFFFF" fontWeight="bold" fontFamily="monospace">GROQ LLM</text>
          </svg>
        </div>

        {/* Small floating sparkles */}
        <div className="absolute -top-1 left-4 w-2 h-2 rounded-full bg-blue-400 blur-[1px] animate-ping"></div>
        <div className="absolute bottom-6 left-12 w-1.5 h-1.5 rounded-full bg-purple-400 blur-[1px]"></div>
      </div>
    </div>
  );
};
