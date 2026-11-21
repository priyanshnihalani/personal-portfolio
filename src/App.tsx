import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { DynamicIslandDock, DockTab } from './components/AppleKeynote/DynamicIslandDock';
import { AboutSlidePage } from './components/AppleKeynote/AboutSlidePage';
import { ExperienceSlidePage } from './components/AppleKeynote/ExperienceSlidePage';
import { ContactSlidePage } from './components/AppleKeynote/ContactSlidePage';
import { ResumeSlidePage } from './components/AppleKeynote/ResumeSlidePage';

export function App() {
  const [activeDockTab, setActiveDockTab] = useState<DockTab>('work');
  const [isAboutSlideOpen, setIsAboutSlideOpen] = useState(false);
  const [isExperienceSlideOpen, setIsExperienceSlideOpen] = useState(false);
  const [isContactSlideOpen, setIsContactSlideOpen] = useState(false);
  const [isResumeSlideOpen, setIsResumeSlideOpen] = useState(false);

  const handleSelectDockTab = (tab: DockTab) => {
    setActiveDockTab(tab);
    if (tab === 'work') {
      setIsAboutSlideOpen(false);
      setIsExperienceSlideOpen(false);
      setIsContactSlideOpen(false);
      setIsResumeSlideOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'about') {
      setIsExperienceSlideOpen(false);
      setIsContactSlideOpen(false);
      setIsResumeSlideOpen(false);
      setIsAboutSlideOpen(true);
    } else if (tab === 'experience') {
      setIsAboutSlideOpen(false);
      setIsContactSlideOpen(false);
      setIsResumeSlideOpen(false);
      setIsExperienceSlideOpen(true);
    } else if (tab === 'contact') {
      setIsAboutSlideOpen(false);
      setIsExperienceSlideOpen(false);
      setIsResumeSlideOpen(false);
      setIsContactSlideOpen(true);
    } else if (tab === 'resume') {
      setIsAboutSlideOpen(false);
      setIsExperienceSlideOpen(false);
      setIsContactSlideOpen(false);
      setIsResumeSlideOpen(true);
    }
  };

  const handleCloseAboutSlide = () => {
    setIsAboutSlideOpen(false);
    setActiveDockTab('work');
  };

  const handleCloseExperienceSlide = () => {
    setIsExperienceSlideOpen(false);
    setActiveDockTab('work');
  };

  const handleCloseContactSlide = () => {
    setIsContactSlideOpen(false);
    setActiveDockTab('work');
  };

  const handleCloseResumeSlide = () => {
    setIsResumeSlideOpen(false);
    setActiveDockTab('work');
  };

  return (
    <div className="w-full min-h-screen bg-[#0A0A0A] text-white selection:bg-white/20 selection:text-white relative overflow-x-hidden">
      {/* Full-Height Hero Section */}
      <HeroSection />

      {/* Slide-in About Page */}
      <AboutSlidePage
        isOpen={isAboutSlideOpen}
        onClose={handleCloseAboutSlide}
        onOpenExperienceModal={() => {
          setIsAboutSlideOpen(false);
          setIsExperienceSlideOpen(true);
          setActiveDockTab('experience');
        }}
        onOpenContactModal={() => {
          setIsAboutSlideOpen(false);
          setIsContactSlideOpen(true);
          setActiveDockTab('contact');
        }}
        onOpenResumeModal={() => {
          setIsAboutSlideOpen(false);
          setIsResumeSlideOpen(true);
          setActiveDockTab('resume');
        }}
      />

      {/* Slide-in Experience Page */}
      <ExperienceSlidePage
        isOpen={isExperienceSlideOpen}
        onClose={handleCloseExperienceSlide}
        onNavigateTab={(tab) => handleSelectDockTab(tab)}
      />

      {/* Slide-in Contact Page */}
      <ContactSlidePage
        isOpen={isContactSlideOpen}
        onClose={handleCloseContactSlide}
        onNavigateTab={(tab) => handleSelectDockTab(tab)}
        onOpenResumeModal={() => {
          setIsContactSlideOpen(false);
          setIsResumeSlideOpen(true);
          setActiveDockTab('resume');
        }}
      />

      {/* Slide-in Resume Page (05 / CURRICULUM VITAE) */}
      <ResumeSlidePage
        isOpen={isResumeSlideOpen}
        onClose={handleCloseResumeSlide}
        onNavigateTab={(tab) => handleSelectDockTab(tab)}
      />

      {/* Apple Layout Floating Dynamic Island Dock (Footer) */}
      <DynamicIslandDock
        activeTab={activeDockTab}
        onSelectTab={handleSelectDockTab}
      />
    </div>
  );
}

export default App;
