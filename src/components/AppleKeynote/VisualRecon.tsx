import React from 'react';
import { Check, AlertCircle, ArrowRight } from 'lucide-react';

export const VisualRecon: React.FC = () => {
  const rows = [
    { ref: 'TXN-8041', source: 'Bank Clearing Feed', db: 'PostgreSQL Core', status: 'Matched' as const },
    { ref: 'TXN-8042', source: 'Settlement Batch', db: 'PostgreSQL Core', status: 'Matched' as const },
    { ref: 'TXN-8043', source: 'Fee Variance Rule', db: 'Audit Queue', status: 'Flagged' as const },
  ];

  return (
    <div className="relative w-full min-h-[260px] 3xl:min-h-[300px] p-5 sm:p-6 3xl:p-8 flex items-center justify-center select-none overflow-hidden bg-gradient-to-br from-neutral-100 via-stone-100 to-emerald-50/40 dark:from-[#121417] dark:via-[#101215] dark:to-[#0C1512]">
      {/* Elevated Product UI Sheet */}
      <div className="w-full rounded-xl bg-white dark:bg-[#17191D] border border-neutral-200/90 dark:border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)] overflow-hidden text-left">
        
        {/* Clean App Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-200/80 dark:border-white/[0.07] bg-neutral-50/70 dark:bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
              Ledger Reconciliation
            </span>
            <span className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 hidden sm:inline">
              • System of Record
            </span>
          </div>
          <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md font-medium whitespace-nowrap">
            20–30 min run
          </span>
        </div>

        {/* Crisp Table Header */}
        <div className="grid grid-cols-12 px-4 py-2 text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 border-b border-neutral-100 dark:border-white/[0.05]">
          <span className="col-span-3">Ref</span>
          <span className="col-span-5">Validation</span>
          <span className="col-span-4 text-right">Result</span>
        </div>

        {/* Clean Rows */}
        <div className="divide-y divide-neutral-100 dark:divide-white/[0.05] text-[11px] sm:text-xs">
          {rows.map((row) => (
            <div
              key={row.ref}
              className="grid grid-cols-12 items-center px-4 py-2.5 hover:bg-neutral-50/80 dark:hover:bg-white/[0.02] transition-colors"
            >
              <span className="col-span-3 font-mono font-medium text-neutral-800 dark:text-neutral-200">
                {row.ref}
              </span>
              <span className="col-span-5 text-neutral-500 dark:text-neutral-400 truncate pr-2">
                {row.source}
              </span>
              <div className="col-span-4 flex justify-end">
                {row.status === 'Matched' ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400">
                    <Check className="w-3 h-3" />
                    <span>Matched</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-amber-700 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                    <AlertCircle className="w-3 h-3" />
                    <span>Flagged</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quiet Footer Summary */}
        <div className="px-4 py-2.5 border-t border-neutral-200/70 dark:border-white/[0.06] bg-neutral-50/80 dark:bg-white/[0.02] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <span className="text-neutral-400 line-through">3–4 mo Excel audit</span>
          <span className="text-neutral-700 dark:text-neutral-300 font-medium inline-flex items-center gap-1.5">
            <ArrowRight className="w-3 h-3 text-emerald-500" />
            <span>Automated DB pipeline</span>
          </span>
        </div>
      </div>
    </div>
  );
};
