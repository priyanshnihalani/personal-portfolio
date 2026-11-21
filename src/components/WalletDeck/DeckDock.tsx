import React from 'react';
import { sound } from '../../utils/soundEngine';

export type DeckTab = 'home' | 'work' | 'about' | 'experience' | 'contact' | 'resume';

interface DeckDockProps {
  activeTab: DeckTab;
  onSelectTab: (tab: DeckTab) => void;
}

export const DeckDock: React.FC<DeckDockProps> = ({ activeTab, onSelectTab }) => {
  const tabs: { id: DeckTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
    { id: 'resume', label: 'Resume' },
  ];

  return (
    <div className="fixed bottom-6 inset-x-0 mx-auto w-max z-[100] px-4 select-none">
      <nav className="flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full bg-[#1C1C1E]/90 backdrop-blur-2xl border border-white/[0.12] shadow-2xl shadow-black/90 text-xs">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                sound.playPop(520, 0.05);
                onSelectTab(tab.id);
              }}
              className={`px-3.5 sm:px-4 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'text-[#86868B] hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
