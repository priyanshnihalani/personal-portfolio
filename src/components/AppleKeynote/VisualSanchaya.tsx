import React from 'react';
import { Laptop, Smartphone, Lock, ArrowLeftRight, FileArchive } from 'lucide-react';

export const VisualSanchaya: React.FC = () => {
  return (
    <div className="relative w-full min-h-[260px] 3xl:min-h-[300px] p-5 sm:p-6 3xl:p-8 flex items-center justify-center select-none overflow-hidden bg-gradient-to-br from-slate-100 via-sky-50/50 to-neutral-200/60 dark:from-[#101419] dark:via-[#0D1217] dark:to-[#0A0E12]">
      
      {/* Centered Minimal P2P Transfer Window */}
      <div className="w-full max-w-[440px] rounded-2xl bg-white dark:bg-[#161A20] border border-neutral-200/90 dark:border-white/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.06)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.45)] p-4 sm:p-5 space-y-4 text-left">
        
        {/* Direct Peer Connection Diagram */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/70 dark:border-white/[0.08] flex items-center justify-center text-neutral-700 dark:text-neutral-200 shrink-0">
              <Laptop className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-neutral-900 dark:text-white truncate">
                Sender Peer
              </div>
              <div className="text-[10px] font-mono text-neutral-400">Browser Host</div>
            </div>
          </div>

          {/* Direct WebRTC Bridge */}
          <div className="flex flex-col items-center gap-1 shrink-0 px-2">
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-mono text-cyan-700 dark:text-cyan-300">
              <Lock className="w-2.5 h-2.5" />
              <span>WebRTC</span>
            </div>
            <ArrowLeftRight className="w-3.5 h-3.5 text-neutral-400" />
          </div>

          <div className="flex items-center gap-2.5 min-w-0 justify-end">
            <div className="min-w-0 text-right">
              <div className="text-xs font-semibold text-neutral-900 dark:text-white truncate">
                Target Peer
              </div>
              <div className="text-[10px] font-mono text-neutral-400">QR Paired</div>
            </div>
            <div className="w-9 h-9 rounded-xl bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/70 dark:border-white/[0.08] flex items-center justify-center text-neutral-700 dark:text-neutral-200 shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Active Chunked Stream Row */}
        <div className="p-3 rounded-xl bg-neutral-50 dark:bg-black/30 border border-neutral-200/70 dark:border-white/[0.06] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <FileArchive className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200 truncate">
                Direct Binary Stream
              </span>
            </div>
            <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-medium shrink-0">
              Chunked SCTP
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-neutral-200 dark:bg-white/10 overflow-hidden">
            <div className="w-3/4 h-full rounded-full bg-cyan-500" />
          </div>
        </div>

        {/* Quiet Metadata Bar */}
        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
          <span>Socket.IO Signaling • STUN</span>
          <span className="text-neutral-900 dark:text-white font-semibold">$0 Server Storage</span>
        </div>

      </div>
    </div>
  );
};
