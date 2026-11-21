import React, { useState } from 'react';
import { SkillGroup, SpokenLanguage } from '../types/portfolio';
import { sound } from '../utils/soundEngine';
import { Code2, Layout, Server, Cloud, ShieldCheck, Languages, Check } from 'lucide-react';

interface SkillsMatrixProps {
  skillGroups: SkillGroup[];
  spokenLanguages: SpokenLanguage[];
  searchQuery: string;
}

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({
  skillGroups,
  spokenLanguages,
  searchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const getCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-[#FBBC05]" />;
      case 'Layout':
        return <Layout className="w-4 h-4 text-[#4285F4]" />;
      case 'Server':
        return <Server className="w-4 h-4 text-[#34A853]" />;
      case 'Cloud':
        return <Cloud className="w-4 h-4 text-[#EA4335]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-4 h-4 text-[#4285F4]" />;
      default:
        return <Code2 className="w-4 h-4 text-blue-500" />;
    }
  };

  const categories = ['All', ...skillGroups.map(g => g.category)];

  const filteredGroups = skillGroups.filter(group => {
    if (selectedCategory !== 'All' && group.category !== selectedCategory) {
      return false;
    }
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      group.category.toLowerCase().includes(query) ||
      group.description.toLowerCase().includes(query) ||
      group.skills.some(s => s.name.toLowerCase().includes(query))
    );
  });

  return (
    <section id="skills" className="w-full max-w-6xl mx-auto px-4 py-12 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05] animate-pulse"></span>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-gray-500 dark:text-gray-400 font-mono">
              Technical Arsenal & Polyglot
            </h2>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#202124] dark:text-[#E8EAED] mt-1">
            Skills & Languages Matrix
          </p>
        </div>

        <span className="font-doodle text-lg text-gray-500 dark:text-gray-400">
          Battle-tested in high-throughput environments ⚡
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => {
              sound.playPop(520, 0.04);
              setSelectedCategory(cat);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
              selectedCategory === cat
                ? 'bg-[#202124] dark:bg-white text-white dark:text-[#202124] border-transparent shadow-xs'
                : 'bg-white dark:bg-[#303134] text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Group Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {filteredGroups.map(group => (
          <div
            key={group.category}
            className="bg-white dark:bg-[#303134] rounded-2xl p-5 border border-gray-200 dark:border-gray-700/80 shadow-xs hover:shadow-md transition-all duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                  {getCategoryIcon(group.icon)}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#202124] dark:text-white">
                    {group.category}
                  </h3>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    {group.description}
                  </p>
                </div>
              </div>

              {/* Skill Micro-Badges */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {group.skills.map(skill => (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border transition-all ${
                      skill.highlight
                        ? 'bg-blue-50/60 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800 font-semibold shadow-2xs'
                        : 'bg-gray-50 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    {skill.highlight && <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>}
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between text-[11px] text-gray-400 font-mono">
              <span>{group.skills.length} skills</span>
              <span className="font-doodle text-xs text-blue-500">production-proven</span>
            </div>
          </div>
        ))}
      </div>

      {/* Spoken Languages Strip */}
      <div className="bg-white dark:bg-[#303134] rounded-2xl p-6 border border-gray-200 dark:border-gray-700/80 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <Languages className="w-5 h-5 text-[#4285F4]" />
          <h3 className="text-base font-bold text-[#202124] dark:text-white">
            Spoken Languages (Multilingual Communicator)
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {spokenLanguages.map(lang => (
            <div
              key={lang.language}
              className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xl">{lang.flagEmoji}</span>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-100/70 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                  {lang.nativeScript}
                </span>
              </div>
              <div>
                <div className="font-bold text-sm text-[#202124] dark:text-white">
                  {lang.language}
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400">
                  {lang.proficiency}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
