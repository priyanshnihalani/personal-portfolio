import React, { useEffect } from 'react';
import { sound } from '../../utils/soundEngine';
import { RESUME_DATA } from '../../data/resumeData';
import { ArrowDown, ExternalLink } from 'lucide-react';

interface ResumeSlidePageProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: 'work' | 'about' | 'experience' | 'contact' | 'resume') => void;
}

export const ResumeSlidePage: React.FC<ResumeSlidePageProps> = ({
  isOpen,
  onClose,
}) => {
  // Listen for Escape key to close the slide-in page
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        sound.playPop(420, 0.05);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleDownloadPdf = () => {
    sound.playFanfare();
    window.print();
  };

  return (
    <div
      className={`fixed inset-0 z-30 bg-[#000000] text-white overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pb-36 print:p-0 print:bg-white print:text-black print:overflow-visible ${
        isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Background ambient lighting vignette */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-600/10 via-purple-600/5 to-transparent blur-[140px] pointer-events-none -z-10 print:hidden" />

      {/* Main Container */}
      <div className="max-w-[900px] mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-6">
        
        {/* ========================================================== */}
        {/* 1. TOP ACTION BAR                                          */}
        {/* ========================================================== */}
        <div className="flex items-center justify-between pb-2 select-none print:hidden">
          {/* Eyebrow indicator */}
          <span className="text-xs font-mono tracking-wider text-[#6E6E73] uppercase font-semibold">
            05 / CURRICULUM VITAE
          </span>

          {/* High-contrast action pill button */}
          <button
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-bold text-sm tracking-tight hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-xl group"
          >
            <span>Download Official PDF</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* ========================================================== */}
        {/* 2. THE RESUME SHEET (Apple-grade Document Canvas)           */}
        {/* ========================================================== */}
        <div className="bg-[#0E0E10] border border-white/[0.08] rounded-[24px] p-8 sm:p-12 shadow-2xl space-y-10 print:border-none print:bg-white print:text-black print:p-0 print:shadow-none">
          
          {/* Resume Header */}
          <div className="border-b border-white/[0.08] pb-8 print:border-black/20">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans print:text-black">
              PRIYANSH NIHALANI
            </h1>
            <p className="text-sm sm:text-[15px] text-[#86868B] mt-1.5 font-normal print:text-gray-700">
              Full-Stack Software Engineer • Bantva, Gujarat, India
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] text-[#6E6E73] font-mono mt-3 print:text-gray-600">
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="hover:text-white transition-colors print:text-black"
              >
                {RESUME_DATA.contact.email}
              </a>
              <span>•</span>
              <span>{RESUME_DATA.contact.phone}</span>
              <span>•</span>
              <a
                href={RESUME_DATA.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-1 print:text-black"
              >
                LinkedIn
                <ExternalLink className="w-2.5 h-2.5 opacity-60 print:hidden" />
              </a>
              <span>•</span>
              <a
                href={RESUME_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-1 print:text-black"
              >
                GitHub
                <ExternalLink className="w-2.5 h-2.5 opacity-60 print:hidden" />
              </a>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-bold border-b border-white/[0.06] pb-2 print:text-black print:border-black/20">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-sm sm:text-[14px] text-[#A1A1A6] leading-[1.65] font-normal print:text-gray-800">
              Full-stack Software Engineer with 1+ year of experience delivering production-grade systems that automate high-volume operations. Designed and launched a reconciliation platform that reduced a 3–4 month manual process to under 30 minutes (99%+ time savings). Proficient in React.js, Node.js, Express.js, TypeScript, PostgreSQL, and real-time technologies (Socket.IO, Redis, message queues). Built GenAI-enhanced applications using the Groq API on AWS with CI/CD pipelines.
            </p>
          </div>

          {/* Section 2: Production Experience */}
          <div className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-bold border-b border-white/[0.06] pb-2 print:text-black print:border-black/20">
              PROFESSIONAL EXPERIENCE
            </h2>

            {/* Job 1: Techrover Solutions */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="text-base sm:text-[18px] font-bold text-white tracking-tight print:text-black">
                  Software Trainee • Techrover Solutions
                </h3>
                <span className="text-xs font-mono text-[#6E6E73] print:text-gray-600">
                  Sep 2025 – Aug 2026 • Junagadh, Gujarat
                </span>
              </div>
              <ul className="space-y-2 text-sm sm:text-[14px] text-[#A1A1A6] leading-relaxed list-disc list-outside pl-4 print:text-gray-800">
                <li>
                  Cut transaction data verification time <span className="text-white font-medium print:text-black">99% (3–4 months → 20–30 minutes)</span> by designing and shipping a Reconciliation Management Platform end-to-end, replacing a manual process with automated validation (team&apos;s system of record).
                </li>
                <li>
                  Cut manpower needs by <span className="text-white font-medium print:text-black">~70% across 16 hotel properties</span> by building a Parking Management System that replaced manual cash collection with automated online payments.
                </li>
                <li>
                  Saved <span className="text-white font-medium print:text-black">$7/user/month in licensing costs</span> by architecting an in-house Training Platform; automated certificate and offer-letter generation with Puppeteer.
                </li>
                <li>
                  Built real-time operational dashboards with Socket.IO; designed REST APIs on PostgreSQL and built a reusable React component library.
                </li>
              </ul>
            </div>

            {/* Job 2: Avadh Web */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="text-base sm:text-[16px] font-bold text-white tracking-tight print:text-black">
                  Full Stack Developer Intern • Avadh Web
                </h3>
                <span className="text-xs font-mono text-[#6E6E73] print:text-gray-600">
                  Feb 2025 – Apr 2025 • Junagadh, Gujarat
                </span>
              </div>
              <ul className="space-y-2 text-sm sm:text-[14px] text-[#A1A1A6] leading-relaxed list-disc list-outside pl-4 print:text-gray-800">
                <li>
                  Shipped a full-stack blogging platform end-to-end, covering complete CRUD workflows, role-based auth, and structured PostgreSQL storage.
                </li>
              </ul>
            </div>
          </div>

          {/* Section 3: Flagship Systems */}
          <div className="space-y-5">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-bold border-b border-white/[0.06] pb-2 print:text-black print:border-black/20">
              FEATURED PROJECTS
            </h2>

            {/* Project 1: Profiliio */}
            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="text-base font-bold text-white print:text-black">
                  Profiliio — AI-Powered Resume Builder
                </h3>
                <span className="text-xs font-mono text-[#6E6E73] print:text-gray-600">
                  React.js, TypeScript, Groq API, PostgreSQL, Prisma, AWS CI/CD
                </span>
              </div>
              <p className="text-sm sm:text-[14px] text-[#A1A1A6] leading-relaxed pl-4 list-item print:text-gray-800">
                Automated template-switching engine parsing resumes into ATS-friendly formats; integrated Groq API for GenAI-driven scoring and optimization.
              </p>
            </div>

            {/* Project 2: Sanchaya */}
            <div className="space-y-1.5 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="text-base font-bold text-white print:text-black">
                  Sanchaya — Peer-to-Peer File Sharing Platform
                </h3>
                <span className="text-xs font-mono text-[#6E6E73] print:text-gray-600">
                  WebRTC DataChannels, Socket.IO, STUN/TURN, Node.js
                </span>
              </div>
              <p className="text-sm sm:text-[14px] text-[#A1A1A6] leading-relaxed pl-4 list-item print:text-gray-800">
                Serverless P2P transfer with chunked flow control avoiding server-side bandwidth costs; real-time Socket.IO signaling layer and QR-code pairing.
              </p>
            </div>
          </div>

          {/* Section 4: Technical Skills & Education */}
          <div className="space-y-5">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-bold border-b border-white/[0.06] pb-2 print:text-black print:border-black/20">
              TECHNICAL SKILLS & EDUCATION
            </h2>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-[14px] text-[#A1A1A6] print:text-gray-800">
              <div className="space-y-1">
                <span className="text-white font-medium block print:text-black">Languages & Frontend:</span>
                <span>TypeScript, JavaScript, HTML5, CSS3, React.js, Redux Toolkit, Tailwind CSS</span>
              </div>
              <div className="space-y-1">
                <span className="text-white font-medium block print:text-black">Backend & Infra:</span>
                <span>Node.js, Express.js, PostgreSQL, Prisma, Redis, Socket.IO, WebRTC, Puppeteer, AWS, Git</span>
              </div>
            </div>

            {/* Education & Languages */}
            <div className="pt-2 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-[#86868B] print:border-black/20 print:text-gray-700">
              <div>
                <span className="text-white font-medium print:text-black">Education:</span> Bachelor of Computer Applications (BCA) • Noble University (June 2022 – June 2025)
              </div>
              <div>
                <span className="text-white font-medium print:text-black">Languages:</span> English • Gujarati • Sindhi • Hindi
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
