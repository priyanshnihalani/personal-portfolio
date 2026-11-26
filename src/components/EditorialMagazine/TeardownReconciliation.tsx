import React, { useState } from 'react';
import { EditorialRoute } from '../../types/editorial';
import { sound } from '../../utils/soundEngine';
import { VisualRecon } from '../AppleKeynote/VisualRecon';
import { ArrowLeft, ArrowRight, CheckCircle2, Play, RefreshCw, Database, Cpu, Zap, ShieldCheck } from 'lucide-react';

interface TeardownReconciliationProps {
  onRouteChange: (route: EditorialRoute) => void;
}

export const TeardownReconciliation: React.FC<TeardownReconciliationProps> = ({
  onRouteChange,
}) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simProgress, setSimProgress] = useState(0);
  const [simResults, setSimResults] = useState<{
    processed: number;
    matched: number;
    discrepancies: number;
    timeMs: number;
  } | null>(null);

  const runSimulation = () => {
    sound.playPop(550, 0.05);
    setIsSimulating(true);
    setSimProgress(0);
    setSimResults(null);

    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      setSimProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setIsSimulating(false);
        sound.playFanfare();
        setSimResults({
          processed: 10000,
          matched: 9988,
          discrepancies: 12,
          timeMs: 342,
        });
      }
    }, 120);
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
        <div className="flex flex-wrap items-center gap-2.5 mb-6 text-xs font-mono text-[#34A853]">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 font-bold">
            TEARDOWN // 01
          </span>
          <span className="text-[#6E6E73]">•</span>
          <span className="text-white/80">TECHROVER SOLUTIONS</span>
          <span className="text-[#6E6E73]">•</span>
          <span className="text-[#86868B]">SEP 2025 – AUG 2026</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] font-sans">
          From 3–4 Months to 20 Minutes: Automating Enterprise Financial Reconciliation.
        </h1>

        <p className="text-base sm:text-xl text-[#A1A1A6] mt-6 leading-relaxed font-normal max-w-4xl">
          How I architected and delivered an automated reconciliation platform end-to-end, replacing months of manual Excel auditing with atomic PostgreSQL validation—becoming the engineering team&apos;s system of record.
        </p>

        {/* Metric Badges Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/[0.06]">
          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Time Savings
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#34A853] font-mono mt-1">
              99%+
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">3-4 mo → 20 min</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Batch Throughput
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono mt-1">
              100K+
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">Txns per run</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Delivery Role
            </span>
            <div className="text-xl sm:text-2xl font-bold text-white font-sans mt-2">
              Full-Stack
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">End-to-End Solo</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Adoption
            </span>
            <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-sans mt-2">
              Record
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">Team System of Record</span>
          </div>
        </div>
      </header>

      {/* Main Narrative Body */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* Section 1: The Bottleneck */}
        <section className="space-y-5">
          <div className="text-xs font-mono uppercase tracking-widest text-[#6E6E73] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            <span>01 // THE ANATOMY OF THE BOTTLENECK</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            When Financial Audits Paralyze Engineering & Operations
          </h2>

          <div className="text-sm sm:text-base text-[#A1A1A6] leading-relaxed space-y-4 font-normal">
            <p>
              In high-volume transaction environments, financial discrepancies are inevitable: payment gateway webhook drops, rounding errors, delayed bank settlements, and mismatched external reference IDs.
            </p>
            <p>
              Before this platform, Techrover&apos;s operations team manually cross-referenced massive Excel spreadsheets across multiple banking partners and payment providers. The process required <strong>3 to 4 months of continuous manual labor</strong> for every quarterly closing cycle. It was slow, emotionally draining, and vulnerable to human oversight.
            </p>
          </div>
        </section>

        {/* Section 2: The Solution Architecture */}
        <section className="space-y-6">
          <div className="text-xs font-mono uppercase tracking-widest text-[#6E6E73] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>02 // THE ARCHITECTURAL BLUEPRINT</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Atomic Multi-Phase Validation Pipeline
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-3">
              <Database className="w-6 h-6 text-emerald-400" />
              <h3 className="text-lg font-bold text-white">PostgreSQL Storage</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Partitioned transaction tables with compound indexing on reference keys and idempotency constraints, preventing duplicate reconciliations.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-3">
              <Cpu className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-bold text-white">Worker Queues & Redis</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Decoupled file ingestion from verification workers. Redis distributed locks guarantee that simultaneous batch runs never mutate overlapping rows.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-3">
              <Zap className="w-6 h-6 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Socket.IO Telemetry</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Live WebSocket progress streaming directly into a tailored React operations dashboard, providing sub-50ms feedback on matching rates.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Interactive Proof-of-Work Simulator */}
        <section className="p-8 sm:p-10 rounded-[28px] bg-gradient-to-b from-[#121218] to-[#0A0A0E] border border-white/[0.1] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block mb-1">
                INTERACTIVE PROOF OF WORK
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Live Batch Reconciliation Simulator
              </h3>
            </div>

            <button
              onClick={runSimulation}
              disabled={isSimulating}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-lg group"
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-black" />
                  <span>Processing Batch...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-black" />
                  <span>Run 10,000 Transaction Test</span>
                </>
              )}
            </button>
          </div>

          {/* Visual Tachometer / Speed Dial Widget */}
          <div className="pt-2">
            <VisualRecon />
          </div>

          {/* Simulated Live Progress Bar */}
          {isSimulating && (
            <div className="space-y-2 animate-fadeIn pt-4">
              <div className="flex justify-between text-xs font-mono text-[#A1A1A6]">
                <span>Chunked Validation Progress:</span>
                <span className="text-emerald-400 font-bold">{simProgress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-150"
                  style={{ width: `${simProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Simulation Output Results */}
          {simResults && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/[0.06] text-xs font-mono animate-fadeIn">
              <div className="p-3 rounded-xl bg-white/[0.03]">
                <span className="text-[#6E6E73] block">Processed Records</span>
                <span className="text-base font-bold text-white">{simResults.processed.toLocaleString()}</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <span className="text-emerald-400 block">Matched (Clean)</span>
                <span className="text-base font-bold text-emerald-300">{simResults.matched.toLocaleString()}</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <span className="text-amber-400 block">Flagged Discrepancies</span>
                <span className="text-base font-bold text-amber-300">{simResults.discrepancies}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03]">
                <span className="text-[#6E6E73] block">Engine Execution Time</span>
                <span className="text-base font-bold text-white">{simResults.timeMs} ms</span>
              </div>
            </div>
          )}
        </section>

        {/* Section 4: Production Takeaway */}
        <section className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-[#6E6E73] flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>03 // PRODUCTION TAKEAWAY</span>
          </div>

          <h2 className="text-2xl font-bold text-white tracking-tight">
            The Measurable Outcome
          </h2>

          <p className="text-sm sm:text-base text-[#A1A1A6] leading-relaxed">
            By shifting financial validation from post-facto manual spreadsheets into an automated, idempotent PostgreSQL pipeline, Techrover slashed verification turnaround time from months to less than 30 minutes. The platform became the official system of record for the organization.
          </p>
        </section>

      </div>

      {/* Chapter Forward / Backward Navigation Footer */}
      <footer className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 border-t border-white/[0.08] flex items-center justify-between">
        <button
          onClick={() => {
            sound.playPop(480, 0.03);
            onRouteChange('cover');
          }}
          className="text-xs font-mono text-[#86868B] hover:text-white transition-colors cursor-pointer"
        >
          ← Issue Index
        </button>

        <button
          onClick={() => {
            sound.playPop(520, 0.04);
            onRouteChange('teardown-sanchaya');
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg group"
        >
          <span>Next: 02 Sanchaya WebRTC Mesh</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>

    </article>
  );
};
