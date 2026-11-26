import React from 'react';
import { EditorialRoute } from '../../types/editorial';
import { sound } from '../../utils/soundEngine';
import { ArrowLeft, ArrowRight, Briefcase, GraduationCap, Code2, Award, CheckCircle2 } from 'lucide-react';

interface EditorialLedgerProps {
  onRouteChange: (route: EditorialRoute) => void;
}

export const EditorialLedger: React.FC<EditorialLedgerProps> = ({ onRouteChange }) => {
  return (
    <article className="w-full min-h-screen bg-[#050507] text-white selection:bg-white/20 selection:text-white pb-32 animate-editorial-fade">
      
      {/* Top Breadcrumb Navigation */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <button
          onClick={() => {
            sound.playPop(480, 0.03);
            onRouteChange('cover');
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#86868B] hover:text-white transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>INDEX // ISSUE 2026</span>
        </button>
      </div>

      {/* Ledger Header */}
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5 mb-6 text-xs font-mono text-[#86868B]">
          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-white">
            CAREER LEDGER // VERIFIED PRODUCTION RECORD
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] font-sans">
          Production Systems & Engineering Deliveries.
        </h1>

        <p className="text-base sm:text-xl text-[#A1A1A6] mt-6 leading-relaxed font-normal max-w-3xl">
          A verifiable audit log of commercial engineering experience, high-volume production deliverables, and enterprise cost-reduction platforms.
        </p>
      </header>

      {/* Main Ledger Content */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* Role 1: Techrover Solutions */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/[0.08] pb-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#34A853] mb-1 font-bold">
                COMMERCIAL ROLE // PRODUCTION
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Techrover Solutions
              </h2>
              <p className="text-sm text-[#A1A1A6] mt-0.5">
                Full-Stack Software Engineer (Trainee)
              </p>
            </div>

            <div className="text-xs font-mono text-[#86868B]">
              Sep 2025 – Aug 2026 • Junagadh, Gujarat, India
            </div>
          </div>

          {/* 4 Impact Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Impact 1 */}
            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black font-mono text-[#34A853]">99%</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">System of Record</span>
              </div>
              <h3 className="text-base font-bold text-white">Financial Reconciliation Platform</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Cut transaction data verification time from 3–4 months to 20–30 minutes end-to-end, replacing manual Excel sheets with automated PostgreSQL validation.
              </p>
            </div>

            {/* Impact 2 */}
            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black font-mono text-[#4285F4]">70%</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400">16 Hotel Properties</span>
              </div>
              <h3 className="text-base font-bold text-white">Smart Parking Management System</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Cut on-site manpower requirements across 16 hotel properties by replacing manual cash collection with automated digital transit payments.
              </p>
            </div>

            {/* Impact 3 */}
            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black font-mono text-[#FBBC05]">$7/mo</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">Per User Saved</span>
              </div>
              <h3 className="text-base font-bold text-white">In-House Training Platform</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Saved $7/user/month in external SaaS licensing costs; automated employee certificate and offer-letter generation with Puppeteer PDF pipelines.
              </p>
            </div>

            {/* Impact 4 */}
            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black font-mono text-[#EA4335]">&lt;50ms</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-500/10 text-red-400">Real-Time Streams</span>
              </div>
              <h3 className="text-base font-bold text-white">Live Operations Dashboards</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Engineered live operational telemetry using Socket.IO and Redis caching layers; built a reusable React component system for internal teams.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {['React.js', 'Node.js', 'Express.js', 'TypeScript', 'PostgreSQL', 'Socket.IO', 'Redis', 'Puppeteer', 'Message Queues'].map((t) => (
              <span
                key={t}
                className="text-xs font-mono bg-white/[0.04] text-white/80 border border-white/[0.08] px-3 py-1 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Role 2: Avadh Web */}
        <section className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/[0.08] pb-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-1 font-bold">
                INTERNSHIP // FULL-STACK
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Avadh Web
              </h2>
              <p className="text-sm text-[#A1A1A6] mt-0.5">
                Full Stack Developer Intern
              </p>
            </div>

            <div className="text-xs font-mono text-[#86868B]">
              Feb 2025 – Apr 2025 • Junagadh, Gujarat, India
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2">
            <h3 className="text-base font-bold text-white">Full-Stack Content Management & Blogging Engine</h3>
            <p className="text-xs sm:text-sm text-[#86868B] leading-relaxed">
              Architected and shipped a full-stack blogging platform end-to-end, covering complete CRUD workflows, role-based authorization, responsive client-side routing, and structured PostgreSQL storage.
            </p>
            <div className="flex flex-wrap gap-2 pt-3">
              {['React.js', 'Node.js', 'PostgreSQL', 'RESTful APIs'].map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono bg-white/[0.04] text-white/80 border border-white/[0.08] px-2.5 py-0.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Academic Rigor */}
        <section className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/[0.08] pb-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-1 font-bold">
                EDUCATION // UNIVERSITY
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Noble University
              </h2>
              <p className="text-sm text-[#A1A1A6] mt-0.5">
                Bachelor of Computer Applications (BCA)
              </p>
            </div>

            <div className="text-xs font-mono text-[#86868B]">
              June 2022 – June 2025 • Junagadh, Gujarat, India
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2">
            <p className="text-xs sm:text-sm text-[#86868B] leading-relaxed">
              Three-year undergraduate degree grounded in core software engineering, object-oriented design, relational database architecture (SQL), algorithmic analysis, operating systems, and computer networking.
            </p>
          </div>
        </section>

        {/* Technical Competence Matrix */}
        <section className="space-y-6 pt-4">
          <div className="border-b border-white/[0.08] pb-4">
            <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-1 font-bold">
              SYSTEM CAPABILITIES
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Technical Competence Matrix
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2">
              <span className="text-[11px] font-mono text-[#34A853] uppercase font-bold block">
                Frontend & UI Engineering
              </span>
              <p className="text-xs text-[#86868B] leading-relaxed">
                React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Redux Toolkit, Component Design Systems, Responsive Layouts.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2">
              <span className="text-[11px] font-mono text-[#4285F4] uppercase font-bold block">
                Backend & Real-Time Distributed
              </span>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Node.js, Express.js, Socket.IO, WebRTC DataChannels, Redis In-Memory Caching, Message Queues, Puppeteer Headless Browser.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2">
              <span className="text-[11px] font-mono text-[#FBBC05] uppercase font-bold block">
                Databases & Data Modeling
              </span>
              <p className="text-xs text-[#86868B] leading-relaxed">
                PostgreSQL, Prisma ORM, Relational Schema Design, Compound Indexing, Idempotency Contracts, Transactional Locks.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-2">
              <span className="text-[11px] font-mono text-purple-400 uppercase font-bold block">
                GenAI & Cloud Infrastructure
              </span>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Groq API (LPU Inference), Llama 3 Pipelines, AWS Cloud Deployments, CI/CD Automated Pipelines, Git Version Control.
              </p>
            </div>
          </div>
        </section>

      </div>

      {/* Chapter Forward / Backward Navigation Footer */}
      <footer className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 border-t border-white/[0.08] flex items-center justify-between">
        <button
          onClick={() => {
            sound.playPop(480, 0.03);
            onRouteChange('philosophy');
          }}
          className="text-xs font-mono text-[#86868B] hover:text-white transition-colors cursor-pointer"
        >
          ← Philosophy & Craft Essay
        </button>

        <button
          onClick={() => {
            sound.playPop(520, 0.04);
            onRouteChange('dossier');
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg group"
        >
          <span>Next: Executive Dossier & Contact</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>

    </article>
  );
};
