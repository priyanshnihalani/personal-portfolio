import React, { useState, useEffect } from 'react';
import { HeroDeckSection } from './components/WalletDeck/HeroDeckSection';
import { Card1Work } from './components/WalletDeck/Card1Work';
import { Card2About } from './components/WalletDeck/Card2About';
import { Card3Experience } from './components/WalletDeck/Card3Experience';
import { Card4ContactResume } from './components/WalletDeck/Card4ContactResume';
import { DeckDock, DeckTab } from './components/WalletDeck/DeckDock';

export function App() {
  const [activeTab, setActiveTab] = useState<DeckTab>('home');

  const handleSelectTab = (tab: DeckTab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'work') {
      const el = document.getElementById('section-work');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    } else if (tab === 'about') {
      const el = document.getElementById('section-about');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    } else if (tab === 'experience') {
      const el = document.getElementById('section-experience');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 160;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    } else if (tab === 'contact') {
      const el = document.getElementById('section-contact');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 200;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    } else if (tab === 'resume') {
      const el = document.getElementById('section-resume');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 200;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const handleScrollToDeck = () => {
    handleSelectTab('work');
  };

  // Scroll spy to update active pill highlight based on visible card
  useEffect(() => {
    const handleScroll = () => {
      const cards: { id: string; tab: DeckTab }[] = [
        { id: 'section-contact', tab: 'contact' },
        { id: 'section-experience', tab: 'experience' },
        { id: 'section-about', tab: 'about' },
        { id: 'section-work', tab: 'work' },
        { id: 'section-hero', tab: 'home' },
      ];

      for (const card of cards) {
        const el = document.getElementById(card.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250) {
            setActiveTab(card.tab);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#000000] text-white selection:bg-white/20 selection:text-white relative">
      {/* The 5-Card Stacking Deck (Including Hero Section as Card 0) */}
      <main className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-48 pt-6">
        {/* Card 0: Hero / Identity (sticky top: 30px | #0A0A0E) */}
        <HeroDeckSection onScrollToDeck={handleScrollToDeck} />

        {/* Card 1: Featured Work (sticky top: 70px | #111115) */}
        <Card1Work />

        {/* Card 2: About Me (sticky top: 110px | #14141A) */}
        <Card2About />

        {/* Card 3: Experience Ledger (sticky top: 150px | #181820) */}
        <Card3Experience />

        {/* Card 4: Get In Touch & Resume (sticky top: 190px | #1D1D26) */}
        <Card4ContactResume />
      </main>

      {/* Persistent Floating Bottom Dock */}
      <DeckDock activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}

export default App;
