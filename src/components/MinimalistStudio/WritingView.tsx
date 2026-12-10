import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';
import { Play, RefreshCw, Radio, Sparkles, ChevronRight, Layers } from 'lucide-react';
import { VisualRecon } from '../AppleKeynote/VisualRecon';
import { VisualSanchaya } from '../AppleKeynote/VisualSanchaya';
import { VisualProfiliio } from '../AppleKeynote/VisualProfiliio';
import { VisualAutoOps } from '../AppleKeynote/VisualAutoOps';
import { StudioFooter } from './StudioFooter';

interface WritingViewProps {
  initialArticleIndex?: number;
}

export const WritingView: React.FC<WritingViewProps> = ({ initialArticleIndex = 0 }) => {
  const [selectedArticle, setSelectedArticle] = useState<number>(initialArticleIndex);
  const [isSimulatingRecon, setIsSimulatingRecon] = useState(false);
  const [reconDone, setReconDone] = useState(false);

  const [isSimulatingP2P, setIsSimulatingP2P] = useState(false);
  const [p2pProgress, setP2pProgress] = useState(0);

  const [isSimulatingAts, setIsSimulatingAts] = useState(false);
  const [atsDone, setAtsDone] = useState(false);

  const [isSimulatingParking, setIsSimulatingParking] = useState(false);
  const [parkingDone, setParkingDone] = useState(false);

  const articles = [
    {
      id: 0,
      number: '01',
      title: 'From 3–4 Months to 20–30 Minutes: Automating Enterprise Financial Reconciliation',
      readTime: '4 min read',
      date: 'Techrover Solutions • 2026',
      tags: ['PostgreSQL', 'Redis', 'Message Queues', 'React.js'],
      metric: '-99% Time',
      pipeline: ['Multi-Format Ingestion', 'Queue Workers', 'Atomic PostgreSQL Match', 'Discrepancy Audit Log'],
      summary: 'How I architected and delivered an automated reconciliation platform end-to-end, replacing months of manual Excel auditing with atomic PostgreSQL validation.',
      deepDive: 'At Techrover Solutions, financial reconciliation across multiple ledgers was previously a manual, 3–4 month spreadsheet marathon prone to human error and missed deadlines. By introducing atomic PostgreSQL transactions, structured audit logs, Redis caching, and background message-queue workers, ledger streams are now reconciled deterministically in 20–30 minutes—becoming the team’s primary system of record.',
    },
    {
      id: 1,
      number: '02',
      title: 'Eliminating Cloud Bandwidth Bills: Peer-to-Peer Streaming over WebRTC',
      readTime: '3 min read',
      date: 'Sanchaya • Distributed Systems',
      tags: ['WebRTC', 'Socket.IO', 'Node.js', 'STUN/TURN'],
      metric: '$0 Server Cost',
      pipeline: ['Socket.IO SDP Handshake', 'STUN/TURN NAT Pairing', 'RTCDataChannel SCTP', 'Chunk Backpressure Guard'],
      summary: 'Cutting central storage servers out of large file transfers using WebRTC DataChannels, adaptive chunked flow control, and direct browser streaming.',
      deepDive: 'Traditional cloud file sharing incurs heavy storage and egress fees when transferring large datasets. Sanchaya eliminates central payload storage by brokering the initial SDP/ICE handshake through a lightweight Node.js & Socket.IO signaling server, then establishing an encrypted direct browser-to-browser WebRTC DataChannel. Adaptive bufferedAmount backpressure throttling safely streams multi-chunk binaries without overflowing browser memory.',
    },
    {
      id: 2,
      number: '03',
      title: 'Sub-Second ATS Optimization: Structuring Resumes with Groq API & AWS',
      readTime: '3 min read',
      date: 'Profiliio • Applied GenAI',
      tags: ['Groq API', 'React.js', 'TypeScript', 'Prisma'],
      metric: 'Sub-Second AI',
      pipeline: ['Target JD Parsing', 'Groq LPU Inference', 'Strict JSON Schema', 'Live ATS & PDF Export'],
      summary: 'Using Groq LPU hardware to analyze candidate experience, align skills with job descriptions, and swap templates without data re-entry.',
      deepDive: 'Standard LLM endpoints can lag by several seconds during interactive resume editing. Profiliio pairs Groq LPU acceleration with deterministic JSON schema validation so users get near-instant feedback on keyword gaps and bullet enhancements while dynamically switching between ATS-compliant and modern creative layouts backed by PostgreSQL, Prisma ORM, and AWS CI/CD.',
    },
    {
      id: 3,
      number: '04',
      title: 'Automating Hotel Parking Across 16 Properties: Removing Cash Collection Risks',
      readTime: '2 min read',
      date: 'Techrover Solutions • Parking Ops',
      tags: ['Node.js', 'Express', 'PostgreSQL', 'Socket.IO'],
      metric: '~70% Less Labor',
      pipeline: ['Online Reservation', 'Digital Payment Check', 'Real-Time Slot Telemetry', 'Attendant Audit Stream'],
      summary: 'Replacing manual booth bottlenecks and physical cash collection across 16 hotel properties with automated digital payments and live slot telemetry.',
      deepDive: 'Managing parking across 16 hotel properties previously required heavy on-site booth staffing and carried physical cash reconciliation risk. We architected a multi-tenant online parking reservation and digital validation portal powered by Node.js, Express, PostgreSQL, and real-time Socket.IO slot updates, reducing operational manpower overhead by ~70%.',
    },
  ];

  const current = articles[selectedArticle];

  const handleRunRecon = () => {
    sound.playPop(550, 0.05);
    setIsSimulatingRecon(true);
    setReconDone(false);
    setTimeout(() => {
      setIsSimulatingRecon(false);
      setReconDone(true);
      sound.playFanfare();
    }, 1000);
  };

  const handleRunP2P = () => {
    sound.playPop(570, 0.05);
    setIsSimulatingP2P(true);
    setP2pProgress(0);
    const interval = setInterval(() => {
      setP2pProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSimulatingP2P(false);
          sound.playFanfare();
          return 100;
        }
        return prev + 20;
      });
    }, 140);
  };

  const handleRunAts = () => {
    sound.playPop(590, 0.05);
    setIsSimulatingAts(true);
    setAtsDone(false);
    setTimeout(() => {
      setIsSimulatingAts(false);
      setAtsDone(true);
      sound.playFanfare();
    }, 800);
  };

  const handleRunParking = () => {
    sound.playPop(610, 0.05);
    setIsSimulatingParking(true);
    setParkingDone(false);
    setTimeout(() => {
      setIsSimulatingParking(false);
      setParkingDone(true);
      sound.playFanfare();
    }, 850);
  };

  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1920px] 3xl:max-w-[2400px] 4xl:max-w-[3000px] 5xl:max-w-[3400px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-28 4xl:px-36 py-8 sm:py-14 animate-editorial-fade">
      
      {/* Top Header */}
      <section className="mb-12 border-b border-neutral-200/80 dark:border-white/[0.08] pb-8">
        <div className="flex items-center gap-2 text-xs 3xl:text-sm font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>WRITING // TECHNICAL TEARDOWNS</span>
        </div>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl 3xl:text-8xl 4xl:text-9xl font-bold tracking-tight text-neutral-900 dark:text-white font-sans">
          Engineering Case Studies
        </h1>
        <p className="text-base 3xl:text-lg 4xl:text-xl text-neutral-500 dark:text-neutral-400 mt-3 max-w-3xl 3xl:max-w-5xl">
          Architecture breakdowns of production systems, relational database transactions, WebRTC peer-to-peer streaming, and Groq-accelerated GenAI pipelines.
        </p>
      </section>

      {/* Spacious 2-Column Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 3xl:gap-14 items-start mb-24">
        
        {/* Left Column: Article Selector Cards */}
        <div className="lg:col-span-4 space-y-3.5 lg:sticky lg:top-24">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
            SELECT TEARDOWN ({articles.length})
          </div>
          {articles.map((art) => {
            const isSelected = selectedArticle === art.id;
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => {
                  sound.playPop(520, 0.04);
                  setSelectedArticle(art.id);
                }}
                className={`w-full p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${
                  isSelected
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-black border-neutral-900 dark:border-white shadow-xl'
                    : 'studio-card bg-white/85 dark:bg-[#111216]/90 text-neutral-800 dark:text-neutral-200 border-neutral-200/90 dark:border-white/[0.07] hover:border-neutral-400 dark:hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-mono font-bold ${isSelected ? 'opacity-80' : 'text-neutral-400'}`}>
                    {art.number} // {art.readTime}
                  </span>
                  <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-white/20 dark:bg-black/10'
                      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                  }`}>
                    {art.metric}
                  </span>
                </div>

                <h3 className="font-bold text-sm sm:text-base leading-snug line-clamp-2">
                  {art.title}
                </h3>

                <p className={`text-xs mt-2 line-clamp-2 leading-relaxed ${isSelected ? 'opacity-90' : 'text-neutral-500 dark:text-neutral-400'}`}>
                  {art.summary}
                </p>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-current/10 text-xs font-mono">
                  <span>{art.date.split('•')[0].trim()}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-1' : ''}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Detailed Article Body with Interactive Pipeline */}
        <article className="lg:col-span-8 studio-card bg-white/90 dark:bg-[#111216]/90 border border-neutral-200/90 dark:border-white/[0.08] p-6 sm:p-10 lg:p-12 rounded-3xl space-y-8">
          
          {/* Article Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200/80 dark:border-white/[0.08] pb-6">
            <div className="flex items-center gap-3">
              <span className="text-base font-mono font-bold text-neutral-900 dark:text-white">
                {current.number}
              </span>
              <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                {current.date}
              </span>
              <span className="text-xs font-mono text-neutral-400">• {current.readTime}</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {current.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-300 border border-neutral-200/70 dark:border-white/[0.06]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-neutral-900 dark:text-white tracking-tight leading-tight">
            {current.title}
          </h2>

          {/* Architecture Flow Strip */}
          <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-black/40 border border-neutral-200/80 dark:border-white/[0.06]">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-2.5">
              <Layers className="w-3.5 h-3.5" />
              <span>System Data Flow</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {current.pipeline.map((step, idx) => (
                <React.Fragment key={step}>
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-white/[0.08] text-neutral-800 dark:text-neutral-200 font-medium shadow-sm">
                    {step}
                  </span>
                  {idx < current.pipeline.length - 1 && (
                    <span className="text-neutral-400">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Deep Dive Summary */}
          <div className="p-5 sm:p-6 rounded-2xl bg-neutral-50/80 dark:bg-black/40 border border-neutral-200/80 dark:border-white/[0.06] space-y-2.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              EXECUTIVE SUMMARY
            </span>
            <p className="text-base sm:text-lg text-neutral-800 dark:text-neutral-200 leading-relaxed font-normal">
              {current.summary}
            </p>
          </div>

          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {current.deepDive}
          </p>

          {/* Interactive Simulator: Chapter 01 (Reconciliation) */}
          {selectedArticle === 0 && (
            <div className="rounded-2xl border border-neutral-200/90 dark:border-white/[0.08] p-5 sm:p-7 bg-neutral-50/80 dark:bg-black/50 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    PIPELINE WALKTHROUGH
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    Simulate Dual-Ledger Audit Pipeline
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleRunRecon}
                  disabled={isSimulatingRecon}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs tracking-tight hover:scale-[1.03] active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md shrink-0"
                >
                  {isSimulatingRecon ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Reconciling Ledgers...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Run Pipeline Demo</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl overflow-hidden border border-neutral-200/80 dark:border-white/[0.07] shadow-md">
                <VisualRecon />
              </div>

              {reconDone && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm font-mono text-emerald-700 dark:text-emerald-300">
                  ✓ Dual-ledger validation completed: bank feeds &amp; PostgreSQL core ledgers aligned cleanly with automated discrepancy flagging (3–4 month manual Excel audit cut to 20–30 minutes).
                </div>
              )}
            </div>
          )}

          {/* Interactive Simulator: Chapter 02 (Sanchaya P2P) */}
          {selectedArticle === 1 && (
            <div className="rounded-2xl border border-neutral-200/90 dark:border-white/[0.08] p-5 sm:p-7 bg-neutral-50/80 dark:bg-black/50 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
                    WEBRTC DATACHANNEL WALKTHROUGH
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    Direct Peer-to-Peer Chunk Stream Demo
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleRunP2P}
                  disabled={isSimulatingP2P}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs tracking-tight hover:scale-[1.03] active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md shrink-0"
                >
                  {isSimulatingP2P ? (
                    <>
                      <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
                      <span>Streaming ({p2pProgress}%)...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Simulate Direct Handshake</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl overflow-hidden border border-neutral-200/80 dark:border-white/[0.07] shadow-md">
                <VisualSanchaya />
              </div>

              {p2pProgress > 0 && (
                <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs sm:text-sm font-mono text-cyan-700 dark:text-cyan-300">
                  Direct WebRTC DataChannel active ({p2pProgress}% chunk stream demo): Socket.IO signaling complete, browser-to-browser transfer running with $0 server storage cost.
                </div>
              )}
            </div>
          )}

          {/* Interactive Simulator: Chapter 03 (Profiliio Groq ATS) */}
          {selectedArticle === 2 && (
            <div className="rounded-2xl border border-neutral-200/90 dark:border-white/[0.08] p-5 sm:p-7 bg-neutral-50/80 dark:bg-black/50 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                    GROQ LPU INFERENCE WALKTHROUGH
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    Structured ATS Optimization Demo
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleRunAts}
                  disabled={isSimulatingAts}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs tracking-tight hover:scale-[1.03] active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md shrink-0"
                >
                  {isSimulatingAts ? (
                    <>
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      <span>Extracting Schema...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Run Schema Extraction</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl overflow-hidden border border-neutral-200/80 dark:border-white/[0.07] shadow-md">
                <VisualProfiliio />
              </div>

              {atsDone && (
                <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs sm:text-sm font-mono text-purple-700 dark:text-purple-300">
                  ✓ Groq LPU extraction complete: structured ATS JSON schema parsed with live keyword gap alignment and pixel-perfect template sync.
                </div>
              )}
            </div>
          )}

          {/* Interactive Simulator: Chapter 04 (Hotel Parking Ops) */}
          {selectedArticle === 3 && (
            <div className="rounded-2xl border border-neutral-200/90 dark:border-white/[0.08] p-5 sm:p-7 bg-neutral-50/80 dark:bg-black/50 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                    16-PROPERTY FLEET WALKTHROUGH
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    Multi-Tenant Parking Telemetry Demo
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleRunParking}
                  disabled={isSimulatingParking}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs tracking-tight hover:scale-[1.03] active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md shrink-0"
                >
                  {isSimulatingParking ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Syncing 16 Properties...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Run Fleet Sync</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl overflow-hidden border border-neutral-200/80 dark:border-white/[0.07] shadow-md">
                <VisualAutoOps />
              </div>

              {parkingDone && (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm font-mono text-amber-700 dark:text-amber-300">
                  ✓ 16 hotel properties synchronized via Socket.IO: automated online validation &amp; cashless checkouts active (~70% manpower reduction).
                </div>
              )}
            </div>
          )}

          {/* Architecture Takeaways */}
          <div className="space-y-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed pt-6 border-t border-neutral-200/80 dark:border-white/[0.08]">
            <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
              Production Architecture Takeaways
            </h4>
            <p>
              When scaling operational systems, strict relational constraints and automated validation pipelines eliminate human verification bottlenecks. Decoupling ingestion from background workers via Redis locks and message queues keeps throughput steady under concurrent load.
            </p>
          </div>

        </article>

      </div>

      {/* Bottom Footer */}
      <StudioFooter />

    </div>
  );
};
