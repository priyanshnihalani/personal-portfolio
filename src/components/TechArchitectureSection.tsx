import React, { useState } from 'react';
import { FEATURED_PROJECTS, TECH_ARCHITECTURE } from '../data/portfolioData';

// Map stack items to matching featured projects for interactive cross-highlighting
function getMatchingProjects(techItem: string): string[] {
  const normalized = techItem.toLowerCase();
  return FEATURED_PROJECTS.filter((proj) =>
    proj.stack.some((s) => {
      const sl = s.toLowerCase();
      return (
        normalized.includes(sl) ||
        sl.includes(normalized.split(' ')[0]) ||
        (normalized.includes('llama') && sl.includes('groq')) ||
        (normalized.includes('redis') && sl.includes('redis')) ||
        (normalized.includes('webrtc') && sl.includes('webrtc')) ||
        (normalized.includes('atomic') && sl.includes('postgresql'))
      );
    })
  ).map((p) => p.title);
}

export const TechArchitectureSection: React.FC = () => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const matchingProjects = hoveredTech ? getMatchingProjects(hoveredTech) : [];

  return (
    <section
      id="architecture"
      className="w-full max-w-[1440px] 3xl:max-w-[1720px] 4xl:max-w-[2040px] 5xl:max-w-[2320px] mx-auto px-5 sm:px-8 lg:px-14 3xl:px-20 py-20 sm:py-28 3xl:py-36 border-b border-black/[0.12]"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
        <div>
          <span className="block font-mono text-[11px] tracking-[0.22em] uppercase text-[#6B7280] mb-3">
            02 / Technical Architecture
          </span>
          <h2 className="text-4xl sm:text-5xl font-light tracking-[-0.03em] text-[#141414]">
            Systems & Stack
          </h2>
        </div>

        {/* Live Dependency Readout */}
        <div className="min-h-[40px] flex items-center sm:justify-end">
          {hoveredTech && matchingProjects.length > 0 ? (
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 bg-white border border-black/[0.12] animate-fade-slide-up">
              <span className="font-mono text-[11px] text-[#6B7280]">{hoveredTech} →</span>
              <span className="font-mono text-[11px] font-medium text-[#388E9C]">
                {matchingProjects.join(' • ')}
              </span>
            </div>
          ) : (
            <p className="text-sm text-[#52525B] max-w-md sm:text-right">
              Hover any primitive to inspect where it runs in production across featured systems.
            </p>
          )}
        </div>
      </div>

      {/* Four Minimalist Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/[0.12]">
        {TECH_ARCHITECTURE.map((col, idx) => (
          <div
            key={col.category}
            className="p-8 sm:p-9 border-r border-b border-black/[0.12] flex flex-col justify-between gap-6 hover:bg-black/[0.015] transition-colors"
          >
            <div>
              <span className="block text-3xl font-light tracking-[-0.04em] text-[#141414]/25 mb-3">
                0{idx + 1}
              </span>
              <h3 className="text-lg font-medium tracking-[-0.01em] text-[#141414] mb-6">
                {col.category}
              </h3>
              <ul className="space-y-3">
                {col.items.map((item) => {
                  const isHovered = hoveredTech === item;
                  const hasProjects = getMatchingProjects(item).length > 0;

                  return (
                    <li
                      key={item}
                      onMouseEnter={() => setHoveredTech(item)}
                      onMouseLeave={() => setHoveredTech(null)}
                      className={`text-[14px] transition-colors flex items-center justify-between gap-2.5 py-0.5 cursor-default ${
                        isHovered
                          ? 'text-[#141414] font-medium'
                          : 'text-[#52525B] hover:text-[#141414]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                            isHovered ? 'bg-[#388E9C]' : 'bg-black/25'
                          }`}
                        />
                        <span>{item}</span>
                      </span>
                      {hasProjects && isHovered && (
                        <span className="font-mono text-[10px] text-[#388E9C]">●</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
