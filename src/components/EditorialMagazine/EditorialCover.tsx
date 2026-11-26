import React, { useState } from 'react';
import { EditorialRoute } from '../../types/editorial';
import { sound } from '../../utils/soundEngine';
import { ArrowUpRight, ArrowRight, Sparkles, Radio, Zap, Shield, BookOpen, Clock, CheckCircle2 } from 'lucide-react';

interface EditorialCoverProps {
  onRouteChange: (route: EditorialRoute) => void;
}

export const EditorialCover: React.FC<EditorialCoverProps> = ({ onRouteChange }) => {
  const [hoveredTeardown, setHoveredTeardown] = useState<string | null>(null);

  const teardowns = [
    {
      route: 'teardown-recon' as EditorialRoute,
      number: '01',
      title: 'Financial Reconciliation Engine',
      subtitle: 'How we slashed a 3–4 month manual verification nightmare into a 20-minute batch platform.',
      metric: '99% FASTER',
      metricColor: 'text-[#34A853]',
      org: 'Techrover Solutions',
      role: 'System of Record',
      tags: ['PostgreSQL', 'Redis', 'Message Queues', 'React.js'],
      readTime: '4 MIN READ',
      previewBadge: 'High-Scale FinTech',
    },
    {
      route: 'teardown-sanchaya' as EditorialRoute,
      number: '02',
      title: 'Sanchaya — Serverless WebRTC Data Pipe',
      subtitle: 'Eliminating cloud egress bills: Chunked peer-to-peer browser streaming with zero server bandwidth.',
      metric: '$0 BANDWIDTH',
      metricColor: 'text-[#4285F4]',
      org: 'Personal System',
      role: 'Distributed Mesh',
      tags: ['WebRTC', 'Socket.IO', 'Node.js', 'STUN/TURN'],
      readTime: '3 MIN READ',
      previewBadge: 'P2P Architecture',
    },
    {
      route: 'teardown-profiliio' as EditorialRoute,
      number: '03',
      title: 'Profiliio — GenAI ATS Optimization Engine',
      subtitle: 'Sub-second resume tokenization and scoring using Groq LLM inference with AWS CI/CD pipelines.',
      metric: '<800MS LATENCY',
      metricColor: 'text-purple-400',
      org: 'Production App',
      role: 'Applied GenAI',
      tags: ['Groq API', 'React.js', 'TypeScript', 'Prisma'],
      readTime: '3 MIN READ',
      previewBadge: 'AI Infrastructure',
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#050507] text-white selection:bg-white/20 selection:text-white pb-32 animate-editorial-fade">
      
      {/* ============================================================ */}
      {/* 1. EDITORIAL COVER HERO                                      */}
      {/* ============================================================ */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-16 border-b border-white/[0.08]">
        
        {/* Subtle Ambient Light (Pure Monochrome White) */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-white/[0.04] blur-[150px] rounded-full pointer-events-none -z-10" />

        {/* Issue Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-xs font-mono text-[#86868B] uppercase tracking-widest border-b border-white/[0.06] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>VOLUME 2026 // ISSUE 01</span>
          </div>
          <div className="flex items-center gap-3">
            <span>FULL-STACK SOFTWARE ENGINEER</span>
            <span className="text-white/20">•</span>
            <span>BANTVA, GUJARAT, INDIA</span>
          </div>
        </div>

        {/* Architectural Giant Name */}
        <div className="my-6">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[108px] font-black uppercase tracking-[-0.04em] leading-[0.88] text-white">
            PRIYANSH <br className="hidden sm:inline" />
            <span className="text-white/90">NIHALANI</span>
          </h1>
        </div>

        {/* Lead Manifesto & Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-6">
          <div className="lg:col-span-8">
            <p className="text-lg sm:text-2xl text-[#A1A1A6] font-normal leading-relaxed tracking-tight max-w-3xl">
              I architect production systems that eliminate human friction, automate high-volume operational bottlenecks, and scale quietly without drama.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end text-xs font-mono">
            <button
              onClick={() => {
                sound.playPop(520, 0.04);
                onRouteChange('teardown-recon');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-bold tracking-tight hover:scale-105 active:scale-95 transition-all shadow-lg cursor-pointer group"
            >
              <span>Explore Chapter 01</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <span className="text-[#6E6E73] text-[11px]">
              Proven 99% Operational Time Reduction
            </span>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. THE PROVEN METRICS LEDGER RIBBON                          */}
      {/* ============================================================ */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-white/[0.08]">
        <div className="text-[11px] font-mono uppercase tracking-widest text-[#6E6E73] mb-6 flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>PRODUCTION DELIVERABLES AT A GLANCE</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Stat 1 */}
          <div className="space-y-1">
            <div className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
              99%
            </div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#34A853]">
              FASTER RECONCILIATION
            </div>
            <p className="text-xs text-[#86868B] leading-relaxed pt-1">
              Replaced 3–4 months manual audit with 20-min automated validation at Techrover Solutions.
            </p>
          </div>

          {/* Stat 2 */}
          <div className="space-y-1">
            <div className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
              70%
            </div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4285F4]">
              MANPOWER SAVINGS
            </div>
            <p className="text-xs text-[#86868B] leading-relaxed pt-1">
              Automated parking management system across 16 hotel properties, replacing manual cash risks.
            </p>
          </div>

          {/* Stat 3 */}
          <div className="space-y-1">
            <div className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
              $7/mo
            </div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FBBC05]">
              SAVED PER USER
            </div>
            <p className="text-xs text-[#86868B] leading-relaxed pt-1">
              In-house employee training platform with automated certificate & offer-letter generation.
            </p>
          </div>

          {/* Stat 4 */}
          <div className="space-y-1">
            <div className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
              &lt;50ms
            </div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#EA4335]">
              REAL-TIME DASHBOARDS
            </div>
            <p className="text-xs text-[#86868B] leading-relaxed pt-1">
              Live operational metrics streaming via Socket.IO, Redis caching, and async worker queues.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. TABLE OF CONTENTS: THE ARCHITECTURAL TEARDOWNS           */}
      {/* ============================================================ */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-white/[0.08]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#6E6E73] mb-1">
              FEATURED DISPATCHES
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white font-sans">
              Case Study Teardowns
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] max-w-md">
            Click into each chapter to explore problem breakdown, architectural blueprints, live simulators, and schema decisions.
          </p>
        </div>

        {/* Teardown List Rows */}
        <div className="space-y-4">
          {teardowns.map((td) => (
            <div
              key={td.number}
              onClick={() => {
                sound.playPop(540, 0.04);
                onRouteChange(td.route);
              }}
              onMouseEnter={() => setHoveredTeardown(td.number)}
              onMouseLeave={() => setHoveredTeardown(null)}
              className="group p-6 sm:p-8 rounded-[24px] bg-[#0C0C10] border border-white/[0.06] hover:border-white/25 hover:bg-[#111116] transition-all duration-300 cursor-pointer shadow-lg relative overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                
                {/* Left: Number + Title + Subtitle */}
                <div className="flex items-start gap-5 sm:gap-6 max-w-3xl">
                  <span className="text-2xl sm:text-3xl font-black font-mono text-[#52525B] group-hover:text-white transition-colors shrink-0">
                    {td.number}
                  </span>
                  
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/80">
                        {td.org}
                      </span>
                      <span className="text-[11px] font-mono text-[#6E6E73]">
                        {td.role}
                      </span>
                      <span className="text-[10px] font-mono text-[#52525B]">
                        • {td.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:translate-x-1 transition-transform">
                      {td.title}
                    </h3>

                    <p className="text-sm text-[#86868B] leading-relaxed">
                      {td.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {td.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono bg-white/[0.04] text-[#A1A1A6] px-2 py-0.5 rounded-md"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Key Metric Badge & CTA Button */}
                <div className="flex sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between lg:justify-center gap-4 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/[0.06]">
                  <div className="text-left lg:text-right">
                    <div className={`text-2xl sm:text-3xl font-black font-mono ${td.metricColor} tracking-tight`}>
                      {td.metric}
                    </div>
                    <div className="text-[10px] font-mono text-[#6E6E73] uppercase tracking-wider">
                      Verified Result
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] group-hover:bg-white group-hover:text-black text-xs font-mono font-medium text-white transition-all">
                    <span>Read Teardown</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. EDITORIAL ARTICLES: PHILOSOPHY & PRODUCTION LEDGER        */}
      {/* ============================================================ */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card A: Philosophy & Craft */}
          <div
            onClick={() => {
              sound.playPop(520, 0.04);
              onRouteChange('philosophy');
            }}
            className="p-8 rounded-[24px] bg-[#0C0C10] border border-white/[0.06] hover:border-white/20 hover:bg-[#111116] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#6E6E73] mb-4">
                <span>ESSAY // 01</span>
                <BookOpen className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-white/90">
                Philosophy & Craft
              </h3>
              <p className="text-sm text-[#86868B] mt-3 leading-relaxed">
                Why I care about automated validation, clean schema contracts, and systems that eliminate human toil. Insights from building production-grade enterprise software.
              </p>
            </div>

            <div className="pt-8 flex items-center justify-between text-xs font-mono text-[#A1A1A6]">
              <span>Background: BCA Noble University • Polyglot</span>
              <span className="text-white group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                Read Essay →
              </span>
            </div>
          </div>

          {/* Card B: Production Ledger */}
          <div
            onClick={() => {
              sound.playPop(540, 0.04);
              onRouteChange('ledger');
            }}
            className="p-8 rounded-[24px] bg-[#0C0C10] border border-white/[0.06] hover:border-white/20 hover:bg-[#111116] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#6E6E73] mb-4">
                <span>CAREER LEDGER // RECORD</span>
                <Clock className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-white/90">
                Production Timeline
              </h3>
              <p className="text-sm text-[#86868B] mt-3 leading-relaxed">
                Chronological record of roles at Techrover Solutions, Avadh Web, and full-stack deliveries across high-volume production databases and real-time APIs.
              </p>
            </div>

            <div className="pt-8 flex items-center justify-between text-xs font-mono text-[#A1A1A6]">
              <span>Sep 2025 – Aug 2026 • Trainee to Intern</span>
              <span className="text-white group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                View Ledger →
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. GET IN TOUCH CALLOUT                                      */}
      {/* ============================================================ */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-to-b from-[#121218] to-[#0A0A0E] border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Ready to automate your high-volume operations?
            </h3>
            <p className="text-sm text-[#86868B] leading-relaxed">
              Available for full-stack software engineering opportunities. Open to discussions regarding distributed systems, GenAI applications, and high-throughput databases.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                sound.playPop(520, 0.04);
                onRouteChange('dossier');
              }}
              className="px-6 py-3.5 rounded-full bg-white text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg"
            >
              Open Executive Dossier
            </button>
            <a
              href="mailto:priyansh.nihalani@gmail.com"
              className="px-5 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-mono text-white transition-colors"
            >
              priyansh.nihalani@gmail.com
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
