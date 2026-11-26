import React from 'react';
import { EditorialRoute } from '../../types/editorial';
import { sound } from '../../utils/soundEngine';
import { ArrowLeft, ArrowRight, ShieldCheck, Heart, Terminal, BookOpen, Globe } from 'lucide-react';

interface EditorialPhilosophyProps {
  onRouteChange: (route: EditorialRoute) => void;
}

export const EditorialPhilosophy: React.FC<EditorialPhilosophyProps> = ({
  onRouteChange,
}) => {
  return (
    <article className="w-full min-h-screen bg-[#050507] text-white selection:bg-white/20 selection:text-white pb-32 animate-editorial-fade">
      
      {/* Top Breadcrumb Navigation */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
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

      {/* Essay Header */}
      <header className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5 mb-6 text-xs font-mono text-[#86868B]">
          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-white">
            ESSAY // PHILOSOPHY & CRAFT
          </span>
          <span>•</span>
          <span>5 MIN READ</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] font-sans">
          Engineering for Zero Friction: Why I Obsess Over Systems That Run Quietly.
        </h1>

        <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/[0.06] text-xs font-mono text-[#86868B]">
          <span className="text-white font-medium">By Priyansh Nihalani</span>
          <span>•</span>
          <span>Bantva, Gujarat, India</span>
          <span>•</span>
          <span>Full-Stack Software Engineer</span>
        </div>
      </header>

      {/* Main Essay Prose */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-base sm:text-lg text-[#A1A1A6] leading-relaxed font-normal">
        
        {/* Lead Quote Callout */}
        <blockquote className="p-6 sm:p-8 rounded-2xl bg-[#0F0F14] border-l-2 border-white text-white font-medium text-lg sm:text-xl leading-snug">
          &ldquo;The highest form of engineering elegance isn&apos;t adding more complexity—it is building platforms that quietly eliminate human toil until operations run with zero friction.&rdquo;
        </blockquote>

        {/* Section 1: The Human Cost of Manual Operations */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-sans">
            1. The Hidden Tax on Human Attention
          </h2>
          <p>
            Early in my engineering journey at Techrover Solutions, I watched talented finance professionals spend entire quarters cross-referencing multi-thousand-row spreadsheets by hand. Every mismatch was a source of stress; every reconciliation delay stalled corporate decision-making.
          </p>
          <p>
            When an operation requires a human being to perform repetitive validation rules day after day, that is not an operational inevitability—it is a software deficiency. Designing a system that replaced that 3-to-4-month manual burden with a 20-minute automated run taught me my core engineering rule: <strong>software should give people their time back.</strong>
          </p>
        </section>

        {/* Section 2: Core Engineering Tenets */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-sans">
            2. The Architectural Tenets I Build By
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <div className="p-6 rounded-2xl bg-[#0C0C10] border border-white/[0.06] space-y-2">
              <h3 className="text-base font-bold text-white font-mono">01 / Idempotency First</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Network drops, duplicate webhook events, and retries are facts of life. If an action cannot be re-executed safely ten times without corrupting state, it is not ready for production.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C0C10] border border-white/[0.06] space-y-2">
              <h3 className="text-base font-bold text-white font-mono">02 / Relational Rigor</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Clean schema design and strong database constraints in PostgreSQL prevent thousands of downstream bugs before they ever reach the frontend.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C0C10] border border-white/[0.06] space-y-2">
              <h3 className="text-base font-bold text-white font-mono">03 / Low-Latency Feedback</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Whether streaming files over WebRTC or updating financial ledgers via Socket.IO, sub-50ms feedback makes software feel solid and reliable.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0C0C10] border border-white/[0.06] space-y-2">
              <h3 className="text-base font-bold text-white font-mono">04 / Minimalist Surface Area</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                No unnecessary microservices. No trendy dependencies without measurable utility. Code that is easy to reason about is code that survives.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Academic Foundations & Polyglot Background */}
        <section className="space-y-5 p-8 rounded-[24px] bg-[#0C0C10] border border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#86868B]">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>BACKGROUND & ROOTS</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Grounded in Computer Science & Cultural Polyglot Fluency
          </h2>

          <p className="text-sm text-[#A1A1A6] leading-relaxed">
            I earned my Bachelor of Computer Applications (BCA) from Noble University in Junagadh, Gujarat (June 2022 – June 2025). My coursework gave me a strong foundation in core computer science, relational database theory, algorithms, and networking protocols.
          </p>

          <p className="text-sm text-[#A1A1A6] leading-relaxed">
            Living in Gujarat and collaborating with distributed teams, I am fluent across four languages: <strong>English</strong>, <strong>Gujarati</strong>, <strong>Sindhi</strong>, and <strong>Hindi</strong>. This enables me to communicate with clarity across diverse engineering teams and operational stakeholders alike.
          </p>
        </section>

      </div>

      {/* Chapter Forward / Backward Navigation Footer */}
      <footer className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 border-t border-white/[0.08] flex items-center justify-between">
        <button
          onClick={() => {
            sound.playPop(480, 0.03);
            onRouteChange('teardown-profiliio');
          }}
          className="text-xs font-mono text-[#86868B] hover:text-white transition-colors cursor-pointer"
        >
          ← 03 Profiliio GenAI Engine
        </button>

        <button
          onClick={() => {
            sound.playPop(520, 0.04);
            onRouteChange('ledger');
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg group"
        >
          <span>Next: Production Career Ledger</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>

    </article>
  );
};
