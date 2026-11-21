import React, { useEffect, useState } from 'react';
import { sound } from '../../utils/soundEngine';
import { Play, Pause, ArrowUpRight, ArrowDown, Sparkles, CheckCircle2, Zap } from 'lucide-react';

interface AboutSlidePageProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenExperienceModal?: () => void;
  onOpenContactModal?: () => void;
  onOpenResumeModal?: () => void;
}

export const AboutSlidePage: React.FC<AboutSlidePageProps> = ({
  isOpen,
  onClose,
  onOpenExperienceModal,
  onOpenContactModal,
  onOpenResumeModal,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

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

  const handleToggleAudio = () => {
    if (!isPlayingAudio) {
      sound.playPing(600, 0.2);
      setTimeout(() => sound.playPing(800, 0.2), 150);
      setTimeout(() => sound.playPing(1000, 0.25), 300);
      setIsPlayingAudio(true);
      setTimeout(() => setIsPlayingAudio(false), 4000);
    } else {
      sound.playPop(350, 0.05);
      setIsPlayingAudio(false);
    }
  };

  const skillsList = [
    'React.js',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'Socket.IO',
    'WebRTC (P2P)',
    'Redis & Queues',
    'AWS & GenAI',
    'System Design',
    'Puppeteer',
    'REST APIs',
    'Performance Optimization'
  ];

  return (
    <div
      className={`fixed inset-0 z-30 bg-[#0A0A0A] text-white overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pb-36 ${
        isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Background ambient lighting vignette */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-600/10 via-purple-600/5 to-transparent blur-[140px] pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-16 space-y-6">
        
        {/* ========================================================== */}
        {/* THE EXACT 3-COLUMN BENTO GRID (Alice Mercer Layout)        */}
        {/* ========================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          
          {/* -------------------------------------------------------- */}
          {/* COLUMN 1 (LEFT): Hero Card + Expertise Card              */}
          {/* -------------------------------------------------------- */}
          <div className="lg:col-span-4 flex flex-col gap-5 lg:gap-6">
            
            {/* Card 1: Visual Identity & Headline */}
            <div className="rounded-[28px] overflow-hidden bg-[#141416] border border-white/[0.08] shadow-2xl flex flex-col justify-between flex-1 group hover:border-white/[0.16] transition-all">
              {/* Top Banner with subtle geometric pattern & ambient gradient */}
              <div className="h-44 sm:h-48 w-full bg-gradient-to-br from-[#1E1B4B] via-[#2A1B3D] to-[#16161D] relative p-5 flex flex-col justify-between overflow-hidden">
                <div 
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)',
                    backgroundSize: '16px 16px'
                  }}
                />
                <div className="flex items-center justify-between z-10">
                  <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-white/80 border border-white/10">
                    Production Systems
                  </span>
                  <Sparkles className="w-4 h-4 text-purple-300 opacity-60" />
                </div>
              </div>

              {/* Floating Avatar Badge overlapping the seam */}
              <div className="-mt-8 ml-6 relative z-10 flex items-center gap-3">
                <div className="w-16 h-16 rounded-full border-4 border-[#141416] bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-white font-bold text-xl shadow-xl overflow-hidden ring-1 ring-white/10">
                  <span className="tracking-tight">PN</span>
                </div>
              </div>

              {/* Headline Text Area */}
              <div className="p-6 sm:p-7 pt-4">
                <h2 className="text-2xl sm:text-[26px] font-bold text-white tracking-[-0.03em] leading-[1.2]">
                  Designing Digital Systems That Feel Effortless
                </h2>
                <p className="text-xs text-[#86868B] mt-2.5 leading-relaxed">
                  Building resilient architectures that eliminate operational friction and scale quietly.
                </p>
              </div>
            </div>

            {/* Card 2: Expertise & Skills Pills */}
            <div className="rounded-[28px] bg-[#141416] border border-white/[0.08] p-6 sm:p-7 shadow-2xl flex flex-col justify-between hover:border-white/[0.16] transition-all">
              <div>
                <h3 className="text-sm font-semibold text-white/80 tracking-wide mb-4">
                  Expertise
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillsList.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] text-white/80 border border-white/[0.08] hover:border-white/20 hover:text-white transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* -------------------------------------------------------- */}
          {/* COLUMN 2 (MIDDLE): About Bio + Looma/Profiliio Showcase  */}
          {/* -------------------------------------------------------- */}
          <div className="lg:col-span-4 flex flex-col gap-5 lg:gap-6">
            
            {/* Card 3: About Bio */}
            <div className="rounded-[28px] bg-[#141416] border border-white/[0.08] p-6 sm:p-7 shadow-2xl flex flex-col justify-between hover:border-white/[0.16] transition-all">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-semibold block mb-3">
                  About
                </span>
                <p className="text-sm sm:text-[14.5px] text-[#A1A1A6] leading-[1.65]">
                  Hi, I&apos;m Priyansh. I&apos;m a full-stack engineer using scalable architectures and GenAI automation to build products that are resilient, lightning-fast, and an operational pleasure to use.
                </p>
                <p className="text-sm sm:text-[14.5px] text-[#A1A1A6] leading-[1.65] mt-3">
                  My passion is turning deep operational drag into automated systems — they don&apos;t just solve problems, they create leverage. My goal is to close the gap between human needs and technology, so complex digital tools feel like second nature.
                </p>
              </div>

              {/* View My Work CTA Button */}
              <div className="pt-6">
                <button
                  onClick={() => {
                    sound.playPop(520, 0.05);
                    if (onOpenExperienceModal) onOpenExperienceModal();
                  }}
                  className="w-full inline-flex items-center justify-between px-5 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wide hover:bg-white/90 active:scale-[0.98] transition-all cursor-pointer shadow-lg group"
                >
                  <span>View My Work</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* Card 4: Visual Mockup (Looma counterpart -> Profiliio AI Resume) */}
            <div 
              onClick={() => {
                sound.playPop(480, 0.05);
                if (onOpenExperienceModal) onOpenExperienceModal();
              }}
              className="rounded-[28px] bg-gradient-to-b from-[#1C182A] to-[#101015] border border-white/[0.08] p-5 sm:p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[300px] flex-1 group cursor-pointer hover:border-white/[0.2] transition-all"
            >
              {/* Background ambient flare */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 blur-[80px] pointer-events-none" />

              {/* Visual 3D Mockup Screens (Matching Alice's 3-phone layout) */}
              <div className="relative w-full h-44 flex items-center justify-center py-2">
                {/* Left Screen */}
                <div className="w-24 sm:w-28 h-36 bg-[#181822] rounded-xl border border-white/10 shadow-2xl transform -rotate-12 -translate-x-12 translate-y-2 p-2 flex flex-col justify-between group-hover:-rotate-16 group-hover:-translate-x-14 transition-transform duration-500">
                  <div className="h-2 w-8 bg-purple-500/40 rounded-full" />
                  <div className="space-y-1">
                    <div className="h-1.5 w-full bg-white/20 rounded-full" />
                    <div className="h-1.5 w-3/4 bg-white/10 rounded-full" />
                  </div>
                  <div className="bg-purple-500/20 rounded p-1 text-[8px] text-purple-300 font-mono text-center">
                    ATS 98%
                  </div>
                </div>

                {/* Center Screen (Primary) */}
                <div className="w-28 sm:w-32 h-40 bg-[#201D2E] rounded-xl border border-white/20 shadow-2xl z-10 p-2.5 flex flex-col justify-between group-hover:scale-105 transition-transform duration-500">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-mono font-bold text-white">PROFILIIO</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="space-y-1.5 my-auto">
                    <div className="text-[9px] font-semibold text-purple-200">AI Resume Engine</div>
                    <div className="h-1.5 w-full bg-white/30 rounded-full" />
                    <div className="h-1.5 w-4/5 bg-white/20 rounded-full" />
                    <div className="h-1.5 w-2/3 bg-white/10 rounded-full" />
                  </div>
                  <div className="flex items-center justify-between text-[7px] text-[#A1A1A6] font-mono pt-1 border-t border-white/10">
                    <span>Groq Llama 3</span>
                    <span className="text-emerald-400 font-bold">Passed</span>
                  </div>
                </div>

                {/* Right Screen */}
                <div className="w-24 sm:w-28 h-36 bg-[#181822] rounded-xl border border-white/10 shadow-2xl transform rotate-12 translate-x-12 translate-y-2 p-2 flex flex-col justify-between group-hover:rotate-16 group-hover:translate-x-14 transition-transform duration-500">
                  <div className="h-2 w-10 bg-blue-500/40 rounded-full" />
                  <div className="space-y-1">
                    <div className="h-1.5 w-full bg-white/20 rounded-full" />
                    <div className="h-1.5 w-2/3 bg-white/10 rounded-full" />
                  </div>
                  <div className="bg-blue-500/20 rounded p-1 text-[8px] text-blue-300 font-mono text-center">
                    Real-time
                  </div>
                </div>
              </div>

              {/* Bottom Pill Badge (Matches Looma badge) */}
              <div className="z-10 mt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-mono text-white/90 border border-white/10 shadow-sm">
                  <span>Profiliio — AI Resume Engine</span>
                </span>
              </div>
            </div>

          </div>

          {/* -------------------------------------------------------- */}
          {/* COLUMN 3 (RIGHT): Audio + CV + Tall Project Showcase      */}
          {/* -------------------------------------------------------- */}
          <div className="lg:col-span-4 flex flex-col gap-5 lg:gap-6">
            
            {/* Top Row: Audio Squircle + CV Card */}
            <div className="grid grid-cols-2 gap-4">
              
              {/* Card 5A: Audio Squircle (Matches Alice's orange card) */}
              <button
                onClick={handleToggleAudio}
                className="rounded-[24px] bg-[#E05638] text-white p-5 shadow-2xl flex flex-col justify-between min-h-[160px] text-left relative overflow-hidden group cursor-pointer hover:brightness-105 active:scale-95 transition-all"
              >
                {/* Audio Waveform & Play Button */}
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-0.5 h-6">
                    <span className={`w-0.5 bg-white/90 rounded-full transition-all ${isPlayingAudio ? 'h-5 animate-pulse' : 'h-2'}`} />
                    <span className={`w-0.5 bg-white/90 rounded-full transition-all ${isPlayingAudio ? 'h-6 animate-pulse' : 'h-4'}`} />
                    <span className={`w-0.5 bg-white/90 rounded-full transition-all ${isPlayingAudio ? 'h-3 animate-pulse' : 'h-1.5'}`} />
                    <span className={`w-0.5 bg-white/90 rounded-full transition-all ${isPlayingAudio ? 'h-5 animate-pulse' : 'h-5'}`} />
                    <span className={`w-0.5 bg-white/90 rounded-full transition-all ${isPlayingAudio ? 'h-6 animate-pulse' : 'h-3'}`} />
                    <span className={`w-0.5 bg-white/90 rounded-full transition-all ${isPlayingAudio ? 'h-2 animate-pulse' : 'h-1'}`} />
                    <span className={`w-0.5 bg-white/90 rounded-full transition-all ${isPlayingAudio ? 'h-4 animate-pulse' : 'h-3.5'}`} />
                  </div>
                  <div className="w-7 h-7 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                    {isPlayingAudio ? (
                      <Pause className="w-3.5 h-3.5 fill-white" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                    )}
                  </div>
                </div>

                {/* Bottom Text */}
                <div className="mt-4">
                  <div className="font-bold text-sm leading-tight text-white">
                    Designing for Speed
                  </div>
                  <div className="text-[11px] text-white/80 mt-0.5 font-normal">
                    Listen to engineering ethos
                  </div>
                </div>
              </button>

              {/* Card 5B: CV Card (Matches Alice's CV Card) */}
              <div
                onClick={() => {
                  sound.playPop(500, 0.05);
                  if (onOpenResumeModal) onOpenResumeModal();
                }}
                className="rounded-[24px] bg-[#161619] border border-white/[0.08] p-5 shadow-2xl flex flex-col justify-between min-h-[160px] group cursor-pointer hover:border-white/20 transition-all"
              >
                <div className="text-4xl font-extrabold tracking-tight text-white font-sans">
                  CV
                </div>
                <div>
                  <div className="inline-flex items-center justify-between w-full px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-medium text-white/90 group-hover:bg-white group-hover:text-black transition-all">
                    <span>Download</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

            </div>

            {/* Card 6: Tall Mobility / System Showcase (Matches Waypoint app card) */}
            <div 
              onClick={() => {
                sound.playPop(480, 0.05);
                if (onOpenExperienceModal) onOpenExperienceModal();
              }}
              className="rounded-[28px] bg-gradient-to-b from-[#151A24] to-[#0E1015] border border-white/[0.08] p-5 sm:p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[340px] flex-1 group cursor-pointer hover:border-white/[0.2] transition-all"
            >
              {/* Background ambient glow */}
              <div className="absolute top-0 right-0 w-52 h-52 bg-emerald-500/10 blur-[80px] pointer-events-none" />

              {/* 3D Angled Phone Mockup with Floating Stat Cards */}
              <div className="relative w-full h-56 flex items-center justify-center my-auto">
                {/* Angled Smartphone Container */}
                <div className="w-40 sm:w-44 h-56 bg-[#0B0D12] rounded-2xl border-2 border-white/15 shadow-2xl overflow-hidden relative transform rotate-6 group-hover:rotate-3 transition-transform duration-500 p-2.5 flex flex-col justify-between">
                  {/* Mock Map / System Route */}
                  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#34D399_1px,transparent_1px)] [background-size:12px_12px]" />
                  
                  {/* Glowing Connection Route Path */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-full h-full opacity-60" viewBox="0 0 100 100">
                      <path
                        d="M 20 80 Q 50 20 80 50"
                        fill="none"
                        stroke="#34D399"
                        strokeWidth="3"
                        strokeDasharray="4 2"
                      />
                      <circle cx="20" cy="80" r="3" fill="#34D399" />
                      <circle cx="80" cy="50" r="4" fill="#3B82F6" />
                    </svg>
                  </div>

                  <div className="flex items-center justify-between text-[7px] font-mono text-[#86868B] z-10">
                    <span>RECONCILIATION</span>
                    <span className="text-emerald-400 font-bold">LIVE</span>
                  </div>

                  <div className="z-10 bg-black/60 backdrop-blur-md p-1.5 rounded-lg border border-white/10 text-[7px] font-mono text-[#A1A1A6]">
                    <div>Batch #84920</div>
                    <div className="text-white font-bold">20m runtime</div>
                  </div>
                </div>

                {/* Floating Glass Pill 1: 99% Time Reduction */}
                <div className="absolute -top-1 left-2 sm:left-4 z-20 bg-white/90 backdrop-blur-md text-black px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-1.5 transform -rotate-3 group-hover:-translate-y-1 transition-transform">
                  <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-[11px] font-bold">99% Time Cut</span>
                </div>

                {/* Floating Glass Pill 2: 16 Hotel Properties */}
                <div className="absolute bottom-10 right-1 sm:right-2 z-20 bg-[#161618]/95 backdrop-blur-md border border-white/20 text-white px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-1.5 transform rotate-3 group-hover:translate-x-1 transition-transform">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] font-mono font-medium">16 Hotels Auto-Pay</span>
                </div>
              </div>

              {/* Bottom Pill Badge (Matches Waypoint badge) */}
              <div className="z-10 mt-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-mono text-white/90 border border-white/10 shadow-sm">
                  <span>Reconciliation — High-Scale System</span>
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
