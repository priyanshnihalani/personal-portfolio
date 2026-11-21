import React, { useState, useEffect } from 'react';
import { Search, X, Sparkles, Dices, ArrowDown } from 'lucide-react';
import { sound } from '../utils/soundEngine';

interface SearchSectionProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onFeelingLucky: () => void;
  totalFilteredCount: number;
}

const PLACEHOLDER_SUGGESTIONS = [
  "Search: 'WebRTC P2P DataChannels'...",
  "Search: 'Groq AI & Live ATS Scoring'...",
  "Search: '99% Financial Reconciliation'...",
  "Search: 'Socket.IO & Real-Time Dashboards'...",
  "Search: 'PostgreSQL & Prisma ORM'...",
  "Search: 'Puppeteer PDF Automation'...",
  "Search: 'Redis Caching & Async Queues'...",
  "Search: 'Techrover Solutions'...",
];

export const SearchSection: React.FC<SearchSectionProps> = ({
  searchQuery,
  setSearchQuery,
  onFeelingLucky,
  totalFilteredCount,
}) => {
  const [currentPlaceholderIndex, setCurrentPlaceholderIndex] = useState(0);
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for Google Search input placeholder
  useEffect(() => {
    const fullText = PLACEHOLDER_SUGGESTIONS[currentPlaceholderIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && displayedPlaceholder === fullText) {
      // Pause before deleting
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedPlaceholder === "") {
      setIsDeleting(false);
      setCurrentPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDER_SUGGESTIONS.length);
    } else {
      const speed = isDeleting ? 30 : 60;
      timer = setTimeout(() => {
        setDisplayedPlaceholder((prev) =>
          isDeleting ? fullText.substring(0, prev.length - 1) : fullText.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayedPlaceholder, isDeleting, currentPlaceholderIndex]);

  const handleClear = () => {
    sound.playPop(440, 0.05);
    setSearchQuery("");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleScrollToJourney = () => {
    sound.playPop(520, 0.08);
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickFilters = ["All", "WebRTC", "Groq AI", "Socket.IO", "Redis", "PostgreSQL", "Puppeteer"];

  return (
    <div className="w-full max-w-2xl mx-auto px-4 mt-2 mb-8 flex flex-col items-center">
      {/* Google-style search input container */}
      <div className="w-full relative group">
        <div className="relative flex items-center bg-white dark:bg-[#303134] rounded-full border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md focus-within:shadow-md transition-all duration-200 px-4 py-2.5 sm:py-3 group-hover:border-blue-300 dark:group-hover:border-blue-600">
          <Search className="w-5 h-5 text-gray-400 dark:text-gray-500 mr-3 flex-shrink-0" />

          <input
            type="text"
            value={searchQuery}
            onChange={handleInputChange}
            placeholder={displayedPlaceholder || "Search Priyansh's work..."}
            className="w-full bg-transparent text-[#202124] dark:text-[#E8EAED] placeholder-gray-400 dark:placeholder-gray-500 text-sm sm:text-base focus:outline-none"
            aria-label="Search skills, projects, and career wins"
          />

          {searchQuery && (
            <button
              onClick={handleClear}
              className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors mr-2"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Google colors playful sparkle indicator */}
          <div className="flex items-center gap-1 pl-2 border-l border-gray-200 dark:border-gray-700">
            <span className="w-2 h-2 rounded-full bg-[#4285F4]"></span>
            <span className="w-2 h-2 rounded-full bg-[#EA4335]"></span>
            <span className="w-2 h-2 rounded-full bg-[#FBBC05]"></span>
            <span className="w-2 h-2 rounded-full bg-[#34A853]"></span>
          </div>
        </div>

        {/* Live Search Match Counter */}
        {searchQuery.trim() !== "" && (
          <div className="absolute -bottom-6 left-5 text-[11px] font-mono text-gray-500 dark:text-gray-400 flex items-center gap-1.5 animate-fadeIn">
            <Sparkles className="w-3 h-3 text-[#34A853]" />
            Found {totalFilteredCount} matching results for &ldquo;{searchQuery}&rdquo;
          </div>
        )}
      </div>

      {/* Google-style Action Buttons */}
      <div className="flex items-center justify-center gap-3 mt-6 sm:mt-7 flex-wrap">
        <button
          onClick={handleScrollToJourney}
          className="bg-[#F8F9FA] dark:bg-[#303134] hover:bg-[#F1F3F4] dark:hover:bg-[#3C4043] text-[#3C4043] dark:text-[#E8EAED] border border-transparent hover:border-gray-200 dark:hover:border-gray-600 rounded-md px-4 py-2 text-sm font-medium transition-all duration-150 shadow-sm hover:shadow flex items-center gap-2 group cursor-pointer active:scale-95"
        >
          <span>Explore Journey</span>
          <ArrowDown className="w-3.5 h-3.5 text-gray-500 group-hover:translate-y-0.5 transition-transform" />
        </button>

        <button
          onClick={onFeelingLucky}
          className="bg-[#F8F9FA] dark:bg-[#303134] hover:bg-[#F1F3F4] dark:hover:bg-[#3C4043] text-[#3C4043] dark:text-[#E8EAED] border border-transparent hover:border-gray-200 dark:hover:border-gray-600 rounded-md px-4 py-2 text-sm font-medium transition-all duration-150 shadow-sm hover:shadow flex items-center gap-2 cursor-pointer active:scale-95 text-[#1A73E8] dark:text-[#8AB4F8]"
        >
          <span>I&apos;m Feeling Lucky</span>
          <Dices className="w-4 h-4 text-[#EA4335] animate-spin" style={{ animationDuration: '6s' }} />
        </button>
      </div>

      {/* Quick Filter Tag Chips */}
      <div className="flex items-center justify-center gap-1.5 mt-5 flex-wrap">
        <span className="text-[11px] font-doodle text-gray-500 dark:text-gray-400 mr-1">Trending:</span>
        {quickFilters.map((tag) => {
          const isSelected = (tag === "All" && searchQuery === "") || searchQuery.toLowerCase() === tag.toLowerCase();
          return (
            <button
              key={tag}
              onClick={() => {
                sound.playPop(480, 0.04);
                setSearchQuery(tag === "All" ? "" : tag);
              }}
              className={`text-xs px-2.5 py-1 rounded-full transition-all border ${
                isSelected
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-[#1A73E8] dark:text-[#8AB4F8] border-blue-300 dark:border-blue-700 font-semibold shadow-xs'
                  : 'bg-white dark:bg-[#202124] text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
};
