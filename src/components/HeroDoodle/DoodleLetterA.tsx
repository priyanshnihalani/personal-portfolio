import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';

interface LetterProps {
  onInteract?: () => void;
}

export const DoodleLetterA: React.FC<LetterProps> = ({ onInteract }) => {
  const [isRaining, setIsRaining] = useState(false);

  const handleTrigger = () => {
    setIsRaining(true);
    sound.playChime();
    onInteract?.();
    setTimeout(() => {
      setIsRaining(false);
    }, 2600);
  };

  return (
    <div
      className="relative group cursor-pointer select-none transition-transform duration-200 hover:-translate-y-1 active:scale-95"
      onMouseEnter={() => !isRaining && sound.playPop(580, 0.05)}
      onClick={handleTrigger}
      title="Letter A: AWS Cloud & CI/CD Pipeline"
    >
      {/* Floating AWS Badge */}
      {isRaining && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white dark:bg-[#303134] text-[#34A853] shadow-lg rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap z-30 border border-green-200 dark:border-green-800 animate-bounce flex items-center gap-1">
          <span>☁️ AWS CI/CD:</span>
          <span>Deploy Passed ✓</span>
        </div>
      )}

      {/* Falling green checkmarks animation overlay */}
      {isRaining && (
        <div className="absolute -bottom-8 inset-x-0 flex justify-around pointer-events-none z-20">
          <span className="text-[#34A853] text-sm font-bold animate-bounce" style={{ animationDelay: '0ms' }}>✓</span>
          <span className="text-[#34A853] text-sm font-bold animate-bounce" style={{ animationDelay: '150ms' }}>✓</span>
          <span className="text-[#34A853] text-sm font-bold animate-bounce" style={{ animationDelay: '300ms' }}>✓</span>
        </div>
      )}

      <svg
        viewBox="0 0 72 90"
        className="w-14 sm:w-16 md:w-20 lg:w-24 h-20 sm:h-24 md:h-28 lg:h-32 drop-shadow-sm transition-all"
      >
        {/* Soft shadow */}
        <path
          d="M 36 15 L 16 78 M 36 15 L 56 78 M 24 55 L 48 55"
          fill="none"
          stroke="rgba(52, 168, 83, 0.2)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2, 3)"
        />

        {/* Main A Stroke (Google Green) */}
        <path
          d="M 36 15 L 16 78 M 36 15 L 56 78 M 24 55 L 48 55"
          fill="none"
          stroke="#34A853"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors group-hover:stroke-[#188038]"
        />

        {/* Sketchy accent */}
        <path
          d="M 36 19 L 18 75 M 36 19 L 54 75"
          fill="none"
          stroke="#A8DAB5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 3"
        />

        {/* Cute AWS Cloud sitting atop the A peak */}
        <g transform="translate(20, 6)">
          <path
            d="M 8 16 C 5 16, 2 13.5, 2 10.5 C 2 8, 4 6, 6.5 5.5 C 7.5 2.5, 11 0.5, 15 0.5 C 19.5 0.5, 23 3, 24 6.5 C 26.5 7, 28.5 9, 28.5 11.5 C 28.5 14, 26.5 16, 23.5 16 Z"
            fill={isRaining ? "#E8F0FE" : "#FFFFFF"}
            stroke="#4285F4"
            strokeWidth="2"
            className="dark:fill-[#303134] transition-colors"
          />
          {/* AWS smile arrow doodle */}
          <path
            d="M 8 10 Q 15 14 22 10"
            fill="none"
            stroke="#FF9900"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <span className="hidden group-hover:block absolute -bottom-7 left-1/2 -translate-x-1/2 bg-gray-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-20">
        AWS Cloud (Click)
      </span>
    </div>
  );
};
