import React, { useState } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { ADDITIONAL_BUILD, FeaturedProject } from '../data/portfolioData';

interface FeaturedProjectsSectionProps {
  projects: FeaturedProject[];
  activeIndex: number;
  onSelectProject: (index: number) => void;
}

export const FeaturedProjectsSection: React.FC<FeaturedProjectsSectionProps> = ({
  projects,
  activeIndex,
  onSelectProject,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(projects[0]?.id ?? null);

  const handleCardClick = (index: number, id: string) => {
    onSelectProject(index);
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="w-full max-w-[1440px] 3xl:max-w-[1720px] 4xl:max-w-[2040px] 5xl:max-w-[2320px] mx-auto px-5 sm:px-8 lg:px-14 3xl:px-20 py-20 sm:py-28 3xl:py-36 border-b border-black/[0.12]"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
        <div>
          <span className="block font-mono text-[11px] tracking-[0.22em] uppercase text-[#6B7280] mb-3">
            01 / Featured Systems
          </span>
          <h2 className="text-4xl sm:text-5xl font-light tracking-[-0.03em] text-[#141414]">
            Featured Projects
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-[#52525B] max-w-md">
          Production platforms engineered for deterministic accuracy, zero-latency inference, and high-throughput concurrency.
        </p>
      </div>

      {/* 2x2 Editorial Hairline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/[0.12]">
        {projects.map((project, idx) => {
          const isActive = idx === activeIndex;
          const isExpanded = expandedId === project.id;

          return (
            <article
              key={project.id}
              onClick={() => handleCardClick(idx, project.id)}
              className={`group relative p-8 sm:p-11 border-r border-b border-black/[0.12] cursor-pointer transition-colors duration-300 flex flex-col justify-between ${
                isActive ? 'bg-black/[0.025]' : 'hover:bg-black/[0.015]'
              }`}
            >
              <div>
                {/* Top active hairline indicator */}
                <div
                  className="absolute top-0 left-0 right-0 h-[3px] transition-opacity duration-300"
                  style={{
                    backgroundColor: project.accentColor,
                    opacity: isActive ? 1 : 0,
                  }}
                />

                {/* Oversized Index + Impact Metric */}
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div className="flex items-baseline gap-4">
                    <span className="text-4xl sm:text-5xl font-light tracking-[-0.04em] text-[#141414]/25 group-hover:text-[#141414]/50 transition-colors leading-none">
                      {project.index}
                    </span>
                    <div>
                      <span className="block font-mono text-[11px] tracking-wide text-[#6B7280] mb-1">
                        {project.subtitle}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#141414]">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Impact Metric Pill */}
                  <span
                    className="shrink-0 font-mono text-xs font-medium px-3.5 py-1.5 rounded-full border border-black/[0.14] text-[#141414] bg-white"
                    style={{ borderColor: isActive ? project.accentColor : undefined }}
                  >
                    {project.impactMetric}
                  </span>
                </div>

                <p className="text-[14.5px] leading-[1.65] text-[#52525B] mb-8">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Stack + Actions Bar */}
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-black/[0.08]">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.stack.map((tech, i) => (
                      <React.Fragment key={tech}>
                        <span className="font-mono text-xs text-[#141414] font-medium">{tech}</span>
                        {i < project.stack.length - 1 && (
                          <span className="text-black/25 text-xs">•</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {isActive && (
                      <a
                        href="#top"
                        onClick={(e) => e.stopPropagation()}
                        className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#388E9C] hover:underline"
                      >
                        3D View <ArrowUp className="w-3 h-3" />
                      </a>
                    )}
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#6B7280] group-hover:text-[#141414] transition-colors">
                      {isExpanded ? (
                        <>
                          Close <ChevronUp className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          Specs <ChevronDown className="w-3.5 h-3.5" />
                        </>
                      )}
                    </span>
                  </div>
                </div>

                {/* Expandable Node-Flow Schematic & Architecture Notes */}
                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-black/[0.08] space-y-5 animate-fade-slide-up">
                    {/* Minimalist Node-Flow Schematic */}
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B7280] mb-3">
                        System Pipeline
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {project.flowNodes.map((node, nodeIdx) => (
                          <React.Fragment key={node}>
                            <span
                              className="px-2.5 py-1 text-[11px] font-mono bg-white border border-black/[0.12] text-[#141414]"
                              style={{
                                borderLeftWidth: '2px',
                                borderLeftColor: project.accentColor,
                              }}
                            >
                              {node}
                            </span>
                            {nodeIdx < project.flowNodes.length - 1 && (
                              <ArrowRight className="w-3 h-3 text-[#6B7280] shrink-0" />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    {/* Architecture Notes */}
                    <ul className="space-y-2">
                      {project.architectureNotes.map((note) => (
                        <li
                          key={note}
                          className="text-[13px] leading-[1.6] text-[#52525B] flex items-start gap-2.5"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: project.accentColor }}
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Additional Build Strip */}
      <div className="mt-8 p-7 sm:p-9 border border-black/[0.12] bg-white/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C8A6D] font-semibold">
              Additional Build
            </span>
            <span className="text-black/25">•</span>
            <span className="font-mono text-xs text-[#6B7280]">
              {ADDITIONAL_BUILD.subtitle}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-medium text-[#141414]">
            {ADDITIONAL_BUILD.title}
          </h3>
          <p className="text-sm text-[#52525B] max-w-3xl">
            {ADDITIONAL_BUILD.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <span className="font-mono text-xs px-3.5 py-1.5 rounded-full border border-black/[0.12] bg-[#FAFAFA] text-[#141414] font-medium">
            {ADDITIONAL_BUILD.impactMetric}
          </span>
          <span className="font-mono text-xs text-[#52525B] inline-flex items-center gap-1.5">
            {ADDITIONAL_BUILD.stack.join(' • ')}
            <ArrowUpRight className="w-3.5 h-3.5 text-black/40" />
          </span>
        </div>
      </div>
    </section>
  );
};
