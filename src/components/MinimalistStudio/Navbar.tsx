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
    <header className="sticky top-0 z-50 w-full pt-4 sm:pt-6 pb-3 select-none px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-28 4xl:px-36 pointer-events-none">
      <div className="w-full max-w-[1720px] 2xl:max-w-[1920px] 3xl:max-w-[2400px] 4xl:max-w-[3000px] 5xl:max-w-[3400px] mx-auto flex items-center justify-between gap-3 flex-wrap">
        
        {/* Left Navigation Pills */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center gap-1 p-1 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-2xl border border-neutral-200/90 dark:border-white/[0.08] text-xs font-medium text-neutral-600 dark:text-neutral-400 shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.35)] transition-colors"
        >
          <button
            onClick={handleHomeClick}
            className={`px-3.5 sm:px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${
              activeTab === 'projects'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                : 'hover:text-neutral-950 dark:hover:text-white'
            }`}
          >
            Priyansh Nihalani
          </button>

          <button
            onClick={handleProjectsClick}
            className="px-3 sm:px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-white/[0.06] text-neutral-700 dark:text-neutral-300 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
          >
            Projects
          </button>

          <button
            onClick={() => handleTabClick('writing')}
            className={`px-3 sm:px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${
              activeTab === 'writing'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                : 'hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-white/[0.06]'
            }`}
          >
            Writing
          </button>

          <button
            onClick={() => handleTabClick('about')}
            className={`px-3 sm:px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${
              activeTab === 'about'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                : 'hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-white/[0.06]'
            }`}
          >
            About
          </button>
        </nav>

        {/* Right Controls: Light / Dark Mode Toggle + Open to Work Pill */}
        <div className="pointer-events-auto flex items-center gap-2">
          
          {/* Light / Dark Mode Switcher */}
          <div
            role="group"
            aria-label="Theme switcher"
            className="flex items-center p-1 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-2xl border border-neutral-200/90 dark:border-white/[0.08] text-xs font-medium text-neutral-600 dark:text-neutral-400 shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.35)] transition-colors"
          >
            <button
              onClick={() => {
                if (isDarkMode) {
                  sound.playPop(620, 0.04);
                  onToggleTheme();
                }
              }}
              aria-pressed={!isDarkMode}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none ${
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
              aria-pressed={isDarkMode}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none ${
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
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white/80 dark:bg-neutral-900/80 hover:bg-white dark:hover:bg-neutral-800 backdrop-blur-2xl border border-neutral-200/90 dark:border-white/[0.08] hover:border-emerald-500/40 dark:hover:border-emerald-400/30 text-xs font-medium text-neutral-800 dark:text-neutral-200 shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.35)] transition-all duration-200 cursor-pointer group active:scale-[0.98]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[11px] font-medium whitespace-nowrap">Open to work</span>
          </button>
        </div>

      </div>
    </header>
  );
};
