import React from 'react';
import { sound } from '../../utils/soundEngine';
import { ArrowUpRight, Sparkles, Radio, Database, Building2 } from 'lucide-react';
import { VisualRecon } from '../AppleKeynote/VisualRecon';
import { VisualSanchaya } from '../AppleKeynote/VisualSanchaya';
import { VisualProfiliio } from '../AppleKeynote/VisualProfiliio';
import { VisualAutoOps } from '../AppleKeynote/VisualAutoOps';
import { StudioFooter } from './StudioFooter';

interface ProjectsViewProps {
  onOpenWriting: (chapterIndex?: number) => void;
  onOpenContact: () => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  onOpenWriting,
  onOpenContact,
}) => {
  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1920px] 3xl:max-w-[2400px] 4xl:max-w-[3000px] 5xl:max-w-[3400px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-28 4xl:px-36 py-8 sm:py-14 animate-editorial-fade">
      
      {/* ============================================================ */}
      {/* 1. GIANT HEADLINE & ARCHITECTURAL HERO                       */}
      {/* ============================================================ */}
      <section id="hero" className="mb-16 3xl:mb-24 border-b border-neutral-200/80 dark:border-white/[0.08] pb-12 3xl:pb-16 scroll-mt-28">
        <div className="flex items-center gap-2 text-[11px] 3xl:text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>Priyansh Nihalani • Systems Portfolio</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[66px] 2xl:text-[78px] 3xl:text-[96px] 4xl:text-[116px] font-black uppercase tracking-[-0.03em] text-neutral-900 dark:text-white leading-[0.96] select-none text-left w-full break-words transition-all duration-300">
          FULL STACK BACKEND FIRST AI ENGINEER
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-5 3xl:mt-8 text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
          <span>HIGH-THROUGHPUT REAL-TIME ARCHITECTURES &amp; GENAI PIPELINES</span>
          <span>AVAILABLE FOR FULL-TIME &amp; CONTRACT ROLES</span>
        </div>

        {/* Bio statement with bolded keywords & structured meta table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 3xl:gap-16 items-start mt-8 pt-8 3xl:mt-12 3xl:pt-12 border-t border-neutral-200/70 dark:border-white/[0.06]">
          <div className="lg:col-span-8 space-y-6">
            <p className="text-lg sm:text-xl lg:text-2xl 3xl:text-3xl 4xl:text-4xl text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
              Priyansh Nihalani is a <strong className="text-neutral-950 dark:text-white font-semibold">full stack backend first AI engineer</strong> and{' '}
              <strong className="text-neutral-950 dark:text-white font-semibold">systems architect</strong> with a soft spot for eliminating manual operations, and a growing obsession with building <strong className="text-neutral-950 dark:text-white font-semibold">high-throughput real-time systems in code</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  sound.playPop(540, 0.04);
                  const el = document.getElementById('projects');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black text-xs 3xl:text-sm font-mono font-semibold hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer shadow-sm"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playPop(520, 0.04);
                  onOpenWriting(0);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-white/[0.06] text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-white/[0.1] hover:border-neutral-400 dark:hover:border-white/25 text-xs 3xl:text-sm font-mono font-medium transition-all cursor-pointer active:scale-[0.98]"
              >
                <span>Read Architecture Teardowns</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-white/60 dark:bg-white/[0.02] border border-neutral-200/80 dark:border-white/[0.07] p-4 sm:p-5 space-y-2.5 3xl:space-y-3.5 text-xs sm:text-sm 3xl:text-base 4xl:text-lg font-mono text-neutral-500 dark:text-neutral-400 shadow-sm">
            <div className="flex justify-between py-1.5 border-b border-neutral-200/60 dark:border-white/[0.05]">
              <span>Focus</span>
              <span className="text-neutral-900 dark:text-neutral-100 font-medium">Backend &amp; AI Systems</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-neutral-200/60 dark:border-white/[0.05]">
              <span>Experience</span>
              <span className="text-neutral-900 dark:text-neutral-100 font-medium">1+ Year</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-neutral-200/60 dark:border-white/[0.05]">
              <span>Education</span>
              <span className="text-neutral-900 dark:text-neutral-100 font-medium">BCA (Noble Univ)</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span>Status</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Open for roles
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. SELECTED WORK                                             */}
      {/* ============================================================ */}
      <section id="projects" className="mb-20 3xl:mb-28 scroll-mt-28">
        <div id="projects-header" className="flex items-center justify-between text-xs 3xl:text-sm font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-8 3xl:mb-12">
          <span>PROJECTS // SELECTED WORK</span>
          <span>4 PRODUCTION SYSTEMS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 3xl:gap-12 4xl:gap-16 items-stretch">
          
          {/* Card 1: Reconciliation Management Platform */}
          <button
            type="button"
            onClick={() => {
              sound.playPop(520, 0.04);
              onOpenWriting(0);
            }}
            className="group studio-card text-left rounded-3xl bg-white/90 dark:bg-[#111216]/90 border border-neutral-200/90 dark:border-white/[0.08] p-5 sm:p-6 3xl:p-8 4xl:p-10 hover:-translate-y-1 hover:border-emerald-500/40 dark:hover:border-emerald-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <div className="w-full">
              <div className="flex items-start justify-between gap-3 mb-4 3xl:mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                    <Database className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg 3xl:text-xl 4xl:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      Reconciliation Platform
                    </h3>
                    <p className="text-xs 3xl:text-sm text-neutral-500 dark:text-neutral-400">
                      01 • Techrover Solutions • Financial Core
                    </p>
                  </div>
                </div>
                <span className="text-xs 3xl:text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 shrink-0">
                  -99% Time
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-4 3xl:mb-6 border border-neutral-200/80 dark:border-white/[0.07] bg-neutral-100 dark:bg-neutral-950 ring-1 ring-black/5 dark:ring-white/[0.04]">
                <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                  <VisualRecon />
                </div>
              </div>

              <p className="text-xs sm:text-sm 3xl:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                Automated high-scale financial verification platform that slashed a 3–4 month manual Excel audit process to under 30 minutes (team&apos;s system of record).
              </p>
            </div>

            <div className="w-full flex items-center justify-between pt-4 mt-auto border-t border-neutral-200/80 dark:border-white/[0.06] text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span>PostgreSQL • Redis • React</span>
              <span className="inline-flex items-center gap-1 text-neutral-900 dark:text-white font-medium group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                <span>Read Teardown</span>
                <ArrowUpRight className="w-3.5 h-3.5 3xl:w-4 3xl:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>
          </button>

          {/* Card 2: Profiliio AI Resume Engine */}
          <button
            type="button"
            onClick={() => {
              sound.playPop(540, 0.04);
              onOpenWriting(2);
            }}
            className="group studio-card text-left rounded-3xl bg-white/90 dark:bg-[#111216]/90 border border-neutral-200/90 dark:border-white/[0.08] p-5 sm:p-6 3xl:p-8 4xl:p-10 hover:-translate-y-1 hover:border-purple-500/40 dark:hover:border-purple-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <div className="w-full">
              <div className="flex items-start justify-between gap-3 mb-4 3xl:mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg 3xl:text-xl 4xl:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      Profiliio
                    </h3>
                    <p className="text-xs 3xl:text-sm text-neutral-500 dark:text-neutral-400">
                      02 • Production App • GenAI Pipelines
                    </p>
                  </div>
                </div>
                <span className="text-xs 3xl:text-sm font-mono font-bold text-purple-600 dark:text-purple-400 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 shrink-0">
                  ATS Optimized
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-4 3xl:mb-6 border border-neutral-200/80 dark:border-white/[0.07] bg-neutral-100 dark:bg-neutral-950 ring-1 ring-black/5 dark:ring-white/[0.04]">
                <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                  <VisualProfiliio />
                </div>
              </div>

              <p className="text-xs sm:text-sm 3xl:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                AI-powered resume optimization engine with sub-second Groq LPU inference, structured schema parsing, and automatic template-switching.
              </p>
            </div>

            <div className="w-full flex items-center justify-between pt-4 mt-auto border-t border-neutral-200/80 dark:border-white/[0.06] text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span>Groq API • React • AWS CI/CD</span>
              <span className="inline-flex items-center gap-1 text-neutral-900 dark:text-white font-medium group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                <span>Read Teardown</span>
                <ArrowUpRight className="w-3.5 h-3.5 3xl:w-4 3xl:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>
          </button>

          {/* Card 3: Sanchaya WebRTC Data Mesh */}
          <button
            type="button"
            onClick={() => {
              sound.playPop(560, 0.04);
              onOpenWriting(1);
            }}
            className="group studio-card text-left rounded-3xl bg-white/90 dark:bg-[#111216]/90 border border-neutral-200/90 dark:border-white/[0.08] p-5 sm:p-6 3xl:p-8 4xl:p-10 hover:-translate-y-1 hover:border-cyan-500/40 dark:hover:border-cyan-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <div className="w-full">
              <div className="flex items-start justify-between gap-3 mb-4 3xl:mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5">
                    <Radio className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg 3xl:text-xl 4xl:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      Sanchaya
                    </h3>
                    <p className="text-xs 3xl:text-sm text-neutral-500 dark:text-neutral-400">
                      03 • Distributed Systems • P2P Pipe
                    </p>
                  </div>
                </div>
                <span className="text-xs 3xl:text-sm font-mono font-bold text-cyan-600 dark:text-cyan-400 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 shrink-0">
                  $0 Bandwidth
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-4 3xl:mb-6 border border-neutral-200/80 dark:border-white/[0.07] bg-neutral-100 dark:bg-neutral-950 ring-1 ring-black/5 dark:ring-white/[0.04]">
                <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                  <VisualSanchaya />
                </div>
              </div>

              <p className="text-xs sm:text-sm 3xl:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                Serverless peer-to-peer file transfer over WebRTC DataChannels with chunked flow control, direct browser streaming, and zero cloud storage bills.
              </p>
            </div>

            <div className="w-full flex items-center justify-between pt-4 mt-auto border-t border-neutral-200/80 dark:border-white/[0.06] text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span>WebRTC • Socket.IO • Node.js</span>
              <span className="inline-flex items-center gap-1 text-neutral-900 dark:text-white font-medium group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                <span>Read Teardown</span>
                <ArrowUpRight className="w-3.5 h-3.5 3xl:w-4 3xl:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>
          </button>

          {/* Card 4: Smart Parking Management System */}
          <button
            type="button"
            onClick={() => {
              sound.playPop(580, 0.04);
              onOpenWriting(3);
            }}
            className="group studio-card text-left rounded-3xl bg-white/90 dark:bg-[#111216]/90 border border-neutral-200/90 dark:border-white/[0.08] p-5 sm:p-6 3xl:p-8 4xl:p-10 hover:-translate-y-1 hover:border-amber-500/40 dark:hover:border-amber-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <div className="w-full">
              <div className="flex items-start justify-between gap-3 mb-4 3xl:mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0 mt-0.5">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg 3xl:text-xl 4xl:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      Smart Parking System
                    </h3>
                    <p className="text-xs 3xl:text-sm text-neutral-500 dark:text-neutral-400">
                      04 • Techrover Solutions • 16 Properties
                    </p>
                  </div>
                </div>
                <span className="text-xs 3xl:text-sm font-mono font-bold text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 shrink-0">
                  -70% Manpower
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-4 3xl:mb-6 border border-neutral-200/80 dark:border-white/[0.07] bg-neutral-100 dark:bg-neutral-950 ring-1 ring-black/5 dark:ring-white/[0.04]">
                <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                  <VisualAutoOps />
                </div>
              </div>

              <p className="text-xs sm:text-sm 3xl:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                Automated digital payment parking architecture across 16 hotel properties, replacing manual cash collection with automated online validation.
              </p>
            </div>

            <div className="w-full flex items-center justify-between pt-4 mt-auto border-t border-neutral-200/80 dark:border-white/[0.06] text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span>Node.js • Express • PostgreSQL</span>
              <span className="inline-flex items-center gap-1 text-neutral-900 dark:text-white font-medium group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                <span>Read Teardown</span>
                <ArrowUpRight className="w-3.5 h-3.5 3xl:w-4 3xl:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>
          </button>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. THINGS I MAKE ON THE SIDE                                 */}
      {/* ============================================================ */}
      <section className="mb-16 3xl:mb-24 border-t border-neutral-200/80 dark:border-white/[0.08] pt-10 3xl:pt-14">
        <div className="flex items-center justify-between text-xs 3xl:text-sm font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-6">
          <span>THINGS I MAKE ON THE SIDE</span>
          <span>3 PROJECTS</span>
        </div>

        <div className="divide-y divide-neutral-200/80 dark:divide-white/[0.06] text-xs 3xl:text-sm font-mono">
          <button
            type="button"
            onClick={() => {
              sound.playPop(520, 0.04);
              onOpenWriting(1);
            }}
            className="w-full text-left py-4 3xl:py-5 flex items-center justify-between gap-4 hover:bg-white/70 dark:hover:bg-white/[0.04] px-4 rounded-2xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="text-neutral-400 dark:text-neutral-600 group-hover:text-cyan-500 transition-colors">01</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors shrink-0">
                Sanchaya
              </span>
              <span className="hidden sm:inline text-neutral-500 dark:text-neutral-400 truncate">
                Serverless peer-to-peer file transfer over WebRTC DataChannels
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop(540, 0.04);
              onOpenWriting(2);
            }}
            className="w-full text-left py-4 3xl:py-5 flex items-center justify-between gap-4 hover:bg-white/70 dark:hover:bg-white/[0.04] px-4 rounded-2xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="text-neutral-400 dark:text-neutral-600 group-hover:text-purple-500 transition-colors">02</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors shrink-0">
                Profiliio
              </span>
              <span className="hidden sm:inline text-neutral-500 dark:text-neutral-400 truncate">
                AI-powered resume optimization engine with Groq LLM API
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop(560, 0.04);
              onOpenContact();
            }}
            className="w-full text-left py-4 3xl:py-5 flex items-center justify-between gap-4 hover:bg-white/70 dark:hover:bg-white/[0.04] px-4 rounded-2xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="text-neutral-400 dark:text-neutral-600 group-hover:text-amber-500 transition-colors">03</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors shrink-0">
                In-House Training Platform
              </span>
              <span className="hidden sm:inline text-neutral-500 dark:text-neutral-400 truncate">
                Automated certificate and offer-letter generation with Puppeteer
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </button>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. WRITING / TEARDOWNS                                       */}
      {/* ============================================================ */}
      <section className="mb-20 3xl:mb-28 border-t border-neutral-200/80 dark:border-white/[0.08] pt-10 3xl:pt-14">
        <div className="flex items-center justify-between text-xs 3xl:text-sm font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-6">
          <span>WRITING</span>
          <span>4 ARTICLES</span>
        </div>

        <div className="divide-y divide-neutral-200/80 dark:divide-white/[0.06] text-xs 3xl:text-sm font-mono">
          <button
            type="button"
            onClick={() => {
              sound.playPop(520, 0.04);
              onOpenWriting(0);
            }}
            className="w-full text-left py-4 3xl:py-5 flex items-center justify-between gap-4 hover:bg-white/70 dark:hover:bg-white/[0.04] px-4 rounded-2xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="text-neutral-400 dark:text-neutral-600 group-hover:text-emerald-500 transition-colors">01</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                Cutting 4 Months of Financial Audit into 20 Minutes
              </span>
            </div>
            <span className="text-neutral-400 dark:text-neutral-500 hidden sm:inline shrink-0">4 min</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop(540, 0.04);
              onOpenWriting(1);
            }}
            className="w-full text-left py-4 3xl:py-5 flex items-center justify-between gap-4 hover:bg-white/70 dark:hover:bg-white/[0.04] px-4 rounded-2xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="text-neutral-400 dark:text-neutral-600 group-hover:text-cyan-500 transition-colors">02</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors truncate">
                Eliminating Server Bandwidth with WebRTC DataChannels
              </span>
            </div>
            <span className="text-neutral-400 dark:text-neutral-500 hidden sm:inline shrink-0">3 min</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop(560, 0.04);
              onOpenWriting(2);
            }}
            className="w-full text-left py-4 3xl:py-5 flex items-center justify-between gap-4 hover:bg-white/70 dark:hover:bg-white/[0.04] px-4 rounded-2xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="text-neutral-400 dark:text-neutral-600 group-hover:text-purple-500 transition-colors">03</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors truncate">
                Sub-Second ATS Resume Scoring with Groq LPU Inference
              </span>
            </div>
            <span className="text-neutral-400 dark:text-neutral-500 hidden sm:inline shrink-0">3 min</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playPop(580, 0.04);
              onOpenWriting(3);
            }}
            className="w-full text-left py-4 3xl:py-5 flex items-center justify-between gap-4 hover:bg-white/70 dark:hover:bg-white/[0.04] px-4 rounded-2xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="text-neutral-400 dark:text-neutral-600 group-hover:text-amber-500 transition-colors">04</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors truncate">
                Automating Hotel Parking Across 16 Properties
              </span>
            </div>
            <span className="text-neutral-400 dark:text-neutral-500 hidden sm:inline shrink-0">2 min</span>
          </button>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. SHARED FOOTER & GIANT WORDMARK                            */}
      {/* ============================================================ */}
      <StudioFooter />

    </div>
  );
};
