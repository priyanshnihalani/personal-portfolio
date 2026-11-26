import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Wifi, Radio, HardDrive, Cpu } from 'lucide-react';

export const VisualSanchaya: React.FC = () => {
  return (
    <div className="relative w-full min-h-[280px] p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden rounded-2xl bg-[#0B1015] border border-white/[0.08] shadow-2xl text-left">
      {/* Ambient background soft glow */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-cyan-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-emerald-600/10 blur-3xl pointer-events-none" />

      {/* Top Application Header Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600/80" />
          </div>
          <span className="text-xs font-mono text-neutral-400 ml-2 truncate hidden sm:inline">
            sanchaya.mesh/p2p-telemetry
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-mono text-cyan-300 whitespace-nowrap">
            <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
            <span>P2P Mesh</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 whitespace-nowrap">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>DTLS Safe</span>
          </span>
        </div>
      </div>

      {/* Main SaaS Dashboard Split View */}
      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-3.5 my-auto">
        {/* Left Column: Peer Nodes & WebRTC Transport */}
        <div className="xl:col-span-7 p-3 rounded-xl bg-neutral-900/80 border border-white/[0.06] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold text-[10px] font-mono shrink-0">
                <Wifi className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-white block leading-none truncate">
                  DataChannel Stream
                </span>
                <span className="text-[10px] text-neutral-400 font-mono truncate block">
                  RTCDataChannel • SCTP Transport
                </span>
              </div>
            </div>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded shrink-0 whitespace-nowrap">
              ICE Host Pair
            </span>
          </div>

          {/* Node Connection Flow */}
          <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono">
            <div className="p-2 rounded-lg bg-black/40 border border-white/[0.04] min-w-0">
              <div className="text-[9px] uppercase tracking-wider text-neutral-400 mb-0.5">Origin Peer</div>
              <div className="text-neutral-200 font-semibold truncate text-[10px] sm:text-[11px]">Peer_Alpha (Host)</div>
              <div className="text-[10px] text-emerald-400 mt-0.5">STUN: Direct</div>
            </div>
            <div className="p-2 rounded-lg bg-black/40 border border-white/[0.04] min-w-0">
              <div className="text-[9px] uppercase tracking-wider text-neutral-400 mb-0.5">Target Peer</div>
              <div className="text-neutral-200 font-semibold truncate text-[10px] sm:text-[11px]">Peer_Bravo (Recv)</div>
              <div className="text-[10px] text-cyan-400 mt-0.5">Buffer: 0 Drop</div>
            </div>
          </div>

          {/* Chunk Stream Throughput Bar */}
          <div className="pt-1 border-t border-white/[0.04]">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-1">
              <span>Streaming: 2.4 GB</span>
              <span className="text-cyan-400 font-bold">142.8 MB/s</span>
            </div>
            <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 rounded-full animate-pulse" />
            </div>
          </div>
        </div>

        {/* Right Column: Cost & Network Efficiency Telemetry */}
        <div className="xl:col-span-5 p-3 rounded-xl bg-neutral-900/80 border border-white/[0.06] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                Cloud Egress Cost
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="flex items-baseline gap-1.5 my-1">
              <span className="text-3xl font-black text-emerald-400 font-mono tracking-tight">
                $0.00
              </span>
              <span className="text-xs font-mono text-neutral-400">/ TB</span>
              <span className="text-[10px] font-mono text-emerald-400 ml-auto font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                100% P2P
              </span>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-white/[0.04] text-[10px] font-mono">
            <div className="flex justify-between">
              <span className="text-neutral-400">TURN Relay:</span>
              <span className="text-emerald-400 font-bold">Bypassed (0 Bytes)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Integrity:</span>
              <span className="text-neutral-200">SHA-256 Verified</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">RTT Latency:</span>
              <span className="text-cyan-400 font-bold">12ms Direct</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Status Feed */}
      <div className="relative z-10 flex items-center justify-between pt-2.5 mt-2 border-t border-white/[0.06] text-[10px] font-mono text-neutral-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Zero central storage buffers • Direct browser-to-browser stream</span>
        </span>
        <span className="text-neutral-300 hidden sm:inline">Socket.IO Signaling</span>
      </div>
    </div>
  );
};
