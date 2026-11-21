import React, { useEffect } from 'react';
import { ProductCardData } from './ProductCard';
import { sound } from '../../utils/soundEngine';
import { X, ExternalLink, Cpu, Database, Activity, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '../Icons';

interface ProductDetailDrawerProps {
  card: ProductCardData | null;
  onClose: () => void;
}

export const ProductDetailDrawer: React.FC<ProductDetailDrawerProps> = ({ card, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!card) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Apple-style Modal Container */}
      <div className="relative w-full max-w-3xl max-h-[92vh] bg-[#161618] border border-white/10 rounded-[32px] shadow-2xl flex flex-col overflow-hidden text-white animate-scaleUp">
        {/* Top Header Bar */}
        <div className="px-6 sm:px-8 py-5 border-b border-white/[0.08] flex items-center justify-between bg-[#1A1A1E]">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-semibold">
              {card.category} • Technical Specification
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white mt-0.5">
              {card.title}
            </h2>
          </div>

          <button
            onClick={() => {
              sound.playPop(420, 0.05);
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
            aria-label="Close sheet"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-7">
          {/* Overview Statement */}
          <div>
            <p className="text-base text-white/90 leading-relaxed font-normal">
              {card.fullDetails.overview}
            </p>
          </div>

          {/* Metrics Breakdown Grid */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-bold mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#2997FF]" />
              Measured Engineering Impact
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {card.fullDetails.metricsBreakdown.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-[#1C1C20] border border-white/[0.06] rounded-2xl p-4 flex flex-col justify-between"
                >
                  <span className="text-xs text-[#86868B]">{metric.label}</span>
                  <div className="text-2xl font-bold font-mono text-white my-1">
                    {metric.value}
                  </div>
                  <span className="text-[11px] text-white/60 leading-tight">
                    {metric.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Visual Diagram */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-bold mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#30D158]" />
              System Architecture Diagram
            </h3>

            <div className="bg-[#121214] border border-white/[0.08] rounded-2xl p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                  <span className="text-[10px] font-mono text-[#86868B] block uppercase">Client Layer</span>
                  <span className="text-xs font-bold text-white mt-1 block">
                    {card.fullDetails.architecture.client}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                  <span className="text-[10px] font-mono text-[#86868B] block uppercase">Real-Time / Orchestration</span>
                  <span className="text-xs font-bold text-[#2997FF] mt-1 block">
                    {card.fullDetails.architecture.realtime}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                  <span className="text-[10px] font-mono text-[#86868B] block uppercase">Storage & Cache</span>
                  <span className="text-xs font-bold text-[#30D158] mt-1 block">
                    {card.fullDetails.architecture.database}
                  </span>
                </div>
              </div>

              {/* Data Flow Pipeline */}
              <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex items-center gap-3">
                <Database className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <div className="text-xs text-white/80 font-mono">
                  <span className="text-white/40">Data Pipeline: </span>
                  {card.fullDetails.architecture.flow}
                </div>
              </div>
            </div>
          </div>

          {/* Key Architectural Wins */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-bold mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#FF9F0A]" />
              Key Production Engineering Wins
            </h3>

            <div className="space-y-2">
              {card.fullDetails.engineeringWins.map((win, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{win}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Actions Bar */}
        <div className="px-6 sm:px-8 py-4 border-t border-white/[0.08] bg-[#1A1A1E] flex items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 hidden sm:flex">
            {card.techPills.map((p) => (
              <span key={p} className="text-[11px] font-mono text-white/60 bg-white/[0.05] px-2 py-0.5 rounded">
                {p}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {card.fullDetails.liveDemoUrl && (
              <a
                href={card.fullDetails.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playPop(520, 0.08)}
                className="flex-1 sm:flex-none bg-white hover:bg-white/90 text-black px-5 py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {card.fullDetails.githubUrl && (
              <a
                href={card.fullDetails.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playPop(440, 0.08)}
                className="flex-1 sm:flex-none bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/10 px-5 py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
