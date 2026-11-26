import React, { useState, useEffect } from 'react';
import { EditorialRoute } from '../../types/editorial';
import { sound } from '../../utils/soundEngine';
import { ArrowDown, ChevronDown, Sparkles, Terminal, FileText } from 'lucide-react';

interface EditorialHeaderProps {
  currentRoute: EditorialRoute;
  onRouteChange: (route: EditorialRoute) => void;
}

export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  currentRoute,
  onRouteChange,
}) => {
  const [teardownOpen, setTeardownOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to IST
      const istString = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      setCurrentTime(istString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNav = (route: EditorialRoute) => {
    sound.playPop(520, 0.04);
    setTeardownOpen(false);
    onRouteChange(route);
  };

  const handleDownloadPdf = () => {
    sound.playFanfare();
    window.print();
  };

  const getBreadcrumb = () => {
    switch (currentRoute) {
      case 'cover':
        return 'ISSUE INDEX // VOL. 26';
      case 'teardown-recon':
        return 'TEARDOWN 01 // FINANCIAL RECONCILIATION';
      case 'teardown-sanchaya':
        return 'TEARDOWN 02 // SANCHAYA P2P MESH';
      case 'teardown-profiliio':
        return 'TEARDOWN 03 // PROFILIIO GENAI ATS';
      case 'philosophy':
        return 'ESSAY // PHILOSOPHY & CRAFT';
      case 'ledger':
        return 'RECORD // PRODUCTION LEDGER';
      case 'dossier':
        return 'COMMUNICATION // EXECUTIVE DOSSIER';
      default:
        return 'PUBLICATION';
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#050507]/90 backdrop-blur-xl border-b border-white/[0.08] select-none transition-all">
      {/* Top Hairline Meta Ribbon */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between text-[10px] font-mono tracking-wider text-[#6E6E73] border-b border-white/[0.04]">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-white/80 font-medium">DISPATCH: SYSTEMS ENGINEERING</span>
          <span className="hidden sm:inline text-white/30">•</span>
          <span className="hidden sm:inline text-emerald-400">99% PROVEN REDUCTION</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline">BANTVA, GUJARAT (IST / UTC+5:30)</span>
          <span className="text-white/80 font-semibold">{currentTime || '16:50:00'} IST</span>
        </div>
      </div>

      {/* Main Masthead Navigation Bar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Brand Mark & Breadcrumb */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => handleNav('cover')}
            className="flex items-center gap-2 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-white text-black font-black font-mono text-sm flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              PN
            </div>
            <div>
              <span className="text-sm font-bold tracking-tight text-white block group-hover:text-white/80 transition-colors">
                PRIYANSH NIHALANI
              </span>
              <span className="text-[10px] font-mono text-[#86868B] block">
                {getBreadcrumb()}
              </span>
            </div>
          </button>
        </div>

        {/* Center / Right: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 text-xs font-medium">
          <button
            onClick={() => handleNav('cover')}
            className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
              currentRoute === 'cover'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#A1A1A6] hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            Cover Index
          </button>

          {/* Teardowns Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                sound.playPop(500, 0.03);
                setTeardownOpen(!teardownOpen);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                currentRoute.startsWith('teardown')
                  ? 'bg-white/[0.12] text-white font-semibold border border-white/[0.15]'
                  : 'text-[#A1A1A6] hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <span>Teardowns</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${teardownOpen ? 'rotate-180' : ''}`} />
            </button>

            {teardownOpen && (
              <div 
                className="absolute top-full left-0 mt-2 w-72 rounded-2xl bg-[#0F0F14] border border-white/[0.1] shadow-2xl p-2 z-50 animate-editorial-scale"
                onMouseLeave={() => setTeardownOpen(false)}
              >
                <div className="px-3 py-1.5 text-[10px] font-mono text-[#6E6E73] uppercase tracking-wider border-b border-white/[0.06] mb-1">
                  Engineered Case Studies
                </div>
                
                <button
                  onClick={() => handleNav('teardown-recon')}
                  className="w-full text-left p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors group flex items-start gap-2.5 cursor-pointer"
                >
                  <span className="text-[11px] font-mono text-[#34A853] font-bold mt-0.5">01</span>
                  <div>
                    <span className="text-xs font-bold text-white block group-hover:text-emerald-400 transition-colors">
                      Financial Reconciliation
                    </span>
                    <span className="text-[11px] text-[#86868B] block mt-0.5">
                      4 Months → 20 Mins (-99% Time)
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => handleNav('teardown-sanchaya')}
                  className="w-full text-left p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors group flex items-start gap-2.5 cursor-pointer"
                >
                  <span className="text-[11px] font-mono text-[#4285F4] font-bold mt-0.5">02</span>
                  <div>
                    <span className="text-xs font-bold text-white block group-hover:text-blue-400 transition-colors">
                      Sanchaya WebRTC Mesh
                    </span>
                    <span className="text-[11px] text-[#86868B] block mt-0.5">
                      Serverless P2P streaming ($0 bandwidth)
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => handleNav('teardown-profiliio')}
                  className="w-full text-left p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors group flex items-start gap-2.5 cursor-pointer"
                >
                  <span className="text-[11px] font-mono text-purple-400 font-bold mt-0.5">03</span>
                  <div>
                    <span className="text-xs font-bold text-white block group-hover:text-purple-300 transition-colors">
                      Profiliio GenAI Engine
                    </span>
                    <span className="text-[11px] text-[#86868B] block mt-0.5">
                      ATS scoring & Groq LLM pipelines
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNav('philosophy')}
            className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
              currentRoute === 'philosophy'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#A1A1A6] hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            Philosophy
          </button>

          <button
            onClick={() => handleNav('ledger')}
            className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
              currentRoute === 'ledger'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#A1A1A6] hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            Production Ledger
          </button>

          <button
            onClick={() => handleNav('dossier')}
            className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
              currentRoute === 'dossier'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#A1A1A6] hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            Executive Dossier
          </button>
        </nav>

        {/* Right Action: Download CV Action Pill */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer group"
          >
            <span>Download CV</span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="lg:hidden flex items-center justify-between overflow-x-auto px-4 py-2 border-t border-white/[0.04] text-xs gap-1 no-scrollbar">
        <button
          onClick={() => handleNav('cover')}
          className={`px-3 py-1 rounded-full whitespace-nowrap ${currentRoute === 'cover' ? 'bg-white text-black font-bold' : 'text-[#86868B]'}`}
        >
          Index
        </button>
        <button
          onClick={() => handleNav('teardown-recon')}
          className={`px-3 py-1 rounded-full whitespace-nowrap ${currentRoute === 'teardown-recon' ? 'bg-white text-black font-bold' : 'text-[#86868B]'}`}
        >
          01 Recon
        </button>
        <button
          onClick={() => handleNav('teardown-sanchaya')}
          className={`px-3 py-1 rounded-full whitespace-nowrap ${currentRoute === 'teardown-sanchaya' ? 'bg-white text-black font-bold' : 'text-[#86868B]'}`}
        >
          02 Sanchaya
        </button>
        <button
          onClick={() => handleNav('teardown-profiliio')}
          className={`px-3 py-1 rounded-full whitespace-nowrap ${currentRoute === 'teardown-profiliio' ? 'bg-white text-black font-bold' : 'text-[#86868B]'}`}
        >
          03 Profiliio
        </button>
        <button
          onClick={() => handleNav('philosophy')}
          className={`px-3 py-1 rounded-full whitespace-nowrap ${currentRoute === 'philosophy' ? 'bg-white text-black font-bold' : 'text-[#86868B]'}`}
        >
          Philosophy
        </button>
        <button
          onClick={() => handleNav('ledger')}
          className={`px-3 py-1 rounded-full whitespace-nowrap ${currentRoute === 'ledger' ? 'bg-white text-black font-bold' : 'text-[#86868B]'}`}
        >
          Ledger
        </button>
        <button
          onClick={() => handleNav('dossier')}
          className={`px-3 py-1 rounded-full whitespace-nowrap ${currentRoute === 'dossier' ? 'bg-white text-black font-bold' : 'text-[#86868B]'}`}
        >
          Dossier
        </button>
      </div>
    </header>
  );
};
