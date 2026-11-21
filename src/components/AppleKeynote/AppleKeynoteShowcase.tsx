import React, { useRef, useState, useEffect } from 'react';
import { AppleHeader } from './AppleHeader';
import { ProductCard, ProductCardData } from './ProductCard';
import { VisualProfiliio } from './VisualProfiliio';
import { VisualSanchaya } from './VisualSanchaya';
import { VisualRecon } from './VisualRecon';
import { VisualAutoOps } from './VisualAutoOps';
import { DynamicIslandDock, DockTab } from './DynamicIslandDock';
import { ProductDetailDrawer } from './ProductDetailDrawer';
import { AppleAboutModal } from './AppleAboutModal';
import { AppleExperienceModal } from './AppleExperienceModal';
import { AppleContactModal } from './AppleContactModal';
import { ResumeModal } from '../ResumeModal';
import { RESUME_DATA } from '../../data/resumeData';
import { sound } from '../../utils/soundEngine';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AppleKeynoteShowcaseProps {
  onToggleAesthetic: () => void;
}

export const AppleKeynoteShowcase: React.FC<AppleKeynoteShowcaseProps> = ({
  onToggleAesthetic,
}) => {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [selectedCard, setSelectedCard] = useState<ProductCardData | null>(null);
  const [activeDockTab, setActiveDockTab] = useState<DockTab>('work');
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isExperienceOpen, setIsExperienceOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Products Dataset
  const products: ProductCardData[] = [
    {
      id: 'profiliio',
      title: 'Profiliio',
      subtitle: 'AI-powered resume optimization engine with real-time ATS scoring.',
      techPills: ['React', 'TypeScript', 'Groq API', 'PostgreSQL'],
      visualComponent: <VisualProfiliio />,
      category: 'GenAI Career Platform',
      metricsBadge: '+98% ATS Score',
      metricsColor: 'blue',
      fullDetails: {
        overview:
          'A production-ready intelligent resume platform that analyzes candidate experience against target job descriptions using Groq API LLM acceleration, dynamically recalculating keyword match scores in sub-seconds with live preview rendering.',
        metricsBreakdown: [
          { label: 'ATS Score Jump', value: '42% → 98%', detail: 'Optimized keyword gap and impact verbs' },
          { label: 'Creation Time', value: 'Hours → Mins', detail: 'Automated template formatting without re-entry' },
          { label: 'Inference Speed', value: '<500ms', detail: 'Groq API ultra-fast LLM processing' },
        ],
        architecture: {
          client: 'React 19 + TypeScript + Tailwind CSS',
          backend: 'Node.js + Express + Groq API SDK',
          realtime: 'Groq LLM streaming with live ATS recalc',
          database: 'PostgreSQL + Prisma ORM on AWS CI/CD',
          flow: 'Client Payload ➔ Groq LLM Gap Analysis ➔ Dynamic AST Parsing ➔ Pixel-Perfect PDF',
        },
        engineeringWins: [
          'Sub-second Groq API LLM inference pipeline for live keyword matching and bullet enhancements.',
          'Dynamic multi-template layout switcher preventing data loss or layout shift.',
          'Production CI/CD deployment configured with AWS, PostgreSQL, and Prisma ORM.',
        ],
        liveDemoUrl: 'https://profiliio-demo.vercel.app',
        githubUrl: 'https://github.com/priyanshnihalani/profiliio-ai-resume',
      },
    },
    {
      id: 'sanchaya',
      title: 'Sanchaya',
      subtitle: 'Serverless peer-to-peer file transfer over WebRTC with zero server storage costs.',
      techPills: ['WebRTC', 'Socket.IO', 'Node.js', 'STUN/TURN'],
      visualComponent: <VisualSanchaya />,
      category: 'Real-Time Protocol',
      metricsBadge: '$0 Egress Cost',
      metricsColor: 'green',
      fullDetails: {
        overview:
          'A decentralized peer-to-peer file transfer engine built on WebRTC DataChannels and Socket.IO signaling, enabling encrypted direct device-to-device transfers without passing payload bytes through intermediary servers.',
        metricsBreakdown: [
          { label: 'Server Storage Cost', value: '$0.00', detail: 'Zero bytes stored on cloud instances' },
          { label: 'Transfer Throughput', value: '48.2 MB/s', detail: 'Direct browser-to-browser bandwidth' },
          { label: 'NAT Traversal', value: 'STUN/TURN', detail: 'Fast peer discovery & QR room pairing' },
        ],
        architecture: {
          client: 'WebRTC DataChannels + Web Crypto API',
          backend: 'Socket.IO Signaling Server (Node.js)',
          realtime: 'Direct peer connection with chunked flow control',
          database: 'Ephemeral session cache (Zero server persistence)',
          flow: 'Socket.IO Handshake ➔ ICE Candidate Exchange ➔ Direct WebRTC DataChannel ➔ Chunk Stream',
        },
        engineeringWins: [
          'Engineered chunked backpressure flow control preventing memory overflows during multi-gigabyte transfers.',
          'Built instant QR-code room pairing for seamless mobile-to-laptop syncing.',
          'Completely bypassed cloud storage hosting and egress bandwidth fees.',
        ],
        liveDemoUrl: 'https://sanchaya-p2p.vercel.app',
        githubUrl: 'https://github.com/priyanshnihalani/sanchaya-p2p-transfer',
      },
    },
    {
      id: 'reconciliation',
      title: 'Reconciliation Engine',
      subtitle: "Enterprise financial verification platform now used as the team's system of record.",
      techPills: ['PostgreSQL', 'Redis', 'Message Queues', 'Node.js'],
      visualComponent: <VisualRecon />,
      category: 'Financial Core System',
      metricsBadge: '99% Time Cut',
      metricsColor: 'orange',
      fullDetails: {
        overview:
          'At Techrover Solutions, financial audits used to tie up accounting teams for an entire quarter (3-4 months). Priyansh designed and shipped an automated reconciliation engine with PostgreSQL batch queries, custom diff algorithms, and Redis queues, cutting verification cycles down to 20-30 minutes.',
        metricsBreakdown: [
          { label: 'Audit Duration', value: '3-4 Mo → 20 Mins', detail: '99% time savings across accounting' },
          { label: 'Human Error Rate', value: '0.0%', detail: 'Automated ledger checksums & balance proofs' },
          { label: 'Adoption Status', value: 'System of Record', detail: 'Adopted as the primary enterprise source' },
        ],
        architecture: {
          client: 'React Component Library with Real-time Dashboards',
          backend: 'Node.js + Express + Custom Audit Logic',
          realtime: 'Socket.IO event telemetry + Redis pub/sub',
          database: 'PostgreSQL Relational Schema with Index Optimization',
          flow: 'Multi-ledger Ingestion ➔ Redis Message Queue ➔ Worker Batch Reconciliation ➔ Audit Report',
        },
        engineeringWins: [
          'Cut multi-month verification cycles down to 20–30 minutes (99% reduction).',
          'Architected the system to handle millions of transaction rows with optimized PostgreSQL indexing.',
          'Established the platform as the official system of record for the organization.',
        ],
        githubUrl: 'https://github.com/priyanshnihalani',
      },
    },
    {
      id: 'autoops',
      title: 'AutoOps Hospitality',
      subtitle: 'Multi-tenant parking telemetry and automated credential generation saving 70% operational overhead.',
      techPills: ['Puppeteer', 'Socket.IO', 'Redis', 'React'],
      visualComponent: <VisualAutoOps />,
      category: 'Automation Infrastructure',
      metricsBadge: '70% Labor Cut',
      metricsColor: 'purple',
      fullDetails: {
        overview:
          'Automated logistics and document generation platform deployed across 16 hotel properties. Streamlined vehicular parking check-ins, cutting on-site manpower by ~70%, and replaced paid third-party enterprise SaaS with headless Puppeteer PDF automation, saving $7/user/month.',
        metricsBreakdown: [
          { label: 'Manpower Reduction', value: '~70% Cut', detail: 'Across 16 hotel properties deployed' },
          { label: 'SaaS License Savings', value: '$7/user/mo', detail: 'Saved by in-house Puppeteer engine' },
          { label: 'Dashboard Latency', value: '<50ms', detail: 'Socket.IO real-time event streaming' },
        ],
        architecture: {
          client: 'React.js + Tailwind CSS Real-Time Dashboard',
          backend: 'Node.js + Puppeteer Headless Generator',
          realtime: 'Socket.IO parking slot occupancy telemetry',
          database: 'PostgreSQL + Redis caching layer',
          flow: 'Parking Telemetry / HR Event ➔ Redis Queue ➔ Headless PDF Worker ➔ Realtime Sync',
        },
        engineeringWins: [
          'Saved $7/user/month in recurring third-party software licensing fees.',
          'Decreased parking management manpower needs by 70% across 16 hotel properties.',
          'Built shared React component system with sub-50ms Socket.IO dashboard responsiveness.',
        ],
        githubUrl: 'https://github.com/priyanshnihalani',
      },
    },
  ];

  // Check scroll position to update arrow disabled states
  const checkScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
  };

  useEffect(() => {
    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener('scroll', checkScroll);
      checkScroll();
      return () => slider.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scrollSlider = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    sound.playPop(520, 0.05);
    const amount = 480;
    sliderRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  const handleSelectDockTab = (tab: DockTab) => {
    setActiveDockTab(tab);
    if (tab === 'work') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'about') {
      setIsAboutOpen(true);
    } else if (tab === 'experience') {
      setIsExperienceOpen(true);
    } else if (tab === 'contact') {
      setIsContactOpen(true);
    } else if (tab === 'resume') {
      setIsResumeOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-white/20 selection:text-white font-sans relative pb-32">
      {/* Subtle ambient lighting on canvas */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-blue-500/10 via-purple-500/5 to-transparent blur-[120px] pointer-events-none -z-10"></div>

      {/* 1. Top Header */}
      <AppleHeader
        onToggleAesthetic={onToggleAesthetic}
        currentMode="apple"
      />

      {/* 2. The Main Stage: Horizontal Product Showcase (Large Rounded Cards Slider) */}
      <section className="w-full mt-6 sm:mt-10">
        {/* Controls Bar: Section Label & Sleek Glass Arrow Buttons */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono tracking-wider uppercase text-[#86868B] font-semibold">
              Keynote Product Lineup • 4 Flagship Deployments
            </span>
          </div>

          {/* Carousel Controls: Sleek circular glass arrow buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollSlider('left')}
              disabled={!canScrollLeft}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                canScrollLeft
                  ? 'bg-white/[0.08] hover:bg-white/[0.16] border-white/[0.12] text-white shadow-md active:scale-95 cursor-pointer'
                  : 'bg-white/[0.02] border-white/[0.04] text-white/20 cursor-not-allowed'
              }`}
              aria-label="Previous product"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => scrollSlider('right')}
              disabled={!canScrollRight}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                canScrollRight
                  ? 'bg-white/[0.08] hover:bg-white/[0.16] border-white/[0.12] text-white shadow-md active:scale-95 cursor-pointer'
                  : 'bg-white/[0.02] border-white/[0.04] text-white/20 cursor-not-allowed'
              }`}
              aria-label="Next product"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Track */}
        <div
          ref={sliderRef}
          className="flex items-center gap-6 overflow-x-auto px-6 sm:px-10 pb-8 scrollbar-none snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {products.map((card) => (
            <div key={card.id} className="snap-start">
              <ProductCard
                card={card}
                onClick={(c) => setSelectedCard(c)}
              />
            </div>
          ))}
          {/* Spacer at the end for comfortable breathing room */}
          <div className="flex-shrink-0 w-8"></div>
        </div>

        {/* Gesture Scroll Hint for Desktop */}
        <div className="text-center text-[11px] font-mono text-[#86868B]/80 mt-2">
          ← Swipe horizontally or use arrow buttons to explore products • Click any card for technical deep-dive →
        </div>
      </section>

      {/* 3. Floating Dynamic Island Dock (Bottom Navigation) */}
      <DynamicIslandDock
        activeTab={activeDockTab}
        onSelectTab={handleSelectDockTab}
      />

      {/* 4. Detail Drawer (Interaction State Sheet) */}
      <ProductDetailDrawer
        card={selectedCard}
        onClose={() => setSelectedCard(null)}
      />

      {/* Dock Modals */}
      <AppleAboutModal
        isOpen={isAboutOpen}
        onClose={() => {
          setIsAboutOpen(false);
          setActiveDockTab('work');
        }}
      />

      <AppleExperienceModal
        isOpen={isExperienceOpen}
        onClose={() => {
          setIsExperienceOpen(false);
          setActiveDockTab('work');
        }}
      />

      <AppleContactModal
        isOpen={isContactOpen}
        onClose={() => {
          setIsContactOpen(false);
          setActiveDockTab('work');
        }}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => {
          setIsResumeOpen(false);
          setActiveDockTab('work');
        }}
        resumeData={RESUME_DATA}
      />
    </div>
  );
};
