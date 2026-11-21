import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export interface ProductCardData {
  id: string;
  title: string;
  subtitle: string;
  techPills: string[];
  visualComponent: React.ReactNode;
  category: string;
  metricsBadge: string;
  metricsColor: 'blue' | 'green' | 'orange' | 'purple';
  fullDetails: {
    overview: string;
    metricsBreakdown: { label: string; value: string; detail: string }[];
    architecture: {
      client: string;
      backend: string;
      realtime: string;
      database: string;
      flow: string;
    };
    engineeringWins: string[];
    liveDemoUrl?: string;
    githubUrl?: string;
  };
}

interface ProductCardProps {
  card: ProductCardData;
  onClick: (card: ProductCardData) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ card, onClick }) => {
  return (
    <div
      onClick={() => {
        sound.playPop(520, 0.06);
        onClick(card);
      }}
      className="group relative flex-shrink-0 w-[85vw] sm:w-[420px] md:w-[460px] h-[580px] bg-[#161618] hover:bg-[#1A1A1E] border border-white/[0.08] hover:border-white/[0.2] rounded-[28px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-2xl hover:shadow-cyan-900/10 hover:-translate-y-1.5 select-none"
    >
      {/* Top Header Row of Card */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-[12px] font-mono tracking-wider text-[#86868B] uppercase font-semibold">
            {card.category}
          </span>
          <div className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-white/50 group-hover:text-white group-hover:bg-white/[0.15] transition-all">
            <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        {/* Center Visual Component */}
        <div className="my-2">
          {card.visualComponent}
        </div>
      </div>

      {/* Bottom Info: Title, Subtitle, Tech Pills */}
      <div className="pt-4 border-t border-white/[0.06]">
        <div className="flex items-center justify-between mb-1.5">
          <h3 className="text-[22px] font-bold text-white tracking-tight group-hover:text-[#2997FF] transition-colors">
            {card.title}
          </h3>
          <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.06] text-emerald-400 border border-emerald-500/20">
            {card.metricsBadge}
          </span>
        </div>

        <p className="text-[14px] text-[#86868B] leading-relaxed mb-4 line-clamp-2">
          {card.subtitle}
        </p>

        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5">
          {card.techPills.map((pill) => (
            <span
              key={pill}
              className="text-[11px] font-mono bg-white/[0.06] text-white/80 border border-white/[0.08] px-2.5 py-1 rounded-full group-hover:border-white/[0.15] transition-colors"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
