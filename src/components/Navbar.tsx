import React, { useState } from 'react';
import { Volume2, VolumeX, Download, Sun, Moon, Menu, X, Sparkles } from 'lucide-react';
import { sound } from '../utils/soundEngine';

interface NavbarProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenResumeModal: () => void;
  onToggleAesthetic?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isDarkMode,
  onToggleTheme,
  onOpenResumeModal,
  onToggleAesthetic,
}) => {
  const [isMuted, setIsMuted] = useState(sound.getMuted());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavLinkClick = (href: string) => {
    sound.playPop(520, 0.05);
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-[#1E1F22]/80 border-b border-gray-200/60 dark:border-gray-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Google Minimalist Brand Logo */}
        <a
          href="#"
          onClick={() => sound.playPop(620, 0.05)}
          className="flex items-center gap-2 group"
        >
          <div className="flex items-center gap-1 font-bold text-lg tracking-tight">
            <span className="text-[#4285F4]">P</span>
            <span className="text-[#EA4335]">r</span>
            <span className="text-[#FBBC05]">i</span>
            <span className="text-[#4285F4]">y</span>
            <span className="text-[#34A853]">a</span>
            <span className="text-[#EA4335]">n</span>
            <span className="text-[#4285F4]">s</span>
            <span className="text-[#34A853]">h</span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hidden sm:inline-block">
            doodle.portfolio
          </span>
        </a>

        {/* Right Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-5 text-sm font-medium text-gray-600 dark:text-gray-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavLinkClick(link.href);
                }}
                className="hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] transition-colors relative py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 border-l border-gray-200 dark:border-gray-700 pl-4">
            {/* Doodle Sound Toggle */}
            <button
              onClick={handleToggleSound}
              className={`p-2 rounded-full border transition-all ${
                !isMuted
                  ? 'bg-blue-50 dark:bg-blue-900/40 text-[#1A73E8] dark:text-[#8AB4F8] border-blue-200 dark:border-blue-800 shadow-2xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400 border-gray-200 dark:border-gray-700'
              }`}
              title={isMuted ? 'Unmute Doodle SFX' : 'Mute Doodle SFX'}
              aria-label="Toggle Sound"
            >
              {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Theme Toggle (Day / Neon Night) */}
            <button
              onClick={() => {
                sound.playSwitch();
                onToggleTheme();
              }}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:text-yellow-500 transition-colors"
              title={isDarkMode ? 'Day Sketch Mode' : 'Cozy Neon Night Mode'}
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Switch to Apple Keynote Showcase */}
            {onToggleAesthetic && (
              <button
                onClick={() => {
                  sound.playPop(520, 0.08);
                  onToggleAesthetic();
                }}
                className="bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                title="Switch to Apple Keynote Showcase"
              >
                <span> Keynote View</span>
              </button>
            )}

            {/* Download Resume Pill Button */}
            <button
              onClick={() => {
                sound.playPop(580, 0.08);
                onOpenResumeModal();
              }}
              className="bg-[#1A73E8] hover:bg-[#1557B0] text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 shadow-xs hover:shadow transition-all cursor-pointer active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={handleToggleSound}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
            aria-label="Sound Toggle"
          >
            {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={onToggleTheme}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
            aria-label="Theme Toggle"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {onToggleAesthetic && (
            <button
              onClick={onToggleAesthetic}
              className="px-2.5 py-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-[11px] font-bold"
            >
               Keynote
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            aria-label="Open Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#1E1F22] border-b border-gray-200 dark:border-gray-800 px-4 pt-3 pb-5 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavLinkClick(link.href);
                }}
                className="text-sm font-medium py-2 px-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResumeModal();
              }}
              className="w-full bg-[#1A73E8] text-white py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
