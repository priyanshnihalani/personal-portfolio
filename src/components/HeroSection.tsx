import React, { useEffect, useState } from 'react';
import { sound } from '../utils/soundEngine';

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
      {/* 1. Ghost Base Text (Maintains accurate natural dimensions & responsiveness) */}
      <span
        aria-hidden="true"
        className={`block opacity-0 pointer-events-none font-black tracking-[-0.04em] uppercase leading-[0.82] ${color}`}
      >
        {text}
      </span>

      {/* 2. Top Half Slice (Slides in from LEFT, displaced -3px up) */}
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

      {/* 3. Bottom Half Slice (Slides in from RIGHT, displaced +3px down) */}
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

      {/* Screen reader text for accessibility */}
      <span className="sr-only">{text}</span>
    </div>
  );
};

export const HeroSection: React.FC = () => {
  useEffect(() => {
    // Soft tactile snap sound when kinetic typography locks into place
    const timer = setTimeout(() => {
      sound.playPing(720, 0.12);
    }, 750);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="h-screen w-full bg-[#0A0A0A] text-white flex flex-col justify-center items-center overflow-hidden select-none px-4 relative">
      {/* Background ambient lighting vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-white/[0.04] via-transparent to-transparent pointer-events-none" />

      {/* Architectural Brutalist Crosshairs & Coordinates */}
      <div className="absolute top-6 left-6 text-[11px] font-mono text-white/30 tracking-widest pointer-events-none hidden sm:block">
        + 21°31&apos;N 70°28&apos;E // BANTVA
      </div>
      <div className="absolute top-6 right-6 text-[11px] font-mono text-white/30 tracking-widest pointer-events-none hidden sm:block">
        [ STENCIL_JOINT // v2.4 ] +
      </div>

      {/* Main Massive Full-Height Typography */}
      <div className="w-full h-full flex flex-col justify-center items-center text-center max-w-[96vw] mx-auto z-10">
        <h1 className="w-full flex flex-col justify-center items-center font-black tracking-[-0.04em] uppercase leading-[0.82] text-[17vw] sm:text-[18vw] md:text-[20vw] lg:text-[21vw]">
          {/* Word 1: PRIYANSH (Kinetic jointing starts at 100ms) */}
          <SlicedTextLine
            text="PRIYANSH"
            delay="0.1s"
            color="text-white"
          />

          {/* Word 2: NIHALANI (Kinetic jointing starts at 260ms with slight cascade) */}
          <SlicedTextLine
            text="NIHALANI"
            delay="0.26s"
            color="text-white/95"
            className="mt-[-0.08em]"
          />
        </h1>
      </div>

      {/* Subtle bottom architectural indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-[10px] font-mono text-white/25 uppercase tracking-[0.25em] pointer-events-none">
        Architectural Full-Stack Systems
      </div>
    </section>
  );
};
