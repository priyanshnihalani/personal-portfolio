import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-[#FAFAFA] border border-black/[0.16] p-7 sm:p-10 shadow-2xl animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top gradient rule */}
        <div className="absolute top-0 left-0 right-0 h-[3px] gradient-rule" />

        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B7280] mb-2">
              Get In Touch
            </span>
            <h2
              id="contact-modal-title"
              className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#141414]"
            >
              {CONTACT_INFO.name}
            </h2>
            <p className="text-sm text-[#52525B] mt-1">{CONTACT_INFO.title}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact modal"
            className="w-9 h-9 rounded-full border border-black/[0.14] flex items-center justify-center text-[#52525B] hover:text-[#141414] hover:border-black/40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Availability & Languages */}
        <div className="py-4 border-y border-black/[0.12] space-y-2 mb-7">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#388E9C]" />
            <span className="text-sm text-[#141414] font-medium">{CONTACT_INFO.availability}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#52525B] pl-4">
            <span>{CONTACT_INFO.experience}</span>
            <span>•</span>
            <span>Languages: {CONTACT_INFO.languages}</span>
          </div>
        </div>

        {/* One-Click Email Copy */}
        <div className="space-y-3 mb-7">
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B7280]">
            Direct Email
          </span>
          <div className="flex items-center justify-between gap-3 p-4 border border-black/[0.12] bg-white">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="text-sm sm:text-base font-mono text-[#141414] hover:text-[#388E9C] transition-colors truncate"
            >
              {CONTACT_INFO.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-black/[0.16] text-[#141414] hover:border-black/40 hover:bg-black/[0.04] transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#388E9C]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* External Links */}
        <div className="grid grid-cols-2 gap-3">
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 border border-black/[0.12] bg-white hover:border-black/35 hover:bg-black/[0.02] transition-all group"
          >
            <span className="text-sm font-medium text-[#141414]">GitHub</span>
            <ArrowUpRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#141414] transition-colors" />
          </a>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 border border-black/[0.12] bg-white hover:border-black/35 hover:bg-black/[0.02] transition-all group"
          >
            <span className="text-sm font-medium text-[#141414]">LinkedIn</span>
            <ArrowUpRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#141414] transition-colors" />
          </a>
        </div>
      </div>
    </div>
  );
};
