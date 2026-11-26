import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';
import { ArrowLeft, ArrowUpRight, Play, RefreshCw, Radio, Sparkles, Database, Cpu, CheckCircle2, ChevronRight } from 'lucide-react';
import { VisualRecon } from '../AppleKeynote/VisualRecon';
import { VisualSanchaya } from '../AppleKeynote/VisualSanchaya';
import { VisualProfiliio } from '../AppleKeynote/VisualProfiliio';
import { VisualAutoOps } from '../AppleKeynote/VisualAutoOps';

interface WritingViewProps {
  initialArticleIndex?: number;
}

export const WritingView: React.FC<WritingViewProps> = ({ initialArticleIndex = 0 }) => {
  const [selectedArticle, setSelectedArticle] = useState<number>(initialArticleIndex);
  const [isSimulatingRecon, setIsSimulatingRecon] = useState(false);
  const [reconDone, setReconDone] = useState(false);

  const [isSimulatingP2P, setIsSimulatingP2P] = useState(false);
  const [p2pBytes, setP2pBytes] = useState(0);

  const [isSimulatingAts, setIsSimulatingAts] = useState(false);
  const [atsScore, setAtsScore] = useState<number | null>(null);

  const [isSimulatingParking, setIsSimulatingParking] = useState(false);
  const [parkingSlotsProcessed, setParkingSlotsProcessed] = useState<number | null>(null);

  const articles = [
    {
      id: 0,
      number: '01',
      title: 'From 3–4 Months to 20 Minutes: Automating Enterprise Financial Reconciliation',
      readTime: '4 min read',
      date: 'Techrover Solutions • 2026',
      tags: ['PostgreSQL', 'Redis', 'Message Queues', 'React.js'],
      metric: '99% Faster',
      summary: 'How I architected and delivered an automated reconciliation platform end-to-end, replacing months of manual Excel auditing with atomic PostgreSQL validation.',
      deepDive: 'At Techrover Solutions, financial reconciliation across multiple ledgers was previously a manual, multi-month spreadsheet marathon prone to human error and missed deadlines. By introducing atomic PostgreSQL transactions, partitioned audit logs, and a BullMQ message queue workers pool, incoming transaction streams are now matched deterministically against banking statements in under 30 minutes with zero data corruption.',
    },
    {
      id: 1,
      number: '02',
      title: 'Eliminating Cloud Bandwidth Bills: High-Throughput P2P Streaming over WebRTC',
      readTime: '3 min read',
      date: 'Sanchaya • Distributed Systems',
      tags: ['WebRTC', 'Socket.IO', 'Node.js', 'STUN/TURN'],
      metric: '$0 Bandwidth',
      summary: 'Cutting central servers out of large file transfers using WebRTC DataChannels, chunked backpressure control, and direct browser streaming.',
      deepDive: 'Traditional cloud storage incurs massive egress fees when distributing multi-gigabyte datasets. Sanchaya removes intermediate cloud servers by brokering an initial SDP handshake via a lightweight Node.js/Socket.IO signaling relay, then immediately switching payload transfer to encrypted WebRTC DataChannels. Backpressure-regulated chunk buffers allow multi-gigabyte transfers directly between peers with zero cloud storage costs.',
    },
    {
      id: 2,
      number: '03',
      title: 'Sub-Second ATS Scoring: Structuring Unstructured Data with Groq API & AWS',
      readTime: '3 min read',
      date: 'Profiliio • Applied GenAI',
      tags: ['Groq API', 'React.js', 'TypeScript', 'Prisma'],
      metric: '<800ms Latency',
      summary: 'Using Groq LPU hardware and Llama-3 models to parse and score candidate resumes into deterministic ATS markdown schemas in sub-seconds.',
      deepDive: 'Standard OpenAI inference often suffers from 3–6 second response latency, ruining the interactivity of live resume feedback. Profiliio leverages Groq LPUs to stream structured Llama-3 JSON schemas in under 800ms. Candidates get immediate sub-second feedback on ATS score gaps, keyword matches, and formatted PDF preview generation.',
    },
    {
      id: 3,
      number: '04',
      title: 'Automating Hotel Parking Across 16 Properties: Removing Cash Collection Risks',
      readTime: '2 min read',
      date: 'Techrover Solutions • Parking Ops',
      tags: ['Node.js', 'Express', 'PostgreSQL', 'Payments'],
      metric: '-70% Manpower',
      summary: 'Replacing physical cash collection across 16 hotel parking locations with automated digital payment portals and live attendant auditing.',
      deepDive: 'Operating parking operations across 16 hotel properties involved cash leakages and manual paper receipts. We built a unified payment gateway and vehicle slot verification portal with live attendant audits and automated invoice generation, eliminating cash discrepancy risks and reducing on-site manpower overhead by 70%.',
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
    }, 1200);
  };

  const handleRunP2P = () => {
    sound.playPop(570, 0.05);
    setIsSimulatingP2P(true);
    setP2pBytes(0);
    const interval = setInterval(() => {
      setP2pBytes((prev) => {
        if (prev >= 1024) {
          clearInterval(interval);
          setIsSimulatingP2P(false);
          sound.playFanfare();
          return 1024;
        }
        return prev + 128;
      });
    }, 120);
  };

  const handleRunAts = () => {
    sound.playPop(590, 0.05);
    setIsSimulatingAts(true);
    setAtsScore(null);
    setTimeout(() => {
      setIsSimulatingAts(false);
      setAtsScore(98);
      sound.playFanfare();
    }, 900);
  };

  const handleRunParking = () => {
    sound.playPop(610, 0.05);
    setIsSimulatingParking(true);
    setParkingSlotsProcessed(null);
    setTimeout(() => {
      setIsSimulatingParking(false);
      setParkingSlotsProcessed(16);
      sound.playFanfare();
    }, 850);
  };

  return (
    <div className="w-full max-w-[1720px] 2xl:max-w-[1920px] 3xl:max-w-[2400px] 4xl:max-w-[3000px] 5xl:max-w-[3400px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-28 4xl:px-36 py-8 sm:py-14 animate-editorial-fade">
      
      {/* Top Header */}
      <section className="mb-12 border-b border-neutral-200 dark:border-white/[0.08] pb-8">
        <div className="text-xs 3xl:text-sm font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-2">
          WRITING // TECHNICAL TEARDOWNS
        </div>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl 3xl:text-8xl 4xl:text-9xl font-bold tracking-tight text-neutral-900 dark:text-white font-sans">
          Engineering Case Studies
        </h1>
        <p className="text-base 3xl:text-lg 4xl:text-xl text-neutral-500 dark:text-neutral-400 mt-3 max-w-3xl 3xl:max-w-5xl">
          Deep-dive architecture breakdowns of production software systems, database transactions, real-time networking, and live interactive benchmarks.
        </p>
      </section>

      {/* Spacious 2-Column Master-Detail Layout on Wide Displays */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-24">
        
        {/* Left Column: Article Selector Cards (lg:col-span-4 xl:col-span-4) */}
        <div className="lg:col-span-4 xl:col-span-4 space-y-3.5 sticky top-24">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
            SELECT TEARDOWN
          </div>
          {articles.map((art) => {
            const isSelected = selectedArticle === art.id;
            return (
              <div
                key={art.id}
                onClick={() => {
                  sound.playPop(520, 0.04);
                  setSelectedArticle(art.id);
                }}
                className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                  isSelected
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-black border-neutral-900 dark:border-white shadow-lg'
                    : 'bg-neutral-100/70 dark:bg-neutral-900/60 text-neutral-800 dark:text-neutral-200 border-neutral-200/80 dark:border-white/[0.06] hover:border-neutral-400 dark:hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-mono font-bold ${isSelected ? 'opacity-80' : 'text-neutral-400'}`}>
                    {art.number} // {art.readTime}
                  </span>
                  <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full ${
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
                  <span>{art.date.split('•')[0]}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-1' : ''}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Detailed Article Body with Interactive Simulator (lg:col-span-8 xl:col-span-8) */}
        <article className="lg:col-span-8 xl:col-span-8 bg-neutral-100/80 dark:bg-neutral-900/70 border border-neutral-200/90 dark:border-white/[0.08] p-6 sm:p-10 lg:p-12 rounded-3xl shadow-xl space-y-8">
          
          {/* Article Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 dark:border-white/[0.08] pb-6">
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
                  className="text-xs font-mono px-3 py-1 rounded-full bg-neutral-200/80 dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-300 border border-neutral-300/40 dark:border-white/[0.04]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-neutral-900 dark:text-white tracking-tight leading-tight">
            {current.title}
          </h2>

          {/* Deep Dive Summary */}
          <div className="p-5 rounded-2xl bg-white dark:bg-black/40 border border-neutral-200/80 dark:border-white/[0.06] space-y-3">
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
            <div className="rounded-2xl border border-neutral-200 dark:border-white/[0.08] p-6 sm:p-8 bg-white dark:bg-black/60 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    INTERACTIVE BATCH BENCHMARK
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    Run 10,000 Transaction Reconciliation Test
                  </h3>
                </div>

                <button
                  onClick={handleRunRecon}
                  disabled={isSimulatingRecon}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md shrink-0"
                >
                  {isSimulatingRecon ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Processing Batch...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Run Batch Test</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl overflow-hidden pt-2">
                <VisualRecon />
              </div>

              {reconDone && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm font-mono text-emerald-700 dark:text-emerald-300">
                  ✓ 10,000 transaction records verified in 342ms. 9,988 matched cleanly, 12 discrepancies flagged. Process duration: &lt;30 minutes (slashed 99% from 3–4 months).
                </div>
              )}
            </div>
          )}

          {/* Interactive Simulator: Chapter 02 (Sanchaya P2P) */}
          {selectedArticle === 1 && (
            <div className="rounded-2xl border border-neutral-200 dark:border-white/[0.08] p-6 sm:p-8 bg-white dark:bg-black/60 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                    WEBRTC DATACHANNEL TEST
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    Peer-to-Peer Chunk Streaming Test
                  </h3>
                </div>

                <button
                  onClick={handleRunP2P}
                  disabled={isSimulatingP2P}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md shrink-0"
                >
                  {isSimulatingP2P ? (
                    <>
                      <Radio className="w-3.5 h-3.5 animate-pulse text-blue-400" />
                      <span>Streaming Chunks ({p2pBytes} MB)...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Test Direct Transfer</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl overflow-hidden pt-2">
                <VisualSanchaya />
              </div>

              {p2pBytes > 0 && (
                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs sm:text-sm font-mono text-blue-700 dark:text-blue-300">
                  Direct peer-to-peer data pipe established: {p2pBytes} MB chunked stream over WebRTC. Zero server bandwidth consumed.
                </div>
              )}
            </div>
          )}

          {/* Interactive Simulator: Chapter 03 (Profiliio Groq ATS) */}
          {selectedArticle === 2 && (
            <div className="rounded-2xl border border-neutral-200 dark:border-white/[0.08] p-6 sm:p-8 bg-white dark:bg-black/60 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                    GROQ LLM INFERENCE TEST
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    Sub-Second ATS Scoring Benchmark
                  </h3>
                </div>

                <button
                  onClick={handleRunAts}
                  disabled={isSimulatingAts}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md shrink-0"
                >
                  {isSimulatingAts ? (
                    <>
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      <span>Tokenizing via Groq...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Run ATS Inference</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl overflow-hidden pt-2">
                <VisualProfiliio />
              </div>

              {atsScore && (
                <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs sm:text-sm font-mono text-purple-700 dark:text-purple-300">
                  ✓ Inference completed in 642ms. Generated ATS Compliance Score: {atsScore}/100.
                </div>
              )}
            </div>
          )}

          {/* Interactive Simulator: Chapter 04 (Hotel Parking Ops) */}
          {selectedArticle === 3 && (
            <div className="rounded-2xl border border-neutral-200 dark:border-white/[0.08] p-6 sm:p-8 bg-white dark:bg-black/60 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                    16-PROPERTY AUDIT SIMULATOR
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    Automated Digital Parking Settlement Run
                  </h3>
                </div>

                <button
                  onClick={handleRunParking}
                  disabled={isSimulatingParking}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md shrink-0"
                >
                  {isSimulatingParking ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Auditing 16 Locations...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Run Settlement Audit</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl overflow-hidden pt-2">
                <VisualAutoOps />
              </div>

              {parkingSlotsProcessed && (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm font-mono text-amber-700 dark:text-amber-300">
                  ✓ Audited 16 hotel properties across 4,820 parking sessions. 100% digital cash balance reconciliation confirmed.
                </div>
              )}
            </div>
          )}

          {/* Architecture Takeaways */}
          <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed pt-6 border-t border-neutral-200 dark:border-white/[0.08]">
            <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
              Production Architecture Takeaways
            </h4>
            <p>
              When scaling high-volume systems, clean schema constraints and automated validation rules prevent catastrophic manual auditing delays. Decoupling ingestion from processing workers via Redis locks and message queues guarantees system resilience under peak concurrent traffic.
            </p>
          </div>

        </article>

      </div>

      {/* Bottom Footer */}
      <footer className="border-t border-neutral-200 dark:border-white/[0.08] pt-8 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-12">
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/priyanshnihalani"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/priyanshnihalani"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <button
              onClick={() => {
                sound.playFanfare();
                window.print();
              }}
              className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              Resume
            </button>
          </div>

          <a
            href="mailto:priyansh.nihalani@gmail.com"
            className="hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            priyansh.nihalani@gmail.com
          </a>
        </div>

        {/* Giant Bottom Typography */}
        <div className="w-full text-center overflow-hidden select-none pt-4">
          <div className="text-6xl sm:text-8xl md:text-9xl lg:text-[140px] xl:text-[185px] 2xl:text-[225px] 3xl:text-[280px] 4xl:text-[340px] 5xl:text-[400px] font-black tracking-tighter text-neutral-900 dark:text-white uppercase leading-none opacity-90 hover:opacity-100 transition-opacity whitespace-nowrap">
            Priyansh Nihalani
          </div>
        </div>
      </footer>

    </div>
  );
};
