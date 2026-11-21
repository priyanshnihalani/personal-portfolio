import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';

interface LetterProps {
  onInteract?: () => void;
}

export const DoodleLetterY: React.FC<LetterProps> = ({ onInteract }) => {
  const [isTurbo, setIsTurbo] = useState(false);

  const handleTrigger = () => {
    setIsTurbo(true);
    sound.playRev();
    onInteract?.();
    setTimeout(() => {
      setIsTurbo(false);
    }, 2800);
  };

  return (
    <div
      className="relative group cursor-pointer select-none transition-transform duration-200 hover:-translate-y-1 active:scale-95"
      onMouseEnter={() => !isTurbo && sound.playPop(520, 0.05)}
      onClick={handleTrigger}
      title="Letter Y: 99% Time Reduction Speedometer (Techrover Solutions)"
    >
      {/* Floating Speedometer Metric Badge */}
      {isTurbo && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white dark:bg-[#303134] text-[#34A853] shadow-lg rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap z-30 border border-green-200 dark:border-green-800 animate-bounce flex items-center gap-1.5">
          <span>🚀 Turbo Recon:</span>
          <span className="text-red-500 line-through text-[10px]">3-4 Mos</span>
          <span className="text-green-600 font-extrabold">→ 20 Mins!</span>
        </div>
      )}

      <svg
        viewBox="0 0 72 90"
        className="w-14 sm:w-16 md:w-20 lg:w-24 h-20 sm:h-24 md:h-28 lg:h-32 drop-shadow-sm transition-all"
      >
        {/* Soft shadow */}
        <path
          d="M 16 15 L 36 45 L 36 78 M 56 15 L 36 45"
          fill="none"
          stroke="rgba(66, 133, 244, 0.2)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2, 3)"
        />

        {/* Main Y Stroke (Google Blue) */}
        <path
          d="M 16 15 L 36 45 L 36 78 M 56 15 L 36 45"
          fill="none"
          stroke="#4285F4"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors group-hover:stroke-[#1A73E8]"
        />

        {/* Sketchy accent */}
        <path
          d="M 19 18 L 36 43 L 36 75 M 53 18 L 37 43"
          fill="none"
          stroke="#8AB4F8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 3"
        />

        {/* Speedometer Gauge Widget positioned in the upper V of the Y */}
        <g transform="translate(21, 14)">
          {/* Gauge dial background arc */}
          <path
            d="M 5 20 A 15 15 0 0 1 25 20"
            fill="none"
            stroke="#DADCE0"
            strokeWidth="4"
            strokeLinecap="round"
            className="dark:stroke-[#5F6368]"
          />

          {/* Active speed gradient arc (Green turbo zone) */}
          <path
            d="M 15 5 A 15 15 0 0 1 25 20"
            fill="none"
            stroke="#34A853"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Slow red zone */}
          <path
            d="M 5 20 A 15 15 0 0 1 10 9"
            fill="none"
            stroke="#EA4335"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Speedometer Pivot Center */}
          <circle cx="15" cy="20" r="3" fill="#202124" className="dark:fill-white" />

          {/* Needle: Rotates from slow (pointing left) to turbo (pointing right) */}
          <g
            style={{
              transformOrigin: '15px 20px',
              transform: isTurbo ? 'rotate(60deg)' : 'rotate(-60deg)',
              transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            <line x1="15" y1="20" x2="15" y2="7" stroke="#EA4335" strokeWidth="2" strokeLinecap="round" />
            <polygon points="13,10 15,6 17,10" fill="#EA4335" />
          </g>
        </g>
      </svg>

      <span className="hidden group-hover:block absolute -bottom-7 left-1/2 -translate-x-1/2 bg-gray-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-20">
        Recon Speed (Click)
      </span>
    </div>
  );
};
