import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { DynamicIslandDock, DockTab } from './components/AppleKeynote/DynamicIslandDock';
import { AboutSlidePage } from './components/AppleKeynote/AboutSlidePage';
import { AppleExperienceModal } from './components/AppleKeynote/AppleExperienceModal';
import { AppleContactModal } from './components/AppleKeynote/AppleContactModal';
import { ResumeModal } from './components/ResumeModal';
import { RESUME_DATA } from './data/resumeData';

export function App() {
  const [activeDockTab, setActiveDockTab] = useState<DockTab>('work');
  const [isAboutSlideOpen, setIsAboutSlideOpen] = useState(false);
  const [isExperienceOpen, setIsExperienceOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleSelectDockTab = (tab: DockTab) => {
    setActiveDockTab(tab);
    if (tab === 'work') {
      setIsAboutSlideOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'about') {
      setIsAboutSlideOpen(true);
    } else if (tab === 'experience') {
      setIsExperienceOpen(true);
    } else if (tab === 'contact') {
      setIsContactOpen(true);
    } else if (tab === 'resume') {
      setIsResumeOpen(true);
    }
  };

  const handleCloseAboutSlide = () => {
    setIsAboutSlideOpen(false);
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
      />

      {/* Apple Layout Floating Dynamic Island Dock (Footer) */}
      <DynamicIslandDock
        activeTab={activeDockTab}
        onSelectTab={handleSelectDockTab}
      />

      {/* Experience & Contact Modals */}
      <AppleExperienceModal
        isOpen={isExperienceOpen}
        onClose={() => {
          setIsExperienceOpen(false);
          setActiveDockTab(isAboutSlideOpen ? 'about' : 'work');
        }}
      />

      <AppleContactModal
        isOpen={isContactOpen}
        onClose={() => {
          setIsContactOpen(false);
          setActiveDockTab(isAboutSlideOpen ? 'about' : 'work');
        }}
      />

      {/* Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => {
          setIsResumeOpen(false);
          setActiveDockTab(isAboutSlideOpen ? 'about' : 'work');
        }}
        resumeData={RESUME_DATA}
      />
    </div>
  );
}

export default App;
