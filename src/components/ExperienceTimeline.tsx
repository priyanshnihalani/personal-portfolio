import React, { useState } from 'react';
import { WorkExperienceItem } from '../types/portfolio';
import { sound } from '../utils/soundEngine';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, CheckCircle2, Building2 } from 'lucide-react';

interface ExperienceTimelineProps {
  experience: WorkExperienceItem[];
  searchQuery: string;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ experience, searchQuery }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // First job expanded by default

  const toggleExpand = (index: number) => {
    sound.playPop(480, 0.05);
    setExpandedIndex(prev => (prev === index ? null : index));
  };

  const filteredExperience = experience.filter(item => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      item.company.toLowerCase().includes(query) ||
      item.role.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.techStack.some(tech => tech.toLowerCase().includes(query)) ||
      item.keyWins.some(win => win.title.toLowerCase().includes(query) || win.description.toLowerCase().includes(query))
    );
  });

  return (
    <section id="experience" className="w-full max-w-6xl mx-auto px-4 py-12 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335] animate-pulse"></span>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-gray-500 dark:text-gray-400 font-mono">
              Professional Journey
            </h2>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#202124] dark:text-[#E8EAED] mt-1">
            Experience & High-Scale Deliveries
          </p>
        </div>

        <span className="font-doodle text-lg text-gray-500 dark:text-gray-400">
          From trainee to systems builder 🚀
        </span>
      </div>

      <div className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-4 sm:ml-6 space-y-8">
        {filteredExperience.map((job, index) => {
          const isExpanded = expandedIndex === index;
          return (
            <div key={job.company} className="relative pl-6 sm:pl-8 group">
              {/* Timeline Pin Node with Google Colors */}
              <div
                className={`absolute -left-[11px] top-1.5 w-5 h-5 rounded-full border-4 border-white dark:border-[#202124] transition-transform duration-200 group-hover:scale-125 ${
                  index === 0 ? 'bg-[#4285F4]' : 'bg-[#34A853]'
                }`}
              ></div>

              {/* Job Card */}
              <div className="bg-white dark:bg-[#303134] rounded-2xl border border-gray-200 dark:border-gray-700/80 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden">
                {/* Header Strip */}
                <div
                  onClick={() => toggleExpand(index)}
                  className="p-5 sm:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-bold text-[#202124] dark:text-white flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-blue-500" />
                        {job.company}
                      </h3>
                      {job.current && (
                        <span className="bg-blue-100 dark:bg-blue-900/40 text-[#1A73E8] dark:text-[#8AB4F8] text-[11px] font-semibold px-2 py-0.5 rounded-full">
                          Current System of Record
                        </span>
                      )}
                    </div>

                    <div className="text-sm font-semibold text-gray-600 dark:text-gray-300 mt-1 flex items-center gap-1.5">
                      <span>{job.role}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-normal">{job.type}</span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mt-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {job.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium">
                      {job.keyWins.length} Key Wins
                    </span>
                    <button
                      className="p-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                      aria-label={isExpanded ? 'Collapse' : 'Expand'}
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Collapsible Key Wins & Details */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-gray-100 dark:border-gray-700/60 bg-gray-50/30 dark:bg-gray-800/20">
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">
                      {job.summary}
                    </p>

                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 font-mono">
                      Quantified Production Key Wins:
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-6">
                      {job.keyWins.map((win, idx) => (
                        <div
                          key={idx}
                          className="bg-white dark:bg-[#303134] p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xs hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                              {win.title}
                            </span>
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex-shrink-0">
                              {win.impact}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                            {win.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Employed */}
                    <div>
                      <span className="text-[11px] font-mono text-gray-500 dark:text-gray-400 block mb-2 font-semibold">
                        Core Technologies:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {job.techStack.map(tech => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-2 py-0.5 bg-white dark:bg-[#303134] text-gray-700 dark:text-gray-300 rounded border border-gray-200 dark:border-gray-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
