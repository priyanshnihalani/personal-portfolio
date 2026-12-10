import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { TechArchitectureSection } from './components/TechArchitectureSection';
import { CareerSection } from './components/CareerSection';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { FEATURED_PROJECTS } from './data/portfolioData';

export function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);

  const handlePrev = () => {
    setActiveProjectIndex((prev) =>
      prev === 0 ? FEATURED_PROJECTS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveProjectIndex((prev) =>
      prev === FEATURED_PROJECTS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] text-[#141414] font-sans">
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main>
        <HeroSection
          projects={FEATURED_PROJECTS}
          activeIndex={activeProjectIndex}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelectProject={setActiveProjectIndex}
        />

        <FeaturedProjectsSection
          projects={FEATURED_PROJECTS}
          activeIndex={activeProjectIndex}
          onSelectProject={setActiveProjectIndex}
        />

        <TechArchitectureSection />

        <CareerSection />
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

export default App;
