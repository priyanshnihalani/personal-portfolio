import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';

interface LetterProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onInteract?: () => void;
}

export const DoodleLetterI: React.FC<LetterProps> = ({ isDarkMode, onToggleTheme, onInteract }) => {
  const [flickering, setFlickering] = useState(false);

  const handleClick = () => {
    setFlickering(true);
    sound.playSwitch();
    onToggleTheme();
    onInteract?.();
    setTimeout(() => setFlickering(false), 500);
  };

  return (
    <div
      className="relative group cursor-pointer select-none transition-transform duration-200 hover:-translate-y-1 active:scale-95"
      onMouseEnter={() => sound.playPop(480, 0.05)}
      onClick={handleClick}
      title="Letter I: Toggle Day Sketch / Cozy Neon Night Mode"
    >
      {/* Easter Egg Floating Badge */}
      <div className="hidden group-hover:block absolute -top-12 left-1/2 -translate-x-1/2 bg-white dark:bg-[#303134] text-[#FBBC05] dark:text-yellow-300 shadow-md rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap z-30 border border-yellow-200 dark:border-yellow-800">
        💡 {isDarkMode ? 'Switch to Day Sketch' : 'Switch to Neon Night'}
      </div>

      <svg
        viewBox="0 0 54 90"
        className="w-10 sm:w-12 md:w-14 lg:w-18 h-20 sm:h-24 md:h-28 lg:h-32 drop-shadow-sm transition-all"
      >
        {/* Glow halo when night mode */}
        {isDarkMode && (
          <circle
            cx="27"
            cy="24"
            r="20"
            fill="rgba(251, 188, 5, 0.25)"
            className="animate-pulse"
          />
        )}

        {/* Soft shadow */}
        <line
          x1="27"
          y1="34"
          x2="27"
          y2="78"
          stroke="rgba(251, 188, 5, 0.2)"
          strokeWidth="13"
          strokeLinecap="round"
          transform="translate(2, 3)"
        />

        {/* Stem of the I (Google Yellow) */}
        <line
          x1="27"
          y1="36"
          x2="27"
          y2="78"
          stroke="#FBBC05"
          strokeWidth="11"
          strokeLinecap="round"
          className="transition-colors group-hover:stroke-[#F9AB00]"
        />

        {/* Sketchy accent down the stem */}
        <line
          x1="27"
          y1="39"
          x2="27"
          y2="75"
          stroke="#FEEFC3"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 2"
        />

        {/* Lightbulb head replaces the dot of the I */}
        <g
          transform="translate(17, 8)"
          className={`transition-transform duration-300 ${
            flickering ? 'scale-125' : 'group-hover:scale-110'
          }`}
        >
          {/* Lightbulb glass bulb */}
          <path
            d="M 10 2 C 4.5 2, 0 6.5, 0 12 C 0 16, 3 19, 5 21 L 5 24 L 15 24 L 15 21 C 17 19, 20 16, 20 12 C 20 6.5, 15.5 2, 10 2 Z"
            fill={isDarkMode ? "#FBBC05" : "#FFF8E1"}
            stroke="#FBBC05"
            strokeWidth="2"
            strokeLinejoin="round"
            className="transition-colors"
          />

          {/* Filament */}
          <path
            d="M 7 14 L 9 9 L 11 9 L 13 14"
            fill="none"
            stroke={isDarkMode ? "#EA4335" : "#FBBC05"}
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Light rays around bulb */}
          <line x1="10" y1="-3" x2="10" y2="0" stroke="#FBBC05" strokeWidth="2" strokeLinecap="round" />
          <line x1="-2" y1="4" x2="1" y2="6" stroke="#FBBC05" strokeWidth="2" strokeLinecap="round" />
          <line x1="22" y1="4" x2="19" y2="6" stroke="#FBBC05" strokeWidth="2" strokeLinecap="round" />

          {/* Bulb screw base */}
          <rect x="6" y="24" width="8" height="3" rx="1" fill="#70757A" />
          <rect x="7.5" y="27" width="5" height="2" rx="0.5" fill="#5F6368" />
        </g>
      </svg>

      <span className="hidden group-hover:block absolute -bottom-7 left-1/2 -translate-x-1/2 bg-gray-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-20">
        Light Switch (Click)
      </span>
    </div>
  );
};
