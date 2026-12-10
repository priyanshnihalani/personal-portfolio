import React from 'react';
import { CAREER_TIMELINE } from '../data/portfolioData';

const NODE_COLORS = ['#388E9C', '#8C8A6D', '#D97324'];

export const CareerSection: React.FC = () => {
  return (
    <section
      id="career"
      className="w-full max-w-[1440px] 3xl:max-w-[1720px] 4xl:max-w-[2040px] 5xl:max-w-[2320px] mx-auto px-5 sm:px-8 lg:px-14 3xl:px-20 py-20 sm:py-28 3xl:py-36 border-b border-black/[0.12]"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
        <div>
          <span className="block font-mono text-[11px] tracking-[0.22em] uppercase text-[#6B7280] mb-3">
            03 / Career & Education
          </span>
          <h2 className="text-4xl sm:text-5xl font-light tracking-[-0.03em] text-[#141414]">
            Experience & Foundation
          </h2>
        </div>
        <p className="text-sm text-[#52525B] max-w-md sm:text-right">
          1+ year of shipping production financial, real-time, and publishing systems.
        </p>
      </div>

      {/* Minimalist Timeline Rows with Accent Rail */}
      <div className="border-t border-black/[0.12]">
        {CAREER_TIMELINE.map((entry, idx) => {
          const accent = NODE_COLORS[idx % NODE_COLORS.length];

          return (
            <div
              key={entry.id}
              className="py-9 sm:py-11 border-b border-black/[0.12] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start hover:bg-black/[0.015] transition-colors px-2 -mx-2"
            >
              {/* Period & Accent Node */}
              <div className="lg:col-span-3 flex items-start gap-3.5">
                <span
                  className="mt-1.5 w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: accent }}
                />
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs tracking-wider text-[#141414] font-medium">
                    {entry.period}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B7280]">
                    {entry.type === 'work' ? 'Engineering' : 'Education'}
                  </span>
                </div>
              </div>

              {/* Organization & Role */}
              <div className="lg:col-span-4">
                <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#141414]">
                  {entry.organization}
                </h3>
                <p className="text-sm text-[#52525B] mt-1">{entry.role}</p>
              </div>

              {/* Summary & Key Highlights */}
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[14.5px] leading-[1.65] text-[#52525B]">
                  {entry.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {entry.highlights.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] px-2.5 py-1 bg-white border border-black/[0.1] text-[#141414]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
