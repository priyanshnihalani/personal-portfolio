import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';

interface LetterProps {
  onInteract?: () => void;
}

export const DoodleLetterS: React.FC<LetterProps> = ({ onInteract }) => {
  const [isPulsing, setIsPulsing] = useState(false);

  const handleTrigger = () => {
    setIsPulsing(true);
    sound.playRadar();
    onInteract?.();
    setTimeout(() => {
      setIsPulsing(false);
    }, 2500);
  };

  return (
    <div
      className="relative group cursor-pointer select-none transition-transform duration-200 hover:-translate-y-1 active:scale-95"
      onMouseEnter={() => !isPulsing && sound.playPop(700, 0.05)}
      onClick={handleTrigger}
      title="Letter S: Socket.IO Real-Time Radar Wave"
    >
      {/* Floating Socket.IO Badge */}
      {isPulsing && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white dark:bg-[#303134] text-[#010101] dark:text-white shadow-lg rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap z-30 border border-gray-300 dark:border-gray-700 animate-bounce flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
          <span>Socket.IO: Sub-50ms Telemetry</span>
        </div>
      )}

      <svg
        viewBox="0 0 72 90"
        className="w-14 sm:w-16 md:w-20 lg:w-24 h-20 sm:h-24 md:h-28 lg:h-32 drop-shadow-sm transition-all"
      >
        {/* Soft shadow */}
        <path
          d="M 52 24 C 52 14, 20 14, 20 32 C 20 52, 52 46, 52 64 C 52 82, 20 80, 18 68"
          fill="none"
          stroke="rgba(251, 188, 5, 0.2)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2, 3)"
        />

        {/* Main S Stroke (Google Yellow) */}
        <path
          d="M 52 24 C 52 14, 20 14, 20 32 C 20 52, 52 46, 52 64 C 52 82, 20 80, 18 68"
          fill="none"
          stroke="#FBBC05"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors group-hover:stroke-[#F9AB00]"
        />

        {/* Sketchy accent */}
        <path
          d="M 49 25 C 49 17, 23 17, 23 32 C 23 49, 49 48, 49 63 C 49 77, 23 76, 21 68"
          fill="none"
          stroke="#FEEFC3"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 3"
        />

        {/* Socket.IO Real-time Radar wave radiating from center waist of S */}
        <g transform="translate(36, 45)">
          {/* Central emitter node */}
          <circle cx="0" cy="0" r="3.5" fill="#010101" className="dark:fill-white" />

          {/* Concentric radar rings */}
          <circle
            cx="0"
            cy="0"
            r="8"
            fill="none"
            stroke="#4285F4"
            strokeWidth="1.5"
            className={isPulsing ? 'animate-ping' : 'opacity-40'}
          />
          <circle
            cx="0"
            cy="0"
            r="15"
            fill="none"
            stroke="#34A853"
            strokeWidth="1.5"
            strokeDasharray="3 2"
            className={isPulsing ? 'animate-pulse' : 'opacity-30'}
          />
          {isPulsing && (
            <circle
              cx="0"
              cy="0"
              r="22"
              fill="none"
              stroke="#EA4335"
              strokeWidth="1.5"
              className="animate-ping"
            />
          )}
        </g>
      </svg>

      <span className="hidden group-hover:block absolute -bottom-7 left-1/2 -translate-x-1/2 bg-gray-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-20">
        Radar Waves (Click)
      </span>
    </div>
  );
};
