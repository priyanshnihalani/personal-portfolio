import React from 'react';
import { Building2, Activity, ShieldCheck, Zap, Layers, CheckCircle2 } from 'lucide-react';

export const VisualAutoOps: React.FC = () => {
  return (
    <div className="relative w-full min-h-[280px] p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden rounded-2xl bg-[#110F15] border border-white/[0.08] shadow-2xl text-left">
      {/* Ambient background soft glow */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-amber-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />

      {/* Top Application Header Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
          </div>
          <span className="text-xs font-mono text-neutral-400 ml-2 truncate hidden sm:inline">
            autoops.hotelcloud/fleet/telemetry
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono text-amber-300 whitespace-nowrap">
            <Building2 className="w-3 h-3 text-amber-400" />
            <span>16 Hotels</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 whitespace-nowrap">
            <Activity className="w-3 h-3 text-emerald-400" />
            <span>99.98% Up</span>
          </span>
        </div>
      </div>

      {/* Main SaaS Dashboard Split View */}
      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-3.5 my-auto">
        {/* Left Column: Fleet Real-Time Property Logs */}
        <div className="xl:col-span-7 p-3 rounded-xl bg-neutral-900/80 border border-white/[0.06] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold text-[10px] font-mono shrink-0">
                <Layers className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-white block leading-none truncate">
                  Fleet Attendant Logs
                </span>
                <span className="text-[10px] text-neutral-400 font-mono truncate block">
                  Socket.IO Multi-Tenant Engine
                </span>
              </div>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded shrink-0 whitespace-nowrap">
              Synced
            </span>
          </div>

          {/* Real-time property events */}
          <div className="space-y-1.5 pt-1 text-[11px] font-mono">
            <div className="flex items-center justify-between p-1.5 rounded bg-black/40 border border-white/[0.04] gap-2">
              <span className="text-neutral-200 truncate">Prop #01 (Grand)</span>
              <span className="text-emerald-400 font-medium shrink-0 whitespace-nowrap">412 Check-ins • QR ✓</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded bg-black/40 border border-white/[0.04] gap-2">
              <span className="text-neutral-200 truncate">Prop #04 (Hyatt)</span>
              <span className="text-emerald-400 font-medium shrink-0 whitespace-nowrap">328 Check-ins • Fast-Pass ✓</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded bg-black/40 border border-white/[0.04] gap-2">
              <span className="text-neutral-200 truncate">Prop #12 (Radisson)</span>
              <span className="text-amber-300 font-medium shrink-0 whitespace-nowrap">294 Check-ins • Cashless ✓</span>
            </div>
          </div>

          {/* Automation Bot status */}
          <div className="pt-1 border-t border-white/[0.04] flex items-center justify-between text-[10px] font-mono gap-2">
            <span className="text-neutral-400 truncate">Headless Automation:</span>
            <span className="text-amber-400 font-bold shrink-0 whitespace-nowrap">Cut $7/user/mo SaaS</span>
          </div>
        </div>

        {/* Right Column: Manpower & Efficiency Metrics */}
        <div className="xl:col-span-5 p-3 rounded-xl bg-neutral-900/80 border border-white/[0.06] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                Manpower Reduction
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="flex items-baseline gap-1.5 my-1">
              <span className="text-3xl font-black text-amber-400 font-mono tracking-tight">
                -70%
              </span>
              <span className="text-xs font-mono text-neutral-400">Labor</span>
              <span className="text-[10px] font-mono text-emerald-400 ml-auto font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                Optimized
              </span>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-white/[0.04] text-[10px] font-mono">
            <div className="flex justify-between">
              <span className="text-neutral-400">Cash Leakage:</span>
              <span className="text-emerald-400 font-bold">0% (100% Digital)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Active Gateways:</span>
              <span className="text-neutral-200">16 / 16 Online</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Audit Latency:</span>
              <span className="text-amber-400 font-bold">&lt; 100ms Push</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Status Feed */}
      <div className="relative z-10 flex items-center justify-between pt-2.5 mt-2 border-t border-white/[0.06] text-[10px] font-mono text-neutral-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Real-time multi-tenant attendant logs • Unattended automated checkout</span>
        </span>
        <span className="text-neutral-300 hidden sm:inline">Socket.IO Core</span>
      </div>
    </div>
  );
};
