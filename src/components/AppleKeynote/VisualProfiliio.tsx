import React from 'react';
import { Sparkles, Check } from 'lucide-react';

export const VisualProfiliio: React.FC = () => {
  return (
    <div className="relative w-full min-h-[260px] 3xl:min-h-[300px] p-5 sm:p-6 3xl:p-8 flex items-center justify-center select-none overflow-hidden bg-gradient-to-br from-stone-100 via-neutral-100 to-purple-50/50 dark:from-[#141318] dark:via-[#111015] dark:to-[#17121E]">
      
      {/* Tactile Split Resume Canvas */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch text-left">
        
        {/* Left: Live Paper Document Sheet */}
        <div className="sm:col-span-7 rounded-xl bg-white dark:bg-[#191A20] border border-neutral-200/90 dark:border-white/[0.08] shadow-[0_10px_28px_rgba(0,0,0,0.06)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)] p-4 flex flex-col justify-between space-y-3">
          {/* Document Top Header */}
          <div className="flex items-center justify-between border-b border-neutral-100 dark:border-white/[0.06] pb-2.5">
            <div>
              <div className="text-xs font-bold text-neutral-900 dark:text-white leading-tight">
                Priyansh Nihalani
              </div>
              <div className="text-[10px] font-mono text-neutral-400">
                Full Stack Backend First AI Engineer
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.06] text-neutral-600 dark:text-neutral-300">
              ATS Layout
            </span>
          </div>

          {/* Inline AI Enhancement Highlight */}
          <div className="space-y-2">
            <div className="w-24 h-1.5 rounded-full bg-neutral-200 dark:bg-white/10" />
            <div className="p-2.5 rounded-lg bg-purple-50/90 dark:bg-purple-500/10 border border-purple-200/80 dark:border-purple-400/25 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-purple-700 dark:text-purple-300">
                  <Sparkles className="w-3 h-3" />
                  <span>Groq LPU Rewrite</span>
                </span>
                <span className="text-[10px] font-mono text-purple-600 dark:text-purple-300">
                  Schema Valid
                </span>
              </div>
              <p className="text-[11px] text-neutral-700 dark:text-neutral-200 leading-snug">
                Automated financial reconciliation pipeline cutting 3–4 month manual audits to 20–30 minutes.
              </p>
            </div>
            <div className="w-4/5 h-1.5 rounded-full bg-neutral-100 dark:bg-white/[0.05]" />
          </div>
        </div>

        {/* Right: ATS Alignment & Template Inspector */}
        <div className="sm:col-span-5 rounded-xl bg-white/90 dark:bg-[#191A20]/95 border border-neutral-200/90 dark:border-white/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-4 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-2.5">
              Keyword Match
            </div>
            <div className="space-y-2 text-[11px] font-mono">
              {['Node.js & PostgreSQL', 'Groq API Inference', 'AWS CI/CD Deploy'].map((item) => (
                <div key={item} className="flex items-center justify-between gap-2 text-neutral-700 dark:text-neutral-300">
                  <span className="truncate">{item}</span>
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-neutral-100 dark:border-white/[0.06] flex items-center justify-between text-[10px] font-mono">
            <span className="text-neutral-400">PDF Export</span>
            <span className="px-2 py-0.5 rounded bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold">
              Synced
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
