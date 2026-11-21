import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';

interface LetterProps {
  onInteract?: () => void;
}

export const DoodleLetterP: React.FC<LetterProps> = ({ onInteract }) => {
  const [isActive, setIsActive] = useState(false);

  const handleTrigger = () => {
    setIsActive(true);
    sound.playLaser();
    onInteract?.();
    setTimeout(() => setIsActive(false), 2400);
  };

  return (
    <div
      className="relative group cursor-pointer select-none transition-transform duration-200 hover:-translate-y-1 active:scale-95"
      onMouseEnter={() => !isActive && sound.playPop(380, 0.05)}
      onClick={handleTrigger}
      title="Letter P: WebRTC DataChannels (Sanchaya P2P)"
    >
      {/* Easter Egg Floating Badge */}
      {isActive && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white dark:bg-[#303134] text-[#1A73E8] dark:text-[#8AB4F8] shadow-lg rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap z-30 border border-blue-200 dark:border-blue-800 animate-bounce">
          ⚡ WebRTC Direct P2P Laser Connected!
        </div>
      )}

      <svg
        viewBox="0 0 72 90"
        className="w-14 sm:w-16 md:w-20 lg:w-24 h-20 sm:h-24 md:h-28 lg:h-32 drop-shadow-sm transition-all"
      >
        {/* Decorative doodle shadow */}
        <path
          d="M 18 15 L 18 78 M 18 15 C 38 15, 54 22, 54 38 C 54 54, 38 60, 18 60"
          fill="none"
          stroke="rgba(66, 133, 244, 0.2)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2, 3)"
        />

        {/* Main P Letter Stroke (Google Blue) */}
        <path
          d="M 18 15 L 18 78 M 18 15 C 38 15, 54 22, 54 38 C 54 54, 38 60, 18 60"
          fill="none"
          stroke="#4285F4"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors group-hover:stroke-[#1A73E8]"
        />

        {/* Hand-drawn sketchy doodle overlay */}
        <path
          d="M 19 18 C 36 17, 50 24, 50 38 C 50 51, 36 57, 19 57"
          fill="none"
          stroke="#8AB4F8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 3"
        />

        {/* WebRTC Node A (top loop) */}
        <circle
          cx="24"
          cy="38"
          r="4.5"
          className={`fill-[#FBBC05] stroke-white stroke-2 transition-all ${
            isActive ? 'animate-ping' : ''
          }`}
        />

        {/* WebRTC Node B (outer loop) */}
        <circle
          cx="48"
          cy="38"
          r="4.5"
          className={`fill-[#34A853] stroke-white stroke-2 transition-all ${
            isActive ? 'animate-ping' : ''
          }`}
        />

        {/* Laser Beam connecting nodes when active */}
        {isActive ? (
          <>
            <line
              x1="24"
              y1="38"
              x2="48"
              y2="38"
              stroke="#EA4335"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-pulse"
            />
            <line
              x1="24"
              y1="38"
              x2="48"
              y2="38"
              stroke="#FBBC05"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="4 3"
            />
          </>
        ) : (
          <line
            x1="27"
            y1="38"
            x2="45"
            y2="38"
            stroke="#DADCE0"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
        )}

        {/* Little plug doodle socket at base */}
        <rect x="13" y="74" width="10" height="5" rx="1.5" fill="#5F6368" />
        <line x1="16" y1="79" x2="16" y2="83" stroke="#5F6368" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="79" x2="20" y2="83" stroke="#5F6368" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Doodle Hint Tooltip on hover */}
      <span className="hidden group-hover:block absolute -bottom-7 left-1/2 -translate-x-1/2 bg-gray-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-20">
        P2P Laser (Click)
      </span>
    </div>
  );
};
