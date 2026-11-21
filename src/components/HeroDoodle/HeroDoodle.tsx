import React, { useState } from 'react';
import { DoodleLetterP } from './DoodleLetterP';
import { DoodleLetterR } from './DoodleLetterR';
import { DoodleLetterI } from './DoodleLetterI';
import { DoodleLetterY } from './DoodleLetterY';
import { DoodleLetterA } from './DoodleLetterA';
import { DoodleLetterN } from './DoodleLetterN';
import { DoodleLetterS } from './DoodleLetterS';
import { DoodleLetterH } from './DoodleLetterH';
import { triggerBurstConfetti } from '../../utils/confetti';
import { sound } from '../../utils/soundEngine';
import { Sparkles, Play, Award } from 'lucide-react';

interface HeroDoodleProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const HeroDoodle: React.FC<HeroDoodleProps> = ({ isDarkMode, onToggleTheme }) => {
  const [discoveredLetters, setDiscoveredLetters] = useState<Set<string>>(new Set());
  const [showCelebration, setShowCelebration] = useState(false);

  const handleLetterDiscovered = (letter: string) => {
    setDiscoveredLetters(prev => {
      const updated = new Set(prev);
      updated.add(letter);
      if (updated.size === 8 && !showCelebration) {
        setShowCelebration(true);
        triggerBurstConfetti(0.5, 0.4);
        sound.playFanfare();
      }
      return updated;
    });
  };

  const handlePlayAll = () => {
    sound.playFanfare();
    triggerBurstConfetti(0.5, 0.4);
    // Add all to discovered
    const all = new Set(['P', 'R', 'I', 'Y', 'A', 'N', 'S', 'H']);
    setDiscoveredLetters(all);
    setShowCelebration(true);
  };

  return (
    <div className="relative flex flex-col items-center justify-center pt-8 pb-4 px-4 select-none">
      {/* Playful Top Hand-drawn Subtitle */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-doodle text-xl md:text-2xl text-gray-500 dark:text-gray-400 rotate-[-2deg]">
          Today&apos;s Doodle celebrates
        </span>
        <span className="inline-flex items-center gap-1 bg-[#4285F4]/10 dark:bg-[#4285F4]/20 text-[#1A73E8] dark:text-[#8AB4F8] text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800">
          <Sparkles className="w-3.5 h-3.5 text-[#FBBC05] animate-spin" style={{ animationDuration: '4s' }} />
          Full-Stack Builder & Architect
        </span>
      </div>

      {/* The Core 8-Letter Interactive Doodle: P R I Y A N S H */}
      <div className="relative flex items-center justify-center gap-1 sm:gap-2 md:gap-3.5 lg:gap-5 flex-wrap max-w-full py-4 px-2">
        {/* Subtle decorative background glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500/5 via-green-500/5 to-yellow-500/5 blur-2xl rounded-full transform scale-90"></div>

        <DoodleLetterP onInteract={() => handleLetterDiscovered('P')} />
        <DoodleLetterR onInteract={() => handleLetterDiscovered('R')} />
        <DoodleLetterI
          isDarkMode={isDarkMode}
          onToggleTheme={onToggleTheme}
          onInteract={() => handleLetterDiscovered('I')}
        />
        <DoodleLetterY onInteract={() => handleLetterDiscovered('Y')} />
        <DoodleLetterA onInteract={() => handleLetterDiscovered('A')} />
        <DoodleLetterN onInteract={() => handleLetterDiscovered('N')} />
        <DoodleLetterS onInteract={() => handleLetterDiscovered('S')} />
        <DoodleLetterH onInteract={() => handleLetterDiscovered('H')} />
      </div>

      {/* Hand-drawn scribble helper arrow & Discovery Tracker */}
      <div className="mt-2 flex flex-col sm:flex-row items-center gap-3 text-xs text-gray-600 dark:text-gray-300">
        <div className="flex items-center gap-1.5 font-doodle text-base text-gray-500 dark:text-gray-400">
          <span>👆 Click each letter for live interactive easter eggs!</span>
        </div>

        <div className="flex items-center gap-2 bg-white dark:bg-[#303134] px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm">
          <Award className={`w-4 h-4 ${discoveredLetters.size === 8 ? 'text-[#34A853]' : 'text-[#FBBC05]'}`} />
          <span className="font-medium text-[11px]">
            Doodle Eggs Discovered: <strong className="text-[#4285F4]">{discoveredLetters.size}/8</strong>
          </span>

          {discoveredLetters.size < 8 && (
            <button
              onClick={handlePlayAll}
              className="ml-1 text-[10px] text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 underline flex items-center gap-0.5"
              title="Activate celebration"
            >
              <Play className="w-2.5 h-2.5" /> Unlock All
            </button>
          )}

          {discoveredLetters.size === 8 && (
            <span className="text-[10px] text-[#34A853] font-bold animate-pulse">
              🎉 Master Doodle Engineer!
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
