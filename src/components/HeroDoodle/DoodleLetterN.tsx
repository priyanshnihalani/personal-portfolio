import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';

interface LetterProps {
  onInteract?: () => void;
}

export const DoodleLetterN: React.FC<LetterProps> = ({ onInteract }) => {
  const [isBouncing, setIsBouncing] = useState(false);

  const handleTrigger = () => {
    setIsBouncing(true);
    sound.playBlip();
    onInteract?.();
    setTimeout(() => {
      setIsBouncing(false);
    }, 2400);
  };

  return (
    <div
      className="relative group cursor-pointer select-none transition-transform duration-200 hover:-translate-y-1 active:scale-95"
      onMouseEnter={() => !isBouncing && sound.playPop(640, 0.05)}
      onClick={handleTrigger}
      title="Letter N: Node.js Backend & Hexagon Architecture"
    >
      {/* Floating Node.js Badge */}
      {isBouncing && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white dark:bg-[#303134] text-[#34A853] shadow-lg rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap z-30 border border-green-200 dark:border-green-800 animate-bounce flex items-center gap-1">
          <span>🟢 Node.js Engine:</span>
          <span>Async Event Loop Ready</span>
        </div>
      )}

      <svg
        viewBox="0 0 72 90"
        className="w-14 sm:w-16 md:w-20 lg:w-24 h-20 sm:h-24 md:h-28 lg:h-32 drop-shadow-sm transition-all"
      >
        {/* Soft shadow */}
        <path
          d="M 18 78 L 18 15 L 54 78 L 54 15"
          fill="none"
          stroke="rgba(234, 67, 53, 0.2)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2, 3)"
        />

        {/* Main N Stroke (Google Red) */}
        <path
          d="M 18 78 L 18 15 L 54 78 L 54 15"
          fill="none"
          stroke="#EA4335"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors group-hover:stroke-[#D93025]"
        />

        {/* Sketchy accent */}
        <path
          d="M 20 75 L 20 18 L 52 75 L 52 18"
          fill="none"
          stroke="#F28B82"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 3"
        />

        {/* Bouncing Node.js green hexagon in center */}
        <g
          transform="translate(36, 46)"
          className={`transition-transform duration-300 ${
            isBouncing ? 'animate-bounce scale-125' : 'group-hover:rotate-45'
          }`}
          style={{ transformOrigin: '0 0' }}
        >
          {/* Hexagon shape */}
          <polygon
            points="0,-12 10,-6 10,6 0,12 -10,6 -10,-6"
            fill="#34A853"
            stroke="#188038"
            strokeWidth="2"
          />
          {/* Node JS text or dot inside */}
          <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
        </g>
      </svg>

      <span className="hidden group-hover:block absolute -bottom-7 left-1/2 -translate-x-1/2 bg-gray-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-20">
        Node Hexagon (Click)
      </span>
    </div>
  );
};
