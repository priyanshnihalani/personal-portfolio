import React from 'react';
import { Database, ShieldCheck, CheckCircle2, Zap, ArrowRight, FileCheck2 } from 'lucide-react';

export const VisualRecon: React.FC = () => {
  return (
    <div className="relative w-full min-h-[280px] 3xl:min-h-[320px] 4xl:min-h-[360px] p-4 sm:p-5 3xl:p-6 4xl:p-8 flex flex-col justify-between select-none overflow-hidden rounded-2xl bg-[#0F1412] border border-white/[0.08] shadow-2xl text-left">
      {/* Ambient background soft glow */}
      <div className="absolute top-0 right-0 w-64 h-64 3xl:w-96 3xl:h-96 rounded-full bg-emerald-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 3xl:w-96 3xl:h-96 rounded-full bg-teal-600/10 blur-3xl pointer-events-none" />

      {/* Top Application Header Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
          </div>
          <span className="text-xs 3xl:text-sm font-mono text-neutral-400 ml-2 truncate hidden sm:inline">
            recon.techrover/audit-engine
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] 3xl:text-xs font-mono text-emerald-400 whitespace-nowrap">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>PostgreSQL Core</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-[10px] 3xl:text-xs font-mono text-teal-300 whitespace-nowrap">
            <Zap className="w-3 h-3 text-teal-400" />
            <span>20–30 Mins Batch</span>
          </span>
        </div>
      </div>

      {/* Main SaaS Dashboard Split View */}
      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-3.5 3xl:gap-5 my-auto">
        {/* Left Column: Dual-Ledger Ingestion & Validation */}
        <div className="xl:col-span-7 p-3 3xl:p-4 rounded-xl bg-neutral-900/80 border border-white/[0.06] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 3xl:w-8 3xl:h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-bold text-[10px] 3xl:text-xs font-mono shrink-0">
                <Database className="w-3.5 h-3.5 3xl:w-4 3xl:h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-xs 3xl:text-sm font-bold text-white block leading-none truncate">
                  Dual-Ledger Audit Pipeline
                </span>
                <span className="text-[10px] 3xl:text-xs text-neutral-400 font-mono block">
                  PostgreSQL Core vs Clearinghouse ISO 8583
                </span>
              </div>
            </div>
            <span className="text-[10px] 3xl:text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded shrink-0 whitespace-nowrap">
              Automated Match
            </span>
          </div>

          {/* Ledger Verification Rules */}
          <div className="space-y-1.5 pt-1 text-[11px] 3xl:text-xs font-mono">
            <div className="flex items-center justify-between p-1.5 rounded bg-black/40 border border-white/[0.04] gap-2">
              <span className="text-neutral-400 truncate">Ledger Sources:</span>
              <span className="text-emerald-400 font-semibold shrink-0 whitespace-nowrap">Bank Feed ⟷ Internal DB</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded bg-black/40 border border-white/[0.04] gap-2">
              <span className="text-neutral-400 truncate">Audit Logic:</span>
              <span className="text-teal-300 font-medium shrink-0 whitespace-nowrap">Reference ID &amp; Amount Rules</span>
            </div>
          </div>

          {/* Speedup Benchmark Bar */}
          <div className="pt-1 border-t border-white/[0.04]">
            <div className="flex items-center justify-between text-[10px] 3xl:text-xs font-mono text-neutral-400 mb-1">
              <span className="line-through text-red-400/80">3–4 Months (Manual Excel)</span>
              <span className="text-emerald-400 font-bold inline-flex items-center gap-1">
                <ArrowRight className="w-3 h-3" /> 20–30 Mins Automated
              </span>
            </div>
            <div className="w-full bg-neutral-800 h-1.5 3xl:h-2 rounded-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-green-300 rounded-full animate-pulse" />
            </div>
          </div>
        </div>

        {/* Right Column: Speedup & Integrity Telemetry */}
        <div className="xl:col-span-5 p-3 3xl:p-4 rounded-xl bg-neutral-900/80 border border-white/[0.06] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] 3xl:text-xs font-mono uppercase tracking-wider text-neutral-400">
                Audit Acceleration
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="flex items-baseline gap-1.5 my-1">
              <span className="text-3xl 3xl:text-4xl 4xl:text-5xl font-black text-emerald-400 font-mono tracking-tight">
                -99%
              </span>
              <span className="text-xs 3xl:text-sm font-mono text-neutral-400">Time</span>
              <span className="text-[10px] 3xl:text-xs font-mono text-emerald-400 ml-auto font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                System of Record
              </span>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-white/[0.04] text-[10px] 3xl:text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-neutral-400">Human Error:</span>
              <span className="text-emerald-400 font-bold">Eliminated</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Cache Layer:</span>
              <span className="text-neutral-200">Redis In-Memory</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Discrepancies:</span>
              <span className="text-teal-400 font-bold">Automated Flagging</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Status Feed */}
      <div className="relative z-10 flex items-center justify-between pt-2.5 mt-2 border-t border-white/[0.06] text-[10px] 3xl:text-xs font-mono text-neutral-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Automated reconciliation pipeline eliminating manual Excel audits • Techrover Solutions</span>
        </span>
        <span className="text-neutral-300 hidden sm:inline">PostgreSQL Core</span>
      </div>
    </div>
  );
};
