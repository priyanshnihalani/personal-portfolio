import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';

interface LetterProps {
  onInteract?: () => void;
}

export const DoodleLetterR: React.FC<LetterProps> = ({ onInteract }) => {
  const [isActive, setIsActive] = useState(false);
  const [atsScore, setAtsScore] = useState<number | null>(null);

  const handleTrigger = () => {
    setIsActive(true);
    setAtsScore(Math.floor(Math.random() * 5) + 95); // 95 to 99%
    sound.playRobot();
    onInteract?.();
    setTimeout(() => {
      setIsActive(false);
    }, 2500);
  };

  return (
    <div
      className="relative group cursor-pointer select-none transition-transform duration-200 hover:-translate-y-1 active:scale-95"
      onMouseEnter={() => !isActive && sound.playPop(420, 0.05)}
      onClick={handleTrigger}
      title="Letter R: AI Bot & ATS Optimizer (Profiliio)"
    >
      {/* Floating ATS Badge on Easter Egg */}
      {isActive && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white dark:bg-[#303134] text-[#EA4335] shadow-lg rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap z-30 border border-red-200 dark:border-red-900 animate-bounce flex items-center gap-1">
          <span>🤖 Groq LLM:</span>
          <span className="text-[#34A853]">+{atsScore}% ATS Match!</span>
        </div>
      )}

      <svg
        viewBox="0 0 72 90"
        className="w-14 sm:w-16 md:w-20 lg:w-24 h-20 sm:h-24 md:h-28 lg:h-32 drop-shadow-sm transition-all"
      >
        {/* Soft shadow */}
        <path
          d="M 18 15 L 18 78 M 18 15 C 38 15, 52 20, 52 36 C 52 48, 38 52, 18 52 L 36 52 L 54 78"
          fill="none"
          stroke="rgba(234, 67, 53, 0.2)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2, 3)"
        />

        {/* Main R Stroke (Google Red) */}
        <path
          d="M 18 15 L 18 78 M 18 15 C 38 15, 52 20, 52 36 C 52 48, 38 52, 18 52 L 36 52 L 54 78"
          fill="none"
          stroke="#EA4335"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors group-hover:stroke-[#D93025]"
        />

        {/* Sketchy accent */}
        <path
          d="M 20 18 C 36 18, 48 23, 48 35 C 48 46, 36 49, 20 49"
          fill="none"
          stroke="#F28B82"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 2"
        />

        {/* Tiny AI Robot Head sitting inside top loop */}
        <g transform="translate(26, 22)">
          {/* Antenna */}
          <line x1="10" y1="0" x2="10" y2="4" stroke="#5F6368" strokeWidth="2" strokeLinecap="round" />
          <circle cx="10" cy="0" r="2" fill="#FBBC05" className={isActive ? 'animate-ping' : ''} />

          {/* Robot Face Box */}
          <rect
            x="2"
            y="4"
            width="16"
            height="14"
            rx="3"
            fill="#FFFFFF"
            stroke="#EA4335"
            strokeWidth="1.5"
            className="dark:fill-[#303134]"
          />

          {/* Eyes (winks when active) */}
          {isActive ? (
            <>
              {/* Left winking eye */}
              <line x1="5" y1="10" x2="8" y2="10" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" />
              {/* Right open sparkling eye */}
              <circle cx="14" cy="10" r="1.8" fill="#34A853" />
            </>
          ) : (
            <>
              <circle cx="6" cy="10" r="1.5" fill="#4285F4" />
              <circle cx="14" cy="10" r="1.5" fill="#4285F4" />
            </>
          )}

          {/* Smile / Mouth */}
          <path
            d={isActive ? "M 7 14 Q 10 17 13 14" : "M 7 14 L 13 14"}
            stroke="#EA4335"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>

      <span className="hidden group-hover:block absolute -bottom-7 left-1/2 -translate-x-1/2 bg-gray-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-20">
        AI Bot Wink (Click)
      </span>
    </div>
  );
};
