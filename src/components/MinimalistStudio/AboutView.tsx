import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';
import { Code2, Terminal, Radio, Sparkles, Building2, GraduationCap, MapPin, Globe, Languages, CheckCircle2 } from 'lucide-react';

interface AboutViewProps {
  onOpenContact: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onOpenContact }) => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1920px] 3xl:max-w-[2400px] 4xl:max-w-[3000px] 5xl:max-w-[3400px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-28 4xl:px-36 py-8 sm:py-14 animate-editorial-fade">
      
      {/* ============================================================ */}
      {/* 1. ABOUT HEADER & EDITORIAL STATEMENT (Matching Image 1)     */}
      {/* ============================================================ */}
      <section className="mb-14 3xl:mb-20">
        <div className="text-xs 3xl:text-sm font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-4">
          ABOUT
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[88px] 3xl:text-[104px] 4xl:text-[124px] font-bold text-neutral-900 dark:text-white tracking-tight leading-[1.02] mb-10 font-sans">
          I&apos;m Priyansh, a full stack backend first AI engineer.
        </h1>

        {/* Spacious 2-Column Editorial Grid on Wide Displays */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 3xl:gap-24 items-start pt-6 border-t border-neutral-200 dark:border-white/[0.08]">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xl sm:text-2xl 3xl:text-3xl 4xl:text-4xl font-light text-neutral-900 dark:text-neutral-100 leading-snug">
              Bridging transactional data integrity, low-latency client pipes, and automated pipelines to eliminate manual operational drag.
            </p>
            <div className="pt-4 flex flex-wrap gap-2 text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-neutral-900 border border-neutral-300/60 dark:border-white/[0.08]">
                <Code2 className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-300" />
                <span>Full Stack Backend First AI Systems</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-neutral-900 border border-neutral-300/60 dark:border-white/[0.08]">
                <Languages className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-300" />
                <span>Polyglot: EN, GU, SD, HI</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available Immediately</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
            <p>
              My work spans high-throughput systems, financial automation, real-time architectures, and GenAI. Working directly with production data lets me design platforms that eliminate manual friction. I like being able to replace multi-month auditing slogs with automated 20-minute pipelines.
            </p>
            <p>
              I spend a lot of time thinking about system reliability: how database locks respond, whether an atomic transaction rolls back cleanly, and how real-time WebSocket telemetry behaves under peak concurrent load. Clean relational schemas in PostgreSQL and low-latency pipes give me confidence.
            </p>
            <p>
              I also build tools on the side: Sanchaya is a serverless peer-to-peer file transfer mesh over WebRTC DataChannels, and Profiliio is an AI-powered resume parsing and ATS optimization engine using Groq LPU inference.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. CENTER PHOTO / POLAROID CARD CLUSTER (Matching Image 1)   */}
      {/* ============================================================ */}
      <section className="my-16 sm:my-24">
        <div className="relative w-full max-w-4xl xl:max-w-5xl mx-auto h-80 sm:h-96 flex items-center justify-center p-6 rounded-3xl bg-neutral-100/70 dark:bg-neutral-900/40 border border-neutral-200/80 dark:border-white/[0.06] overflow-hidden select-none shadow-sm">
          
          {/* Card 1: Applied AI & High-Throughput Architecture (Left, rotated -6deg) */}
          <div 
            onMouseEnter={() => {
              sound.playPop(500, 0.03);
              setActiveCard(1);
            }}
            onMouseLeave={() => setActiveCard(null)}
            className="absolute left-6 sm:left-14 -top-1 w-48 sm:w-56 p-4 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-white/10 shadow-lg transform -rotate-6 hover:-rotate-2 hover:scale-105 hover:z-30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">Full Stack AI Core</span>
            </div>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-mono">
              Groq LPU • LLM Workflows • High-Throughput
            </p>
          </div>

          {/* Card 2: Techrover Production Card (Center-Right, rotated +6deg) */}
          <div 
            onMouseEnter={() => {
              sound.playPop(530, 0.03);
              setActiveCard(2);
            }}
            onMouseLeave={() => setActiveCard(null)}
            className="absolute right-6 sm:right-14 top-2 w-52 sm:w-60 p-4 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-white/10 shadow-xl transform rotate-6 hover:rotate-1 hover:scale-105 hover:z-30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                PRODUCTION METRIC
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-neutral-900 dark:text-white">
              99% Time Saved
            </div>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1">
              Techrover Solutions • System of Record
            </p>
          </div>

          {/* Card 3: Terminal Code Snippet (Center Foreground) */}
          <div 
            onMouseEnter={() => {
              sound.playPop(560, 0.03);
              setActiveCard(3);
            }}
            onMouseLeave={() => setActiveCard(null)}
            className="absolute z-20 w-72 sm:w-80 p-5 rounded-2xl bg-neutral-950 text-white border border-neutral-800 shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-mono text-neutral-400 ml-2">priyansh-node.ts</span>
            </div>
            <p className="text-xs font-mono text-emerald-400">
              $ run batchReconcile(10_000)
            </p>
            <p className="text-[11px] font-mono text-neutral-400 mt-1.5">
              ✓ 10,000 txns matched in 342ms (0 err)
            </p>
          </div>

          {/* Card 4: WebRTC & Groq P2P Badge (Bottom Left, rotated +3deg) */}
          <div 
            onMouseEnter={() => {
              sound.playPop(580, 0.03);
              setActiveCard(4);
            }}
            onMouseLeave={() => setActiveCard(null)}
            className="absolute left-10 sm:left-24 bottom-3 w-44 sm:w-52 p-3.5 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-white/10 shadow-lg transform rotate-3 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 text-xs font-bold font-mono">
              <Radio className="w-3.5 h-3.5" />
              <span>Sanchaya P2P</span>
            </div>
            <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">
              $0 Server Bandwidth • WebRTC
            </p>
          </div>

          {/* Card 5: Noble University BCA Badge (Bottom Right, rotated -4deg) */}
          <div 
            onMouseEnter={() => {
              sound.playPop(600, 0.03);
              setActiveCard(5);
            }}
            onMouseLeave={() => setActiveCard(null)}
            className="absolute right-10 sm:right-24 bottom-2 w-44 sm:w-52 p-3.5 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-white/10 shadow-lg transform -rotate-4 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-purple-600 dark:text-purple-400 text-xs font-bold font-mono">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>BCA Graduate</span>
            </div>
            <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">
              Noble University • Junagadh
            </p>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. CAREER SECTION (Matching Image 1)                         */}
      {/* ============================================================ */}
      <section className="mb-20 border-t border-neutral-200 dark:border-white/[0.08] pt-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-8 tracking-tight">
          Career
        </h2>

        <div className="divide-y divide-neutral-200/80 dark:divide-white/[0.06] text-sm">
          {/* Role 1 */}
          <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1.5 sm:mt-0" />
              <div>
                <span className="font-bold text-neutral-900 dark:text-white text-base">Techrover Solutions</span>
                <span className="text-neutral-500 dark:text-neutral-400 ml-2 font-normal text-sm">
                  Full-Stack Software Engineer (Trainee)
                </span>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Architected financial reconciliation engine (slashed 3–4 mo audit to 20 mins) & automated parking ops.
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-mono text-neutral-400 dark:text-neutral-500 shrink-0">
              2025–2026
            </span>
          </div>

          {/* Role 2 */}
          <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1.5 sm:mt-0" />
              <div>
                <span className="font-bold text-neutral-900 dark:text-white text-base">Avadh Web</span>
                <span className="text-neutral-500 dark:text-neutral-400 ml-2 font-normal text-sm">
                  Full Stack Developer Intern
                </span>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Built modern React web interfaces, state management architectures, and backend RESTful microservices.
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-mono text-neutral-400 dark:text-neutral-500 shrink-0">
              2025
            </span>
          </div>

          {/* Role 3 */}
          <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500 mt-1.5 sm:mt-0" />
              <div>
                <span className="font-bold text-neutral-900 dark:text-white text-base">Noble University</span>
                <span className="text-neutral-500 dark:text-neutral-400 ml-2 font-normal text-sm">
                  Bachelor of Computer Applications (BCA)
                </span>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Computer Science, Data Structures & Algorithms, Database Management Systems, Computer Networks.
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-mono text-neutral-400 dark:text-neutral-500 shrink-0">
              2022–2025
            </span>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. TECH STACK (Wide 4-Column Grid)                          */}
      {/* ============================================================ */}
      <section className="mb-24 border-t border-neutral-200 dark:border-white/[0.08] pt-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-8 tracking-tight">
          Tech stack
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Frontend */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 block uppercase tracking-wider font-bold">
              Development & Frontend
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Redux Toolkit', 'HTML5/CSS3'].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-neutral-900 border border-neutral-300/60 dark:border-white/[0.08] text-neutral-800 dark:text-neutral-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Backend & Real-Time */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 block uppercase tracking-wider font-bold">
              Backend & Real-Time
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {['Node.js', 'Express.js', 'Socket.IO', 'WebRTC DataChannels', 'Redis Caching', 'Message Queues', 'Puppeteer'].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-neutral-900 border border-neutral-300/60 dark:border-white/[0.08] text-neutral-800 dark:text-neutral-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Databases */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 block uppercase tracking-wider font-bold">
              Databases & Storage
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {['PostgreSQL', 'Prisma ORM', 'Relational Schemas', 'Atomic Locks', 'SQL Optimization'].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-neutral-900 border border-neutral-300/60 dark:border-white/[0.08] text-neutral-800 dark:text-neutral-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* AI & Infrastructure */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 block uppercase tracking-wider font-bold">
              AI Tools & Infra
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {['Groq API (LPU)', 'Llama 3', 'AWS', 'Docker', 'Git', 'CI/CD Pipelines'].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-neutral-900 border border-neutral-300/60 dark:border-white/[0.08] text-neutral-800 dark:text-neutral-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. BOTTOM FOOTER & GIANT NAME (Matching Image 1)             */}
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

        {/* Giant Bottom Typography (Lucas Lima style matching Image 1) */}
        <div className="w-full text-center overflow-hidden select-none pt-4">
          <div className="text-6xl sm:text-8xl md:text-9xl lg:text-[140px] xl:text-[185px] 2xl:text-[225px] 3xl:text-[280px] 4xl:text-[340px] 5xl:text-[400px] font-black tracking-tighter text-neutral-900 dark:text-white uppercase leading-none opacity-90 hover:opacity-100 transition-opacity whitespace-nowrap">
            Priyansh Nihalani
          </div>
        </div>
      </footer>

    </div>
  );
};
