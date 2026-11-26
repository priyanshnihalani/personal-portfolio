import React, { useState } from 'react';
import { EditorialRoute } from '../../types/editorial';
import { sound } from '../../utils/soundEngine';
import { VisualSanchaya } from '../AppleKeynote/VisualSanchaya';
import { ArrowLeft, ArrowRight, Radio, Shield, Network, Zap, Play, CheckCircle2 } from 'lucide-react';

interface TeardownSanchayaProps {
  onRouteChange: (route: EditorialRoute) => void;
}

export const TeardownSanchaya: React.FC<TeardownSanchayaProps> = ({
  onRouteChange,
}) => {
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [streamBytes, setStreamBytes] = useState(0);

  const startP2PStream = () => {
    sound.playPop(560, 0.05);
    setIsTransmitting(true);
    setStreamBytes(0);

    const interval = setInterval(() => {
      setStreamBytes((prev) => {
        if (prev >= 1024) {
          clearInterval(interval);
          setIsTransmitting(false);
          sound.playFanfare();
          return 1024;
        }
        return prev + 64;
      });
    }, 100);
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
        <div className="flex flex-wrap items-center gap-2.5 mb-6 text-xs font-mono text-[#4285F4]">
          <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 font-bold">
            TEARDOWN // 02
          </span>
          <span className="text-[#6E6E73]">•</span>
          <span className="text-white/80">DISTRIBUTED P2P PIPES</span>
          <span className="text-[#6E6E73]">•</span>
          <span className="text-[#86868B]">FLAGSHIP SYSTEM</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] font-sans">
          Zero-Bandwidth Mesh: High-Throughput Peer-to-Peer File Transfer over WebRTC.
        </h1>

        <p className="text-base sm:text-xl text-[#A1A1A6] mt-6 leading-relaxed font-normal max-w-4xl">
          How Sanchaya eliminates central server bandwidth costs by routing multi-gigabyte file payloads directly between browser tabs using WebRTC DataChannels, STUN/TURN fallback, and real-time Socket.IO signaling.
        </p>

        {/* Metric Badges Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/[0.06]">
          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Server Bandwidth
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#4285F4] font-mono mt-1">
              $0.00
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">Zero cloud storage bills</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Protocol
            </span>
            <div className="text-xl sm:text-2xl font-bold text-white font-sans mt-2">
              WebRTC
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">SCTP DataChannels</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Signaling
            </span>
            <div className="text-xl sm:text-2xl font-bold text-white font-sans mt-2">
              Socket.IO
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">QR Code Room Pairing</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F0F14] border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73] block">
              Encryption
            </span>
            <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-sans mt-2">
              DTLS/SRTP
            </div>
            <span className="text-[11px] text-[#86868B] block mt-0.5">Peer-to-Peer End-to-End</span>
          </div>
        </div>
      </header>

      {/* Main Narrative Body */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* Section 1: The Problem */}
        <section className="space-y-5">
          <div className="text-xs font-mono uppercase tracking-widest text-[#6E6E73] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span>01 // THE CLOUD STORAGE TRAP</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Why Routing Everything Through Central S3 Buckets Breaks at Scale
          </h2>

          <div className="text-sm sm:text-base text-[#A1A1A6] leading-relaxed space-y-4 font-normal">
            <p>
              Traditional file sharing architectures (WeTransfer, Google Drive, S3 buckets) require every byte to be uploaded to a central server before being downloaded by the recipient. This incurs double bandwidth charges, storage expiration maintenance, and privacy compliance liabilities.
            </p>
            <p>
              When two users are in the same local network or even across geographic regions, routing gigabytes through third-party cloud data centers is an architectural anti-pattern. Sanchaya cuts the server out of the payload loop entirely.
            </p>
          </div>
        </section>

        {/* Section 2: Interactive P2P Mesh Visualizer */}
        <section className="p-8 sm:p-10 rounded-[28px] bg-gradient-to-b from-[#121218] to-[#0A0A0E] border border-white/[0.1] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#4285F4] font-bold block mb-1">
                P2P DATA PIPE SIMULATION
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Peer-to-Peer Signaling & Chunk Stream
              </h3>
            </div>

            <button
              onClick={startP2PStream}
              disabled={isTransmitting}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-lg group"
            >
              {isTransmitting ? (
                <>
                  <Radio className="w-4 h-4 animate-pulse text-blue-600" />
                  <span>Streaming Chunks ({streamBytes} MB)...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-black" />
                  <span>Test Direct P2P Transfer</span>
                </>
              )}
            </button>
          </div>

          {/* Sanchaya Visual Mesh Graphic */}
          <div className="pt-2">
            <VisualSanchaya />
          </div>

          {/* Stream Telemetry */}
          {isTransmitting && (
            <div className="space-y-2 animate-fadeIn pt-4">
              <div className="flex justify-between text-xs font-mono text-[#A1A1A6]">
                <span>Chunked Backpressure Buffer:</span>
                <span className="text-blue-400 font-bold">{streamBytes} / 1024 MB Transmitted</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all duration-100"
                  style={{ width: `${(streamBytes / 1024) * 100}%` }}
                />
              </div>
            </div>
          )}
        </section>

        {/* Section 3: Technical Blueprint */}
        <section className="space-y-6">
          <div className="text-xs font-mono uppercase tracking-widest text-[#6E6E73] flex items-center gap-2">
            <Network className="w-4 h-4 text-blue-400" />
            <span>02 // CHUNKED FLOW CONTROL & ICE NEGOTIATION</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Managing Browser Backpressure
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-3">
              <h3 className="text-base font-bold text-white">Chunk Slicing (64KB ArrayBuffers)</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Files are read via FileReader in 64KB binary chunks. If the WebRTC internal buffer exceeds threshold, sender pauses until the receiver fires buffer drainage events.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0F0F14] border border-white/[0.06] space-y-3">
              <h3 className="text-base font-bold text-white">STUN/TURN NAT Traversal</h3>
              <p className="text-xs text-[#86868B] leading-relaxed">
                Socket.IO facilitates ICE candidate exchanges and SDP offer/answers. Symmetric NATs fall back seamlessly to TURN relay with end-to-end payload confidentiality.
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
            onRouteChange('teardown-recon');
          }}
          className="text-xs font-mono text-[#86868B] hover:text-white transition-colors cursor-pointer"
        >
          ← 01 Financial Reconciliation
        </button>

        <button
          onClick={() => {
            sound.playPop(520, 0.04);
            onRouteChange('teardown-profiliio');
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg group"
        >
          <span>Next: 03 Profiliio GenAI Engine</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>

    </article>
  );
};
