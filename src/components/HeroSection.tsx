import React, { Suspense, lazy } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FeaturedProject } from '../data/portfolioData';

const ObsidianGelSculpture = lazy(() => import('./ObsidianGelSculpture'));

interface HeroSectionProps {
  projects: FeaturedProject[];
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectProject: (index: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  projects,
  activeIndex,
  onPrev,
  onNext,
  onSelectProject,
}) => {
  const activeProject = projects[activeIndex];

  return (
    <section
      id="top"
      className="relative min-h-dvh w-full bg-[#FAFAFA] pt-16 sm:pt-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Centerpiece Interactive 3D WebGL Sculpture:
          Fluid upper stage on phones, tablets & small monitors (< xl) so text never overlaps;
          full-bleed background stage on wide laptops/desktops (xl+) */}
      <div className="relative w-full h-[clamp(200px,42dvh,500px)] sm:h-[clamp(240px,46dvh,560px)] xl:h-auto xl:absolute xl:inset-0 xl:top-16 xl:bottom-12 flex items-center justify-center z-10 pointer-events-auto">
        <div className="w-full h-full max-w-[1100px] 3xl:max-w-[1400px] 5xl:max-w-[1750px] max-h-[820px] 3xl:max-h-[1040px]">
          <Suspense
            fallback={
              <div
                className="w-full h-full flex items-center justify-center"
                aria-hidden="true"
              >
                <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full bg-black/[0.04] animate-pulse" />
              </div>
            }
          >
            <ObsidianGelSculpture shaderParams={activeProject.shaderParams} />
          </Suspense>
        </div>
      </div>

      {/* Foreground Layout aligned to fluid container (mobile -> tablet -> 36" ultrawide) */}
      <div className="relative xl:flex-1 w-full max-w-[1440px] 3xl:max-w-[1720px] 4xl:max-w-[2040px] 5xl:max-w-[2320px] mx-auto px-5 sm:px-8 lg:px-14 3xl:px-20 flex flex-col justify-between pt-2 xl:pt-8 pb-3 pointer-events-none">
        {/* Control & Dynamic Project Summary */}
        <div className="relative z-20 xl:my-auto flex justify-start xl:justify-end py-4 xl:py-0">
          <div className="w-full max-w-[540px] xl:max-w-[320px] 3xl:max-w-[380px] pointer-events-auto flex flex-col gap-4">
            {/* Pill-shaped Carousel Arrow Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project spotlight"
                  className="w-12 h-7 rounded-full border border-black/25 bg-[#FAFAFA]/85 backdrop-blur-sm flex items-center justify-center text-[#141414] hover:border-black/60 hover:bg-black/[0.04] active:scale-95 transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project spotlight"
                  className="w-12 h-7 rounded-full border border-black/25 bg-[#FAFAFA]/85 backdrop-blur-sm flex items-center justify-center text-[#141414] hover:border-black/60 hover:bg-black/[0.04] active:scale-95 transition-all"
                >
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                </button>
              </div>

              <a
                href="#projects"
                onClick={() => onSelectProject(activeIndex)}
                className="font-mono text-[11px] 3xl:text-xs tracking-[0.16em] text-[#52525B] hover:text-[#141414] transition-colors"
              >
                {activeProject.index} / 0{projects.length}
              </a>
            </div>

            {/* Dynamic Active Project Title & Description */}
            <div key={activeProject.id} className="space-y-1.5 animate-fade-slide-up">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs 3xl:text-sm font-semibold tracking-wide uppercase text-[#141414]">
                  {activeProject.title}
                </span>
                <span
                  className="font-mono text-[11px] 3xl:text-xs font-medium"
                  style={{ color: activeProject.accentColor }}
                >
                  {activeProject.impactMetric}
                </span>
              </div>
              <p className="text-[13.5px] 3xl:text-[15px] leading-[1.55] text-[#52525B] font-normal">
                {activeProject.description}
              </p>
            </div>
          </div>
        </div>

        {/* Oversized Light-Weight Display Headline with mix-blend-difference on xl+ */}
        <div className="relative z-20 select-none pt-2 xl:pt-4 xl:mix-blend-difference">
          <h1
            key={activeProject.heroHeadline}
            className="w-full whitespace-nowrap text-[clamp(2.1rem,9.8vw,11.5rem)] font-light tracking-[-0.03em] leading-[0.86] text-[#141414] xl:text-white uppercase animate-fade-slide-up"
          >
            {activeProject.heroHeadline}
          </h1>
        </div>
      </div>

      {/* Signature Broad Bottom Gradient Rule: Teal -> Muted Olive -> Warm Burnt Orange */}
      <div className="relative z-30 w-full max-w-[1440px] 3xl:max-w-[1720px] 4xl:max-w-[2040px] 5xl:max-w-[2320px] mx-auto px-5 sm:px-8 lg:px-14 3xl:px-20 pb-5 sm:pb-6">
        <div className="w-full h-4 sm:h-5 lg:h-6 3xl:h-7 gradient-rule" />
      </div>
    </section>
  );
};
