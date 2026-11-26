import React from 'react';
import { sound } from '../../utils/soundEngine';
import { ArrowUpRight, Sparkles, Radio, Zap, Shield, FileText, CheckCircle2 } from 'lucide-react';
import { VisualRecon } from '../AppleKeynote/VisualRecon';
import { VisualSanchaya } from '../AppleKeynote/VisualSanchaya';
import { VisualProfiliio } from '../AppleKeynote/VisualProfiliio';
import { VisualAutoOps } from '../AppleKeynote/VisualAutoOps';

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
      {/* 1. GIANT HEADLINE (Matching Image 2)                         */}
      {/* ============================================================ */}
      <section id="hero" className="mb-16 3xl:mb-24 border-b border-neutral-200 dark:border-white/[0.08] pb-12 3xl:pb-16 scroll-mt-28">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[66px] 2xl:text-[78px] 3xl:text-[96px] 4xl:text-[116px] font-black uppercase tracking-tight text-neutral-900 dark:text-white leading-[0.98] select-none text-left w-full break-words transition-all duration-300">
          FULL STACK BACKEND FIRST AI ENGINEER
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-5 3xl:mt-8 text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
          <span>HIGH-THROUGHPUT REAL-TIME ARCHITECTURES &amp; GENAI PIPELINES</span>
          <span>AVAILABLE FOR FULL-TIME &amp; CONTRACT ROLES</span>
        </div>

        {/* Bio statement with bolded keywords & meta table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 3xl:gap-16 items-start mt-8 pt-8 3xl:mt-12 3xl:pt-12 border-t border-neutral-200/70 dark:border-white/[0.06]">
          <div className="lg:col-span-8">
            <p className="text-lg sm:text-xl lg:text-2xl 3xl:text-3xl 4xl:text-4xl text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
              Priyansh Nihalani is a <strong className="text-neutral-950 dark:text-white font-semibold">full stack backend first AI engineer</strong> and{' '}
              <strong className="text-neutral-950 dark:text-white font-semibold">systems architect</strong> with a soft spot for eliminating manual operations, and a growing obsession with building <strong className="text-neutral-950 dark:text-white font-semibold">high-throughput real-time systems in code</strong>.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-2.5 3xl:space-y-4 text-xs sm:text-sm 3xl:text-base 4xl:text-lg font-mono border-t lg:border-t-0 lg:border-l border-neutral-200 dark:border-white/[0.08] lg:pl-8 3xl:pl-12 pt-4 lg:pt-0 text-neutral-500 dark:text-neutral-400">
            <div className="flex justify-between py-1.5 3xl:py-2.5 border-b border-neutral-200/60 dark:border-white/[0.04]">
              <span>Focus</span>
              <span className="text-neutral-800 dark:text-neutral-200 font-medium">Backend &amp; AI Systems</span>
            </div>
            <div className="flex justify-between py-1.5 3xl:py-2.5 border-b border-neutral-200/60 dark:border-white/[0.04]">
              <span>Experience</span>
              <span className="text-neutral-800 dark:text-neutral-200 font-medium">1+ Year</span>
            </div>
            <div className="flex justify-between py-1.5 3xl:py-2.5 border-b border-neutral-200/60 dark:border-white/[0.04]">
              <span>Education</span>
              <span className="text-neutral-800 dark:text-neutral-200 font-medium">BCA (Noble Univ)</span>
            </div>
            <div className="flex justify-between py-1.5 3xl:py-2.5">
              <span>Status</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Open for roles
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. SELECTED WORK (Matching Image 2)                          */}
      {/* ============================================================ */}
      <section id="projects" className="mb-20 3xl:mb-28 scroll-mt-28">
        <div id="projects-header" className="flex items-center justify-between text-xs 3xl:text-sm font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-8 3xl:mb-12">
          <span>PROJECTS // SELECTED WORK</span>
          <span>4 PRODUCTION SYSTEMS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 3xl:gap-12 4xl:gap-16 items-stretch">
          
          {/* Card 1: Reconciliation Management Platform */}
          <div
            onClick={() => {
              sound.playPop(520, 0.04);
              onOpenWriting(0);
            }}
            className="group rounded-3xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-white/[0.08] p-5 sm:p-6 3xl:p-8 4xl:p-10 hover:shadow-xl hover:border-neutral-300 dark:hover:border-white/20 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center justify-between mb-4 3xl:mb-6">
                <div>
                  <h3 className="text-lg 3xl:text-xl 4xl:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    Reconciliation Platform
                  </h3>
                  <p className="text-xs 3xl:text-sm text-neutral-500 dark:text-neutral-400">
                    Techrover Solutions • Financial Core
                  </p>
                </div>
                <span className="text-xs 3xl:text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 shrink-0">
                  -99% Time
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-4 3xl:mb-6 border border-neutral-200 dark:border-white/[0.06] bg-neutral-200/50 dark:bg-black/50">
                <VisualRecon />
              </div>

              <p className="text-xs sm:text-sm 3xl:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                Automated high-scale financial verification platform that slashed a 3–4 month manual Excel audit process to under 30 minutes (team&apos;s system of record).
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 mt-auto border-t border-neutral-200 dark:border-white/[0.06] text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span>PostgreSQL • Redis • React</span>
              <span className="inline-flex items-center gap-1 text-neutral-800 dark:text-white group-hover:translate-x-0.5 transition-transform">
                Read Teardown <ArrowUpRight className="w-3.5 h-3.5 3xl:w-4 3xl:h-4" />
              </span>
            </div>
          </div>

          {/* Card 2: Profiliio AI Resume Engine */}
          <div
            onClick={() => {
              sound.playPop(540, 0.04);
              onOpenWriting(2);
            }}
            className="group rounded-3xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-white/[0.08] p-5 sm:p-6 3xl:p-8 4xl:p-10 hover:shadow-xl hover:border-neutral-300 dark:hover:border-white/20 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center justify-between mb-4 3xl:mb-6">
                <div>
                  <h3 className="text-lg 3xl:text-xl 4xl:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    Profiliio
                  </h3>
                  <p className="text-xs 3xl:text-sm text-neutral-500 dark:text-neutral-400">
                    Production App • GenAI Pipelines
                  </p>
                </div>
                <span className="text-xs 3xl:text-sm font-mono font-bold text-purple-600 dark:text-purple-400 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 shrink-0">
                  ATS Optimized
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-4 3xl:mb-6 border border-neutral-200 dark:border-white/[0.06] bg-neutral-200/50 dark:bg-black/50">
                <VisualProfiliio />
              </div>

              <p className="text-xs sm:text-sm 3xl:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                AI-powered resume optimization engine with sub-second Groq LPU inference, structured schema parsing, and automatic template-switching.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 mt-auto border-t border-neutral-200 dark:border-white/[0.06] text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span>Groq API • React • AWS CI/CD</span>
              <span className="inline-flex items-center gap-1 text-neutral-800 dark:text-white group-hover:translate-x-0.5 transition-transform">
                Read Teardown <ArrowUpRight className="w-3.5 h-3.5 3xl:w-4 3xl:h-4" />
              </span>
            </div>
          </div>

          {/* Card 3: Sanchaya WebRTC Data Mesh */}
          <div
            onClick={() => {
              sound.playPop(560, 0.04);
              onOpenWriting(1);
            }}
            className="group rounded-3xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-white/[0.08] p-5 sm:p-6 3xl:p-8 4xl:p-10 hover:shadow-xl hover:border-neutral-300 dark:hover:border-white/20 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center justify-between mb-4 3xl:mb-6">
                <div>
                  <h3 className="text-lg 3xl:text-xl 4xl:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Sanchaya
                  </h3>
                  <p className="text-xs 3xl:text-sm text-neutral-500 dark:text-neutral-400">
                    Distributed Systems • P2P Pipe
                  </p>
                </div>
                <span className="text-xs 3xl:text-sm font-mono font-bold text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 shrink-0">
                  $0 Bandwidth
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-4 3xl:mb-6 border border-neutral-200 dark:border-white/[0.06] bg-neutral-200/50 dark:bg-black/50">
                <VisualSanchaya />
              </div>

              <p className="text-xs sm:text-sm 3xl:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                Serverless peer-to-peer file transfer over WebRTC DataChannels with chunked flow control, direct browser streaming, and zero cloud storage bills.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 mt-auto border-t border-neutral-200 dark:border-white/[0.06] text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span>WebRTC • Socket.IO • Node.js</span>
              <span className="inline-flex items-center gap-1 text-neutral-800 dark:text-white group-hover:translate-x-0.5 transition-transform">
                Read Teardown <ArrowUpRight className="w-3.5 h-3.5 3xl:w-4 3xl:h-4" />
              </span>
            </div>
          </div>

          {/* Card 4: Smart Parking Management System */}
          <div
            onClick={() => {
              sound.playPop(580, 0.04);
              onOpenContact();
            }}
            className="group rounded-3xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-white/[0.08] p-5 sm:p-6 3xl:p-8 4xl:p-10 hover:shadow-xl hover:border-neutral-300 dark:hover:border-white/20 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center justify-between mb-4 3xl:mb-6">
                <div>
                  <h3 className="text-lg 3xl:text-xl 4xl:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    Smart Parking System
                  </h3>
                  <p className="text-xs 3xl:text-sm text-neutral-500 dark:text-neutral-400">
                    Techrover Solutions • 16 Properties
                  </p>
                </div>
                <span className="text-xs 3xl:text-sm font-mono font-bold text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 shrink-0">
                  -70% Manpower
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-4 3xl:mb-6 border border-neutral-200 dark:border-white/[0.06] bg-neutral-200/50 dark:bg-black/50">
                <VisualAutoOps />
              </div>

              <p className="text-xs sm:text-sm 3xl:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                Automated digital payment parking architecture across 16 hotel properties, replacing manual cash collection with automated online validation.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 mt-auto border-t border-neutral-200 dark:border-white/[0.06] text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span>Node.js • Express • PostgreSQL</span>
              <span className="inline-flex items-center gap-1 text-neutral-800 dark:text-white group-hover:translate-x-0.5 transition-transform">
                Get In Touch <ArrowUpRight className="w-3.5 h-3.5 3xl:w-4 3xl:h-4" />
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. THINGS I MAKE ON THE SIDE (Matching Image 2)              */}
      {/* ============================================================ */}
      <section className="mb-16 border-t border-neutral-200 dark:border-white/[0.08] pt-10">
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-6">
          <span>THINGS I MAKE ON THE SIDE</span>
          <span>3 PROJECTS</span>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-white/[0.06] text-xs font-mono">
          <div
            onClick={() => onOpenWriting(1)}
            className="py-4 flex items-center justify-between gap-4 hover:bg-neutral-100/80 dark:hover:bg-white/[0.03] px-3 rounded-xl transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="text-neutral-400 dark:text-neutral-600">01</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-blue-500 transition-colors">
                Sanchaya
              </span>
              <span className="hidden sm:inline text-neutral-500 dark:text-neutral-400">
                Serverless peer-to-peer file transfer over WebRTC DataChannels
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>

          <div
            onClick={() => onOpenWriting(2)}
            className="py-4 flex items-center justify-between gap-4 hover:bg-neutral-100/80 dark:hover:bg-white/[0.03] px-3 rounded-xl transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="text-neutral-400 dark:text-neutral-600">02</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-purple-500 transition-colors">
                Profiliio
              </span>
              <span className="hidden sm:inline text-neutral-500 dark:text-neutral-400">
                AI-powered resume optimization engine with Groq LLM API
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>

          <div
            onClick={() => onOpenContact()}
            className="py-4 flex items-center justify-between gap-4 hover:bg-neutral-100/80 dark:hover:bg-white/[0.03] px-3 rounded-xl transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="text-neutral-400 dark:text-neutral-600">03</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-amber-500 transition-colors">
                In-House Training Platform
              </span>
              <span className="hidden sm:inline text-neutral-500 dark:text-neutral-400">
                Automated certificate and offer-letter generation with Puppeteer
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. WRITING / TEARDOWNS (Matching Image 2)                    */}
      {/* ============================================================ */}
      <section className="mb-20 border-t border-neutral-200 dark:border-white/[0.08] pt-10">
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-6">
          <span>WRITING</span>
          <span>4 ARTICLES</span>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-white/[0.06] text-xs font-mono">
          <div
            onClick={() => onOpenWriting(0)}
            className="py-4 flex items-center justify-between gap-4 hover:bg-neutral-100/80 dark:hover:bg-white/[0.03] px-3 rounded-xl transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="text-neutral-400 dark:text-neutral-600">01</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                Cutting 4 Months of Financial Audit into 20 Minutes
              </span>
            </div>
            <span className="text-neutral-400 dark:text-neutral-500 hidden sm:inline">4 min</span>
          </div>

          <div
            onClick={() => onOpenWriting(1)}
            className="py-4 flex items-center justify-between gap-4 hover:bg-neutral-100/80 dark:hover:bg-white/[0.03] px-3 rounded-xl transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="text-neutral-400 dark:text-neutral-600">02</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-blue-500 transition-colors">
                Eliminating Server Bandwidth with WebRTC DataChannels
              </span>
            </div>
            <span className="text-neutral-400 dark:text-neutral-500 hidden sm:inline">3 min</span>
          </div>

          <div
            onClick={() => onOpenWriting(2)}
            className="py-4 flex items-center justify-between gap-4 hover:bg-neutral-100/80 dark:hover:bg-white/[0.03] px-3 rounded-xl transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="text-neutral-400 dark:text-neutral-600">03</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-purple-500 transition-colors">
                Sub-Second ATS Resume Scoring with Groq LPU Inference
              </span>
            </div>
            <span className="text-neutral-400 dark:text-neutral-500 hidden sm:inline">3 min</span>
          </div>

          <div
            onClick={() => onOpenContact()}
            className="py-4 flex items-center justify-between gap-4 hover:bg-neutral-100/80 dark:hover:bg-white/[0.03] px-3 rounded-xl transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="text-neutral-400 dark:text-neutral-600">04</span>
              <span className="font-bold text-neutral-900 dark:text-white group-hover:text-amber-500 transition-colors">
                Automating Hotel Parking Across 16 Properties
              </span>
            </div>
            <span className="text-neutral-400 dark:text-neutral-500 hidden sm:inline">2 min</span>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. BOTTOM FOOTER & GIANT NAME (Matching Image 2)             */}
      {/* ============================================================ */}
      <footer className="border-t border-neutral-200 dark:border-white/[0.08] pt-8 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-12">
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/priyanshnihalani"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/priyanshnihalani"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <button
              onClick={() => {
                sound.playFanfare();
                window.print();
              }}
              className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              Resume
            </button>
          </div>

          <a
            href="mailto:priyansh.nihalani@gmail.com"
            className="hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            priyansh.nihalani@gmail.com
          </a>
        </div>

        {/* Giant Bottom Typography (Priyansh Nihalani, filling the bottom width) */}
        <div className="w-full text-center overflow-hidden select-none pt-4">
          <div className="text-6xl sm:text-8xl md:text-9xl lg:text-[140px] xl:text-[185px] 2xl:text-[225px] 3xl:text-[280px] 4xl:text-[340px] 5xl:text-[400px] font-black tracking-tighter text-neutral-900 dark:text-white uppercase leading-none opacity-90 hover:opacity-100 transition-opacity whitespace-nowrap">
            Priyansh Nihalani
          </div>
        </div>
      </footer>

    </div>
  );
};
