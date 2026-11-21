import React, { useState, useEffect } from 'react';
import { RESUME_DATA } from './data/resumeData';
import { Navbar } from './components/Navbar';
import { HeroDoodle } from './components/HeroDoodle/HeroDoodle';
import { SearchSection } from './components/SearchSection';
import { MetricsRibbon } from './components/MetricsRibbon';
import { ProjectsSection } from './components/Projects/ProjectsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { FeelingLuckyModal } from './components/FeelingLuckyModal';
import { sound } from './utils/soundEngine';
import { triggerDoodleConfetti } from './utils/confetti';

export function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);
  const [isLuckyModalOpen, setIsLuckyModalOpen] = useState<boolean>(false);
  const [luckyEventIndex, setLuckyEventIndex] = useState<number>(0);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('doodle_theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    setIsDarkMode(initialDark);
    if (initialDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const handleToggleTheme = () => {
    setIsDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('doodle_theme', next ? 'dark' : 'light');
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  const handleFeelingLucky = () => {
    sound.playFanfare();
    triggerDoodleConfetti();
    setLuckyEventIndex(prev => prev + 1);
    setIsLuckyModalOpen(true);
  };

  // Calculate matching items for the search result counter
  const totalFilteredProjects = RESUME_DATA.projects.filter(p => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.techStack.some(t => t.toLowerCase().includes(q))
    );
  }).length;

  const totalFilteredSkills = RESUME_DATA.skillGroups.reduce((acc, g) => {
    if (!searchQuery.trim()) return acc;
    const q = searchQuery.toLowerCase();
    const matchingInGroup = g.skills.filter(s => s.name.toLowerCase().includes(q)).length;
    return acc + matchingInGroup;
  }, 0);

  const totalFilteredResults = totalFilteredProjects + totalFilteredSkills;

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#1E1F22] text-[#202124] dark:text-[#E8EAED] transition-colors duration-300 relative doodle-grid">
      {/* Top Navigation Bar */}
      <Navbar
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

      <main className="relative">
        {/* The Hero: "PRIYANSH" Interactive Google Doodle Logo */}
        <HeroDoodle
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {/* Google-Style Search & Feeling Lucky Experience */}
        <SearchSection
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onFeelingLucky={handleFeelingLucky}
          totalFilteredCount={totalFilteredResults}
        />

        {/* High-Impact Metrics Ribbon (99% Recon, 70% Manpower, $7/user/mo) */}
        <MetricsRibbon metrics={RESUME_DATA.metrics} />

        {/* Interactive Project Cards (Profiliio AI Resume Builder & Sanchaya P2P) */}
        <ProjectsSection
          projects={RESUME_DATA.projects}
          searchQuery={searchQuery}
        />

        {/* Career Journey Timeline (Techrover Solutions & Avadh Web) */}
        <ExperienceTimeline
          experience={RESUME_DATA.experience}
          searchQuery={searchQuery}
        />

        {/* Skills & Polyglot Languages Matrix */}
        <SkillsMatrix
          skillGroups={RESUME_DATA.skillGroups}
          spokenLanguages={RESUME_DATA.spokenLanguages}
          searchQuery={searchQuery}
        />
      </main>

      {/* Footer & Interactive Guestbook Canvas */}
      <Footer
        resumeData={RESUME_DATA}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

      {/* Modals */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        resumeData={RESUME_DATA}
      />

      <FeelingLuckyModal
        isOpen={isLuckyModalOpen}
        onClose={() => setIsLuckyModalOpen(false)}
        onOpenResumeModal={() => {
          setIsLuckyModalOpen(false);
          setIsResumeModalOpen(true);
        }}
        luckyEventIndex={luckyEventIndex}
      />
    </div>
  );
}

export default App;
