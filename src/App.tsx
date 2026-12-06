import React, { useState, useEffect } from 'react';
import { Navbar, StudioTab } from './components/MinimalistStudio/Navbar';
import { ProjectsView } from './components/MinimalistStudio/ProjectsView';
import { AboutView } from './components/MinimalistStudio/AboutView';
import { WritingView } from './components/MinimalistStudio/WritingView';
import { ContactModal } from './components/MinimalistStudio/ContactModal';
import { FogOverlay } from './components/MinimalistStudio/FogOverlay';

export function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>('projects');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false); // Starts in light mode matching the user's reference images!
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [writingArticleIndex, setWritingArticleIndex] = useState<number>(0);

  // Sync dark class on document.documentElement for Tailwind dark mode
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleOpenWriting = (chapterIndex = 0) => {
    setWritingArticleIndex(chapterIndex);
    setActiveTab('writing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="min-h-screen w-full bg-[#FAFAFC] dark:bg-[#09090B] text-neutral-900 dark:text-white transition-colors duration-300 dot-grid font-sans relative flex flex-col selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black">
        
        {/* Top Pill Navigation Header (With Light/Dark Toggle and Open to Work) */}
        <Navbar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode((prev) => !prev)}
          onOpenContact={() => setContactOpen(true)}
        />

        {/* Main Viewport Content Area */}
        <main className="flex-1 w-full">
          {activeTab === 'projects' && (
            <ProjectsView
              onOpenWriting={handleOpenWriting}
              onOpenContact={() => setContactOpen(true)}
            />
          )}

          {activeTab === 'about' && (
            <AboutView onOpenContact={() => setContactOpen(true)} />
          )}

          {activeTab === 'writing' && (
            <WritingView initialArticleIndex={writingArticleIndex} />
          )}
        </main>

        {/* Contact & Executive Dossier Modal (Triggered by 'Open to Work') */}
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>

      {/* Separate Front Fog Overlay Div */}
      <FogOverlay />
    </>
  );
}

export default App;
