import React, { useEffect, useState } from 'react';
import { sound } from '../../utils/soundEngine';
import { RESUME_DATA } from '../../data/resumeData';
import { X, Copy, Check, ArrowDown, ArrowUpRight, Mail } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  // Close cleanly on Escape key & lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RESUME_DATA.contact.email);
    sound.playPing(750, 0.15);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadPdf = () => {
    sound.playFanfare();
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={() => {
        sound.playPop(480, 0.03);
        onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-md animate-fadeIn select-none"
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white/95 dark:bg-[#111216]/95 border border-neutral-200 dark:border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.28)] p-6 sm:p-8 animate-editorial-scale overflow-hidden text-neutral-900 dark:text-white backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => {
            sound.playPop(480, 0.03);
            onClose();
          }}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 p-2 rounded-full bg-neutral-100 dark:bg-neutral-800/80 text-neutral-500 hover:text-black dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Full Stack Backend First AI Opportunities</span>
          </div>
          <h2 id="contact-modal-title" className="text-2xl sm:text-3xl font-bold tracking-tight">
            Let&apos;s connect.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Full Stack Backend First AI Engineer
          </p>
        </div>

        {/* Direct Email Card with Copy + Mailto */}
        <div className="p-4 sm:p-5 rounded-2xl bg-neutral-100/80 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/[0.06] space-y-3 mb-6">
          <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
            Direct Email
          </span>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={`mailto:${RESUME_DATA.contact.email}`}
              className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white hover:underline font-mono break-all"
            >
              {RESUME_DATA.contact.email}
            </a>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-white/10 text-xs font-mono transition-all cursor-pointer shadow-sm active:scale-95"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-500 font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black text-xs font-mono font-semibold hover:opacity-90 transition-all shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Direct Profile Links */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <a
            href={RESUME_DATA.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-neutral-100/70 dark:bg-white/[0.03] border border-neutral-200/80 dark:border-white/[0.07] hover:border-neutral-400 dark:hover:border-white/25 transition-all group"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                Profile
              </span>
              <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                LinkedIn
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          <a
            href={RESUME_DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-neutral-100/70 dark:bg-white/[0.03] border border-neutral-200/80 dark:border-white/[0.07] hover:border-neutral-400 dark:hover:border-white/25 transition-all group"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                Repositories
              </span>
              <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                GitHub
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        </div>

        {/* Action Bottom Row: Download Official PDF */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-200/80 dark:border-white/[0.08] text-xs font-mono">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white font-semibold cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            <span>Download Official PDF</span>
          </button>

          <span className="text-[11px] text-neutral-400">
            Immediate availability
          </span>
        </div>

      </div>
    </div>
  );
};
