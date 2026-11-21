import React, { useEffect, useState } from 'react';
import { sound } from '../../utils/soundEngine';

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
  onScrollToDeck?: () => void;
}

export const HeroDeckSection: React.FC<HeroDeckSectionProps> = () => {
  const [torchPos, setTorchPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      sound.playPing(720, 0.12);
    }, 750);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setTorchPos({ x, y });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTorchPos({ x: 50, y: 50 });
  };

  return (
    <div
      id="section-hero"
      style={{ top: '30px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="sticky z-0 w-full rounded-[28px] sm:rounded-[32px] bg-[#0A0A0E] border border-white/[0.08] shadow-[0_-25px_50px_rgba(0,0,0,0.85)] p-6 sm:p-10 mb-24 transition-transform duration-300 min-h-[85vh] flex flex-col justify-center items-center overflow-hidden relative"
    >
      {/* ============================================================ */}
      {/* BACKGROUND TORCH LIGHT / SPOTLIGHT ILLUMINATION              */}
      {/* ============================================================ */}
      
      {/* 1. Static Ethereal Ambient Glow (Deep indigo & violet core) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[850px] h-[400px] sm:h-[500px] bg-gradient-to-r from-blue-600/20 via-purple-600/25 to-cyan-500/15 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* 2. Interactive Flashlight / Torch Light (Tracks cursor beam across the letters) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 -z-10"
        style={{
          background: isHovered
            ? `radial-gradient(circle 480px at ${torchPos.x}% ${torchPos.y}%, rgba(255, 255, 255, 0.14) 0%, rgba(66, 133, 244, 0.20) 25%, rgba(147, 51, 234, 0.12) 50%, transparent 75%)`
            : `radial-gradient(circle 550px at 50% 50%, rgba(255, 255, 255, 0.08) 0%, rgba(66, 133, 244, 0.15) 35%, rgba(147, 51, 234, 0.08) 60%, transparent 80%)`,
        }}
      />

      {/* 3. Subtle Concentric Lens Ring */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full border border-white/[0.04] pointer-events-none -z-10"
        style={{
          boxShadow: 'inset 0 0 80px rgba(66, 133, 244, 0.08)'
        }}
      />

      {/* ============================================================ */}
      {/* MAIN VIEWPORT-FILLING TYPOGRAPHY                             */}
      {/* ============================================================ */}
      <div className="w-full flex flex-col justify-center items-center text-center max-w-full px-2 sm:px-4 mx-auto z-10 my-auto py-2 overflow-visible">
        <h1 className="w-full flex flex-col justify-center items-center font-black tracking-[-0.04em] uppercase leading-[0.82] text-[clamp(3.1rem,9.6vw,8.4rem)] xl:text-[9.4rem] 2xl:text-[10.2rem]">
          <SlicedTextLine
            text="PRIYANSH"
            delay="0.1s"
            color="text-white"
          />
          <SlicedTextLine
            text="NIHALANI"
            delay="0.26s"
            color="text-white/95"
            className="mt-[-0.06em]"
          />
        </h1>
      </div>
    </div>
  );
};
