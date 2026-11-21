import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';

interface LetterProps {
  onInteract?: () => void;
}

export const DoodleLetterH: React.FC<LetterProps> = ({ onInteract }) => {
  const [isSteaming, setIsSteaming] = useState(false);

  const handleTrigger = () => {
    setIsSteaming(true);
    sound.playClink();
    onInteract?.();
    setTimeout(() => {
      setIsSteaming(false);
    }, 2800);
  };

  return (
    <div
      className="relative group cursor-pointer select-none transition-transform duration-200 hover:-translate-y-1 active:scale-95"
      onMouseEnter={() => !isSteaming && sound.playPop(780, 0.05)}
      onClick={handleTrigger}
      title="Letter H: Priyansh's Roots in Bantva, Gujarat"
    >
      {/* Floating Steaming Cup Tooltip (always visible on click or group-hover) */}
      <div
        className={`absolute -top-20 left-1/2 -translate-x-1/2 bg-white dark:bg-[#303134] text-[#202124] dark:text-white shadow-xl rounded-xl px-3.5 py-1.5 text-xs font-medium whitespace-nowrap z-30 border border-amber-200 dark:border-amber-900 transition-all duration-300 ${
          isSteaming ? 'opacity-100 scale-105 animate-bounce' : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="text-base">☕</span>
          <div>
            <div className="font-bold text-[#EA4335] text-[11px]">Bantva, Gujarat, India</div>
            <div className="text-[10px] text-gray-500 dark:text-gray-400">Full-Stack Builder & Architect</div>
          </div>
        </div>
      </div>

      <svg
        viewBox="0 0 72 90"
        className="w-14 sm:w-16 md:w-20 lg:w-24 h-20 sm:h-24 md:h-28 lg:h-32 drop-shadow-sm transition-all"
      >
        {/* Soft shadow */}
        <path
          d="M 18 15 L 18 78 M 54 15 L 54 78 M 18 46 L 54 46"
          fill="none"
          stroke="rgba(52, 168, 83, 0.2)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2, 3)"
        />

        {/* Main H Stroke (Google Green) */}
        <path
          d="M 18 15 L 18 78 M 54 15 L 54 78 M 18 46 L 54 46"
          fill="none"
          stroke="#34A853"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors group-hover:stroke-[#188038]"
        />

        {/* Sketchy accent */}
        <path
          d="M 20 18 L 20 75 M 52 18 L 52 75 M 22 46 L 50 46"
          fill="none"
          stroke="#A8DAB5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 3"
        />

        {/* Steaming Coffee / Chai Mug sitting on the crossbar */}
        <g transform="translate(27, 33)">
          {/* Animated Steam Wafts */}
          <path
            d="M 6 -5 Q 8 -9 6 -13"
            fill="none"
            stroke="#9AA0A6"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="animate-steam"
          />
          <path
            d="M 12 -4 Q 14 -8 12 -12"
            fill="none"
            stroke="#9AA0A6"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="animate-steam"
            style={{ animationDelay: '0.4s' }}
          />

          {/* Cup Body */}
          <path
            d="M 3 0 L 15 0 C 15 8, 3 8, 3 0 Z"
            fill="#FFFFFF"
            stroke="#EA4335"
            strokeWidth="1.8"
            className="dark:fill-[#303134]"
          />

          {/* Cup Handle */}
          <path
            d="M 15 2 C 18 2, 18 6, 15 6"
            fill="none"
            stroke="#EA4335"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Hot brew liquid surface */}
          <ellipse cx="9" cy="1" rx="4.5" ry="1" fill="#795548" />
        </g>
      </svg>

      <span className="hidden group-hover:block absolute -bottom-7 left-1/2 -translate-x-1/2 bg-gray-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-20">
        Hot Chai (Click)
      </span>
    </div>
  );
};
