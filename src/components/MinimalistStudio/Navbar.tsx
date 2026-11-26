import React from 'react';
import { sound } from '../../utils/soundEngine';
import { Sun, Moon } from 'lucide-react';

export type StudioTab = 'projects' | 'about' | 'writing';

interface NavbarProps {
  activeTab: StudioTab;
  onTabChange: (tab: StudioTab) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  isDarkMode,
  onToggleTheme,
  onOpenContact,
}) => {
  const handleHomeClick = () => {
    sound.playPop(520, 0.04);
    if (activeTab !== 'projects') {
      onTabChange('projects');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProjectsClick = () => {
    sound.playPop(520, 0.04);
    if (activeTab !== 'projects') {
      onTabChange('projects');
      setTimeout(() => {
        const el = document.getElementById('projects') || document.getElementById('projects-header');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const el = document.getElementById('projects') || document.getElementById('projects-header');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleTabClick = (tab: StudioTab) => {
    sound.playPop(520, 0.04);
    onTabChange(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full pt-4 sm:pt-6 pb-4 select-none px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-28 4xl:px-36">
      <div className="w-full max-w-[1720px] 2xl:max-w-[1920px] 3xl:max-w-[2400px] 4xl:max-w-[3000px] 5xl:max-w-[3400px] mx-auto flex items-center justify-between gap-4 flex-wrap">
        
        {/* Left Navigation Pills */}
        <nav className="flex items-center gap-1 sm:gap-1.5 p-1 rounded-full bg-neutral-200/60 dark:bg-neutral-900/80 backdrop-blur-xl border border-neutral-300/60 dark:border-white/[0.08] text-xs font-medium text-neutral-600 dark:text-neutral-400 shadow-sm transition-colors">
          <button
            onClick={handleHomeClick}
            className={`px-3.5 sm:px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                : 'hover:text-black dark:hover:text-white'
            }`}
          >
            Priyansh Nihalani
          </button>

          <button
            onClick={handleProjectsClick}
            className="px-3 sm:px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer hover:text-black dark:hover:text-white text-neutral-700 dark:text-neutral-300 font-medium"
          >
            Projects
          </button>

          <button
            onClick={() => handleTabClick('writing')}
            className={`px-3 sm:px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
              activeTab === 'writing'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                : 'hover:text-black dark:hover:text-white'
            }`}
          >
            Writing
          </button>

          <button
            onClick={() => handleTabClick('about')}
            className={`px-3 sm:px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
              activeTab === 'about'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                : 'hover:text-black dark:hover:text-white'
            }`}
          >
            About
          </button>
        </nav>

        {/* Right Controls: Light / Dark Mode Toggle (Replaces EN / PT) + Open to Work Pill */}
        <div className="flex items-center gap-2">
          
          {/* Light / Dark Mode Switcher (User explicit instruction: "i don't want EN/PT instead add light mode dark mode") */}
          <div className="flex items-center p-1 rounded-full bg-neutral-200/60 dark:bg-neutral-900/80 backdrop-blur-xl border border-neutral-300/60 dark:border-white/[0.08] text-xs font-medium text-neutral-600 dark:text-neutral-400 shadow-sm transition-colors">
            <button
              onClick={() => {
                if (isDarkMode) {
                  sound.playPop(620, 0.04);
                  onToggleTheme();
                }
              }}
              className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full transition-all duration-200 cursor-pointer ${
                !isDarkMode
                  ? 'bg-neutral-900 text-white font-semibold shadow-sm'
                  : 'hover:text-white text-neutral-400'
              }`}
              title="Switch to Light Mode"
            >
              <Sun className="w-3 h-3" />
              <span className="text-[11px]">Light</span>
            </button>

            <button
              onClick={() => {
                if (!isDarkMode) {
                  sound.playPop(520, 0.04);
                  onToggleTheme();
                }
              }}
              className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full transition-all duration-200 cursor-pointer ${
                isDarkMode
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'hover:text-black text-neutral-600'
              }`}
              title="Switch to Dark Mode"
            >
              <Moon className="w-3 h-3" />
              <span className="text-[11px]">Dark</span>
            </button>
          </div>

          {/* Open to Work Pill */}
          <button
            onClick={() => {
              sound.playPop(580, 0.04);
              onOpenContact();
            }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-200/60 dark:bg-neutral-900/80 hover:bg-neutral-300/70 dark:hover:bg-neutral-800 backdrop-blur-xl border border-neutral-300/60 dark:border-white/[0.08] text-xs font-medium text-neutral-800 dark:text-neutral-200 shadow-sm transition-all cursor-pointer group"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[11px] whitespace-nowrap">Open to work</span>
          </button>
        </div>

      </div>
    </header>
  );
};
