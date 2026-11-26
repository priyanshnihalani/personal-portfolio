import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Cpu, ArrowUpRight, FileText, Zap } from 'lucide-react';

export const VisualProfiliio: React.FC = () => {
  return (
    <div className="relative w-full min-h-[280px] 3xl:min-h-[320px] 4xl:min-h-[360px] p-4 sm:p-5 3xl:p-6 4xl:p-8 flex flex-col justify-between select-none overflow-hidden rounded-2xl bg-[#0F1015] border border-white/[0.08] shadow-2xl text-left">
      {/* Ambient background soft glow */}
      <div className="absolute top-0 right-0 w-64 h-64 3xl:w-96 3xl:h-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 3xl:w-96 3xl:h-96 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />

      {/* Top Application Header Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
          </div>
          <span className="text-xs 3xl:text-sm font-mono text-neutral-400 ml-2 truncate hidden sm:inline">
            profiliio.ai/resume-engine
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[10px] 3xl:text-xs font-mono text-purple-300 whitespace-nowrap">
            <Zap className="w-3 h-3 text-purple-400" />
            <span>Groq LPU Accelerated</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] 3xl:text-xs font-mono text-emerald-400 whitespace-nowrap">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Structured JSON</span>
          </span>
        </div>
      </div>

      {/* Main SaaS Dashboard Split View */}
      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-3.5 3xl:gap-5 my-auto">
        {/* Left Column: Parsed Resume Extractor */}
        <div className="xl:col-span-7 p-3 3xl:p-4 rounded-xl bg-neutral-900/80 border border-white/[0.06] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 3xl:w-8 3xl:h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 font-bold text-[10px] 3xl:text-xs font-mono shrink-0">
                AI
              </div>
              <div className="min-w-0">
                <span className="text-xs 3xl:text-sm font-bold text-white block leading-none truncate">
                  Structured Resume Extraction
                </span>
                <span className="text-[10px] 3xl:text-xs text-neutral-400 font-mono truncate block">
                  Groq API LPU • Dual Layout Engine
                </span>
              </div>
            </div>
            <span className="text-[10px] 3xl:text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded shrink-0 whitespace-nowrap">
              Deterministic
            </span>
          </div>

          {/* Real architectural capabilities */}
          <div className="space-y-1.5 pt-1 text-[11px] 3xl:text-xs font-mono">
            <div className="flex items-center justify-between text-neutral-400 gap-2">
              <span className="shrink-0">Target Role:</span>
              <span className="text-neutral-200 font-medium truncate text-right">Full Stack Backend First AI</span>
            </div>
            <div className="flex items-center justify-between text-neutral-400 gap-2">
              <span className="shrink-0">Schema Parsing:</span>
              <span className="text-neutral-300 truncate text-right">Strict JSON Schema Validation</span>
            </div>
            <div className="flex items-center justify-between text-neutral-400 gap-2">
              <span className="shrink-0">Template Engine:</span>
              <span className="text-neutral-300 truncate text-right">ATS &amp; Modern Creative Layouts</span>
            </div>
          </div>

          {/* Token Generation Bar */}
          <div className="pt-1.5 border-t border-white/[0.04]">
            <div className="flex items-center justify-between text-[10px] 3xl:text-xs font-mono text-neutral-400 mb-1">
              <span>Inference Acceleration</span>
              <span className="text-blue-400 font-bold">Sub-Second Structured Stream</span>
            </div>
            <div className="w-full bg-neutral-800 h-1.5 3xl:h-2 rounded-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full animate-pulse" />
            </div>
          </div>
        </div>

        {/* Right Column: ATS Match Score & Analytics */}
        <div className="xl:col-span-5 p-3 3xl:p-4 rounded-xl bg-neutral-900/80 border border-white/[0.06] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] 3xl:text-xs font-mono uppercase tracking-wider text-neutral-400">
                Optimization Status
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="flex items-baseline gap-1.5 my-1">
              <span className="text-3xl 3xl:text-4xl 4xl:text-5xl font-black text-white font-mono tracking-tight">
                ATS
              </span>
              <span className="text-xs 3xl:text-sm font-mono text-neutral-400">Ready</span>
              <span className="text-[10px] 3xl:text-xs font-mono text-emerald-400 ml-auto font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                Production App
              </span>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-white/[0.04] text-[10px] 3xl:text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-neutral-400">Keyword Alignment:</span>
              <span className="text-emerald-400 font-bold">Live Gap Analysis</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">PDF Generator:</span>
              <span className="text-neutral-200">Pixel-Perfect Export</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Deployment:</span>
              <span className="text-purple-400 font-bold">AWS CI/CD Pipeline</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Status Feed */}
      <div className="relative z-10 flex items-center justify-between pt-2.5 mt-2 border-t border-white/[0.06] text-[10px] 3xl:text-xs font-mono text-neutral-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Real-time ATS keyword gap analysis and dual-template rendering • Production Stack</span>
        </span>
        <span className="text-neutral-300 hidden sm:inline">AWS Infrastructure</span>
      </div>
    </div>
  );
};
