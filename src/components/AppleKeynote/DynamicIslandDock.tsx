import React from 'react';
import { sound } from '../../utils/soundEngine';
import { ArrowUpRight } from 'lucide-react';

export type DockTab = 'work' | 'about' | 'experience' | 'contact' | 'resume';

interface DynamicIslandDockProps {
  activeTab: DockTab;
  onSelectTab: (tab: DockTab) => void;
}

export const DynamicIslandDock: React.FC<DynamicIslandDockProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const handleTabClick = (tab: DockTab) => {
    sound.playPop(520, 0.05);
    onSelectTab(tab);
  };

  return (
    <div className="fixed bottom-6 inset-x-0 mx-auto w-max z-40 px-4">
      {/* Dynamic Island Floating Glassmorphic Pill */}
      <nav className="flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full bg-[#1C1C1E]/90 backdrop-blur-2xl border border-white/[0.12] shadow-2xl shadow-black/80 text-xs select-none">
        {/* [ Work ] Active Pill */}
        <button
          onClick={() => handleTabClick('work')}
          className={`px-4 sm:px-5 py-2 rounded-full font-semibold transition-all duration-200 cursor-pointer ${
            activeTab === 'work'
              ? 'bg-white text-black shadow-md'
              : 'text-[#86868B] hover:text-white hover:bg-white/[0.06]'
          }`}
        >
          Work
        </button>

        {/* [ About ] */}
        <button
          onClick={() => handleTabClick('about')}
          className={`px-3.5 sm:px-4 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer ${
            activeTab === 'about'
              ? 'bg-white text-black shadow-md'
              : 'text-[#86868B] hover:text-white hover:bg-white/[0.06]'
          }`}
        >
          About
        </button>

        {/* [ Experience ] */}
        <button
          onClick={() => handleTabClick('experience')}
          className={`px-3.5 sm:px-4 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer ${
            activeTab === 'experience'
              ? 'bg-white text-black shadow-md'
              : 'text-[#86868B] hover:text-white hover:bg-white/[0.06]'
          }`}
        >
          Experience
        </button>

        {/* [ Contact ] */}
        <button
          onClick={() => handleTabClick('contact')}
          className={`px-3.5 sm:px-4 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer ${
            activeTab === 'contact'
              ? 'bg-white text-black shadow-md'
              : 'text-[#86868B] hover:text-white hover:bg-white/[0.06]'
          }`}
        >
          Contact
        </button>

        {/* [ Resume ] */}
        <button
          onClick={() => handleTabClick('resume')}
          className={`px-3.5 sm:px-4 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer ${
            activeTab === 'resume'
              ? 'bg-white text-black shadow-md font-semibold'
              : 'text-[#86868B] hover:text-white hover:bg-white/[0.06]'
          }`}
        >
          Resume
        </button>
      </nav>
    </div>
  );
};
