import React, { useState } from 'react';
import { EditorialRoute } from '../../types/editorial';
import { sound } from '../../utils/soundEngine';
import { VisualProfiliio } from '../AppleKeynote/VisualProfiliio';
import { ArrowLeft, ArrowRight, Sparkles, Brain, Cpu, Zap, CheckCircle2, Play } from 'lucide-react';

interface TeardownProfiliioProps {
  onRouteChange: (route: EditorialRoute) => void;
}

export const TeardownProfiliio: React.FC<TeardownProfiliioProps> = ({
  onRouteChange,
}) => {
  const [isScoring, setIsScoring] = useState(false);
  const [atsScore, setAtsScore] = useState<number | null>(null);

  const simulateAtsScore = () => {
    sound.playPop(580, 0.05);
    setIsScoring(true);
    setAtsScore(null);

    setTimeout(() => {
      setIsScoring(false);
      sound.playFanfare();
      setAtsScore(98);
    }, 900);
  };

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

      {/* Article Header */}
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-2.5 mb-6 text-xs font-mono text-purple-400">
          <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 font-bold">
            TEARDOWN // 03
          </span>
          <span className="text-[#6E6E73]">•</span>
          <span className="text-white/80">APPLIED GENAI & LLM INFRA</span>
          <span className="text-[#6E6E73]">•</span>
          <span className="text-[#86868B]">FLAGSHIP APP</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] font-sans">
          Sub-Second ATS Scoring: Structuring Unstructured Data with Groq API & AWS.
        </h1>

        <p className="text-base sm:text-xl text-[#A1A1A6] mt-6 leading-relaxed font-normal max-w-4xl">
          How Profiliio transforms unstructured candidate resumes into deterministic, ATS-friendly markdown formats using ultra-fast Groq Llama-3 inference pipelines, PostgreSQL Prisma schemas, and automated template engines.
        </p>

        {/* Metric Badges Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/[0.06]">
          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Inference Speed
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-purple-400 font-mono mt-1">
              &lt;800ms
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">Groq Llama-3 LPUs</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              ATS Match Rate
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono mt-1">
              98%
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">Standardized formatting</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Database
            </span>
            <div className="text-xl sm:text-2xl font-bold text-white font-sans mt-2">
              PostgreSQL
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">Prisma ORM schema</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Deployment
            </span>
            <div className="text-xl sm:text-2xl font-bold text-amber-400 font-sans mt-2">
              AWS CI/CD
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">Automated release pipeline</span>
          </div>
        </div>
      </header>

      {/* Main Narrative Body */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* Section 1: The Problem */}
        <section className="space-y-5">
          <div className="text-xs font-mono uppercase tracking-widest text-[#6E6E73] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <span>01 // THE ATS BLACK HOLE</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Why 75% of Resumes Are Rejected by Automated Scrapers Before a Human Ever Reads Them
          </h2>

          <div className="text-sm sm:text-base text-[#A1A1A6] leading-relaxed space-y-4 font-normal">
            <p>
              Corporate Applicant Tracking Systems (Workday, Greenhouse, Lever) parse resumes using rigid algorithmic scrapers. Multi-column tables, unusual fonts, and inconsistent metadata cause critical skills and work histories to disappear during text ingestion.
            </p>
            <p>
              Profiliio solves this by enforcing clean JSON schemas under the hood while giving candidates one-click ATS-compliant template switching and real-time semantic keyword optimization powered by Groq&apos;s lightning-fast inference hardware.
            </p>
          </div>
        </section>

        {/* Section 2: Interactive Tokenizer & Benchmark Visualizer */}
        <section className="p-8 sm:p-10 rounded-[28px] bg-gradient-to-b from-[#121218] to-[#0A0A0E] border border-white/[0.1] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-bold block mb-1">
                GENAI LATENCY SIMULATOR
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Groq LPUs Tokenization & Scoring
              </h3>
            </div>

            <button
              onClick={simulateAtsScore}
              disabled={isScoring}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-lg group"
            >
              {isScoring ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-purple-600" />
                  <span>Evaluating Tokens (&lt;800ms)...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-black" />
                  <span>Test Groq Inference Run</span>
                </>
              )}
            </button>
          </div>

          {/* Profiliio Graphic Widget */}
          <div className="pt-2">
            <VisualProfiliio />
          </div>

          {/* Results readout */}
          {atsScore && (
            <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-between animate-fadeIn text-xs font-mono">
              <span className="text-purple-300">
                LPU Parsing Completed in <strong>642ms</strong>. Synthesized keywords matched: <strong>34/35</strong>.
              </span>
              <span className="text-base font-bold text-emerald-400">
                Score: {atsScore}/100
              </span>
            </div>
          )}
        </section>

        {/* Section 3: Technical Deliverables */}
        <section className="space-y-6">
          <div className="text-xs font-mono uppercase tracking-widest text-[#6E6E73] flex items-center gap-2">
            <Cpu className="w-4 h-4 text-purple-400" />
            <span>02 // ARCHITECTURE DECISIONS</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Deterministic Output Parsing with Groq
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-3">
              <h3 className="text-base font-bold text-white">Strict JSON Schema Contracts</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Groq API responses are validated against runtime Zod schemas. If any LLM hallucination or schema deviation occurs, retry loops automatically re-align the data without crashing the UI.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-3">
              <h3 className="text-base font-bold text-white">AWS CI/CD & Production Build</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Automated continuous integration and deployment pipelines on AWS ensure that frontend bundles and database migrations deploy with zero user downtime.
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
            onRouteChange('teardown-sanchaya');
          }}
          className="text-xs font-mono text-[#86868B] hover:text-white transition-colors cursor-pointer"
        >
          ← 02 Sanchaya P2P Mesh
        </button>

        <button
          onClick={() => {
            sound.playPop(520, 0.04);
            onRouteChange('philosophy');
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg group"
        >
          <span>Next: Philosophy & Craft Essay</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>

    </article>
  );
};
