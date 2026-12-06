import React from 'react';
import { QrCode, CreditCard, Radio } from 'lucide-react';

export const VisualAutoOps: React.FC = () => {
  const modules = [
    {
      icon: QrCode,
      title: 'Online Reservation Pass',
      meta: 'Pre-booked digital gate access',
      tag: 'Active',
    },
    {
      icon: CreditCard,
      title: 'Cashless Checkout Flow',
      meta: 'Replaces physical booth cash handling',
      tag: 'Verified',
    },
    {
      icon: Radio,
      title: 'Socket.IO Slot Sync',
      meta: 'Live telemetry across 16 properties',
      tag: 'Real-Time',
    },
  ];

  return (
    <div className="relative w-full min-h-[260px] 3xl:min-h-[300px] p-5 sm:p-6 3xl:p-8 flex items-center justify-center select-none overflow-hidden bg-gradient-to-br from-stone-100 via-amber-50/40 to-neutral-200/70 dark:from-[#161411] dark:via-[#12110F] dark:to-[#0C0B0A]">
      
      {/* Clean Multi-Tenant Facility Console */}
      <div className="w-full rounded-xl bg-white dark:bg-[#181715] border border-neutral-200/90 dark:border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)] overflow-hidden text-left">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-200/80 dark:border-white/[0.07] bg-neutral-50/70 dark:bg-white/[0.02]">
          <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
            Parking Enforcement Portal
          </span>
          <span className="text-[11px] font-mono text-amber-700 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md font-medium whitespace-nowrap">
            16 Hotel Properties
          </span>
        </div>

        {/* Clean Architectural Module List */}
        <div className="divide-y divide-neutral-100 dark:divide-white/[0.05]">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-neutral-50/80 dark:hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/70 dark:border-white/[0.08] flex items-center justify-center text-neutral-700 dark:text-neutral-300 shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-neutral-900 dark:text-neutral-100 truncate">
                      {mod.title}
                    </div>
                    <div className="text-[10px] text-neutral-500 dark:text-neutral-400 truncate">
                      {mod.meta}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded shrink-0 whitespace-nowrap">
                  {mod.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* Quiet Impact Footer */}
        <div className="px-4 py-2.5 border-t border-neutral-200/70 dark:border-white/[0.06] bg-neutral-50/80 dark:bg-white/[0.02] flex items-center justify-between text-[11px] font-mono">
          <span className="text-neutral-500 dark:text-neutral-400">Multi-Tenant Architecture</span>
          <span className="text-neutral-900 dark:text-white font-semibold">~70% Less Manpower</span>
        </div>

      </div>
    </div>
  );
};
