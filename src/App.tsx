import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { DynamicIslandDock, DockTab } from './components/AppleKeynote/DynamicIslandDock';
import { AboutSlidePage } from './components/AppleKeynote/AboutSlidePage';
import { ExperienceSlidePage } from './components/AppleKeynote/ExperienceSlidePage';
import { ContactSlidePage } from './components/AppleKeynote/ContactSlidePage';
import { ResumeModal } from './components/ResumeModal';
import { RESUME_DATA } from './data/resumeData';

export function App() {
  const [activeDockTab, setActiveDockTab] = useState<DockTab>('work');
  const [isAboutSlideOpen, setIsAboutSlideOpen] = useState(false);
  const [isExperienceSlideOpen, setIsExperienceSlideOpen] = useState(false);
  const [isContactSlideOpen, setIsContactSlideOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleSelectDockTab = (tab: DockTab) => {
    setActiveDockTab(tab);
    if (tab === 'work') {
      setIsAboutSlideOpen(false);
      setIsExperienceSlideOpen(false);
      setIsContactSlideOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'about') {
      setIsExperienceSlideOpen(false);
      setIsContactSlideOpen(false);
      setIsAboutSlideOpen(true);
    } else if (tab === 'experience') {
      setIsAboutSlideOpen(false);
      setIsContactSlideOpen(false);
      setIsExperienceSlideOpen(true);
    } else if (tab === 'contact') {
      setIsAboutSlideOpen(false);
      setIsExperienceSlideOpen(false);
      setIsContactSlideOpen(true);
    } else if (tab === 'resume') {
      setIsResumeOpen(true);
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

  return (
    <div className="w-full min-h-screen bg-[#0A0A0A] text-white selection:bg-white/20 selection:text-white relative overflow-x-hidden">
      {/* Full-Height Hero Section */}
      <HeroSection />

      {/* Slide-in About Page (02 / ABOUT PRIYANSH) */}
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
        onOpenResumeModal={() => setIsResumeOpen(true)}
      />

      {/* Slide-in Experience Page (03 / TRACK RECORD & EMPLOYMENT) */}
      <ExperienceSlidePage
        isOpen={isExperienceSlideOpen}
        onClose={handleCloseExperienceSlide}
        onNavigateTab={(tab) => handleSelectDockTab(tab)}
      />

      {/* Slide-in Contact Page (04 / GET IN TOUCH) */}
      <ContactSlidePage
        isOpen={isContactSlideOpen}
        onClose={handleCloseContactSlide}
        onNavigateTab={(tab) => handleSelectDockTab(tab)}
        onOpenResumeModal={() => setIsResumeOpen(true)}
      />

      {/* Apple Layout Floating Dynamic Island Dock (Footer) */}
      <DynamicIslandDock
        activeTab={activeDockTab}
        onSelectTab={handleSelectDockTab}
      />

      {/* Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => {
          setIsResumeOpen(false);
          setActiveDockTab(
            isContactSlideOpen
              ? 'contact'
              : isExperienceSlideOpen
              ? 'experience'
              : isAboutSlideOpen
              ? 'about'
              : 'work'
          );
        }}
        resumeData={RESUME_DATA}
      />
    </div>
  );
}

export default App;
