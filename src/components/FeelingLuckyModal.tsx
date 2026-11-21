import React from 'react';
import { sound } from '../utils/soundEngine';
import { triggerDoodleConfetti } from '../utils/confetti';
import { X, Sparkles, Dices, ArrowRight, Zap, Award, Coffee, ExternalLink } from 'lucide-react';

interface FeelingLuckyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResumeModal: () => void;
  luckyEventIndex: number;
}

const LUCKY_EVENTS = [
  {
    title: "⚡ The 99% Time Reduction Miracle",
    subtitle: "From 3–4 Months → 20–30 Minutes",
    description: "At Techrover Solutions, financial audits used to tie up accounting teams for an entire quarter. Priyansh architected an automated reconciliation engine with PostgreSQL batch queries, custom ledger diff algorithms, and Redis-backed queues. It became the organization's official system of record!",
    badge: "99% Faster",
    badgeColor: "green",
    quote: "Why wait months when math runs in milliseconds?",
    actionText: "View Work Experience",
    actionTarget: "#experience"
  },
  {
    title: "🌐 Serverless P2P with Zero Cloud Egress Cost",
    subtitle: "Sanchaya WebRTC Engine",
    description: "Cloud storage providers charge hefty egress fees for heavy file transfers. Priyansh built Sanchaya using WebRTC DataChannels and Socket.IO signaling. Files flow directly between device memory buffers with chunked flow control — exactly 0 bytes touch cloud storage!",
    badge: "$0 Egress Cost",
    badgeColor: "blue",
    quote: "Peer-to-peer is the purest form of software architecture.",
    actionText: "Try P2P Simulator",
    actionTarget: "#projects"
  },
  {
    title: "🤖 42% to 98% ATS Live Score Optimization",
    subtitle: "Profiliio GenAI Resume Platform",
    description: "Most candidates fail ATS parsers because of bad typography, missing job-description keywords, or non-parseable tables. Profiliio runs Groq API LLM inference against target job roles and recalculates keyword match scores dynamically in sub-seconds with live PDF preview.",
    badge: "Groq LLM ⚡",
    badgeColor: "yellow",
    quote: "Every engineer deserves a resume that highlights their real impact.",
    actionText: "Test Live ATS Meter",
    actionTarget: "#projects"
  },
  {
    title: "☕ Rooted in Bantva, Gujarat — Polyglot Builder",
    subtitle: "Code, Culture & Multilingual Delivery",
    description: "Priyansh speaks English, Gujarati, Sindhi, and Hindi fluently. He graduated with a BCA from Noble University, Junagadh and thrives on designing high-throughput real-time systems, Socket.IO operational dashboards, and clean component libraries.",
    badge: "4 Languages Spoken",
    badgeColor: "red",
    quote: "Clean code bridges systems; empathy bridges teams.",
    actionText: "Explore Polyglot Matrix",
    actionTarget: "#skills"
  }
];

export const FeelingLuckyModal: React.FC<FeelingLuckyModalProps> = ({
  isOpen,
  onClose,
  onOpenResumeModal,
  luckyEventIndex,
}) => {
  if (!isOpen) return null;

  const currentEvent = LUCKY_EVENTS[luckyEventIndex % LUCKY_EVENTS.length];

  const handleActionClick = () => {
    sound.playPop(520, 0.05);
    onClose();
    const element = document.querySelector(currentEvent.actionTarget);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-[#303134] w-full max-w-lg rounded-2xl shadow-2xl flex flex-col border border-gray-200 dark:border-gray-700 overflow-hidden relative">
        {/* Top Playful Confetti Banner */}
        <div className="bg-gradient-to-r from-blue-500 via-red-500 to-yellow-400 h-2 w-full"></div>

        <div className="p-6 sm:p-7">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Dices className="w-4 h-4" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400 font-bold">
                I&apos;m Feeling Lucky 🎲
              </span>
            </div>

            <button
              onClick={() => {
                sound.playPop(350, 0.05);
                onClose();
              }}
              className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Event Content */}
          <div className="space-y-3">
            <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold font-mono bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300">
              {currentEvent.badge}
            </div>

            <h3 className="text-xl font-extrabold text-[#202124] dark:text-white">
              {currentEvent.title}
            </h3>

            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              {currentEvent.subtitle}
            </div>

            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed pt-1">
              {currentEvent.description}
            </p>

            <div className="p-3 bg-gray-50 dark:bg-gray-800/80 rounded-xl border border-gray-100 dark:border-gray-700 italic font-doodle text-sm text-gray-600 dark:text-gray-300">
              &ldquo;{currentEvent.quote}&rdquo;
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
            <button
              onClick={handleActionClick}
              className="flex-1 bg-[#4285F4] hover:bg-[#1A73E8] text-white py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <span>{currentEvent.actionText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenResumeModal();
              }}
              className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 text-gray-800 dark:text-gray-200 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
            >
              Direct Resume
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
