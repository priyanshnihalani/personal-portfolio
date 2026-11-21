import React, { useEffect, useState } from 'react';
import { sound } from '../../utils/soundEngine';
import { ArrowDown } from 'lucide-react';

interface SlicedTextLineProps {
  text: string;
  delay: string;
  className?: string;
  color?: string;
}

const SlicedTextLine: React.FC<SlicedTextLineProps> = ({
  text,
  delay,
  className = '',
  color = 'text-white',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => {
        sound.playPop(520, 0.04);
        setIsHovered(true);
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative inline-block w-full text-center group cursor-pointer select-none ${className}`}
    >
      {/* Ghost Base Text (Maintains natural typography sizing) */}
      <span
        aria-hidden="true"
        className={`block opacity-0 pointer-events-none font-black tracking-[-0.04em] uppercase leading-[0.82] ${color}`}
      >
        {text}
      </span>

      {/* Top Half Slice (Displaced -3px up with left jointing) */}
      <span
        aria-hidden="true"
        style={{
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 50%, 0% 50%)',
          animationDelay: delay,
          transform: isHovered
            ? 'translate3d(-10px, -6px, 0)'
            : 'translate3d(0, -3px, 0)',
        }}
        className={`absolute inset-0 flex items-center justify-center font-black tracking-[-0.04em] uppercase leading-[0.82] ${color} animate-slice-top transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform`}
      >
        {text}
      </span>

      {/* Bottom Half Slice (Displaced +3px down with right jointing) */}
      <span
        aria-hidden="true"
        style={{
          clipPath: 'polygon(0% 50%, 100% 50%, 100% 100%, 0% 100%)',
          animationDelay: delay,
          transform: isHovered
            ? 'translate3d(10px, 6px, 0)'
            : 'translate3d(0, 3px, 0)',
        }}
        className={`absolute inset-0 flex items-center justify-center font-black tracking-[-0.04em] uppercase leading-[0.82] ${color} animate-slice-bottom transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform`}
      >
        {text}
      </span>

      <span className="sr-only">{text}</span>
    </div>
  );
};

interface HeroDeckSectionProps {
  onScrollToDeck: () => void;
}

export const HeroDeckSection: React.FC<HeroDeckSectionProps> = ({ onScrollToDeck }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      sound.playPing(720, 0.12);
    }, 750);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      id="section-hero"
      style={{ top: '30px' }}
      className="sticky z-0 w-full rounded-[28px] sm:rounded-[32px] bg-[#0A0A0E] border border-white/[0.08] shadow-[0_-25px_50px_rgba(0,0,0,0.85)] p-6 sm:p-10 mb-24 transition-transform duration-300 min-h-[85vh] flex flex-col justify-between overflow-hidden"
    >
      {/* Ambient background glow inside card */}
      <div className="absolute inset-0 bg-radial-gradient from-white/[0.04] via-transparent to-transparent pointer-events-none" />

      {/* 40px Top Header Tab Area (Remains permanently visible at top: 30px when other cards stack) */}
      <div className="h-10 flex items-center justify-between border-b border-white/[0.06] pb-3 mb-6 select-none z-10">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-widest text-white/90 font-bold">
            00 / PRIYANSH NIHALANI
          </span>
          <span className="text-[#6E6E73] text-xs font-mono hidden sm:inline">• FULL-STACK ENGINEER</span>
        </div>
        <div className="text-xs font-mono text-[#A1A1A6] hidden sm:inline">
          AVAILABLE FOR ROLES • BANTVA, GUJARAT
        </div>
      </div>

      {/* Main Massive Viewport-Filling Typography */}
      <div className="w-full flex-1 flex flex-col justify-center items-center text-center max-w-[94vw] mx-auto z-10 my-auto py-4">
        <h1 className="w-full flex flex-col justify-center items-center font-black tracking-[-0.04em] uppercase leading-[0.82] text-[15vw] sm:text-[16vw] md:text-[17vw] lg:text-[18vw]">
          <SlicedTextLine
            text="PRIYANSH"
            delay="0.1s"
            color="text-white"
          />
          <SlicedTextLine
            text="NIHALANI"
            delay="0.26s"
            color="text-white/95"
            className="mt-[-0.08em]"
          />
        </h1>
      </div>

      {/* Bottom Footer Row of Hero Card */}
      <div className="pt-4 flex items-center justify-between border-t border-white/[0.06] text-xs font-mono text-[#86868B] select-none z-10">
        <button
          onClick={() => {
            sound.playPop(520, 0.05);
            onScrollToDeck();
          }}
          className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer group"
        >
          <span>SCROLL TO REVEAL DECK</span>
          <ArrowDown className="w-3.5 h-3.5 text-white/70 group-hover:translate-y-0.5 transition-transform" />
        </button>
        <span className="text-[#6E6E73]">5 STACKED CARDS</span>
      </div>
    </div>
  );
};
