import React, { useEffect, useState } from 'react';
import { sound } from '../../utils/soundEngine';
import { RESUME_DATA } from '../../data/resumeData';
import { X, Copy, Check, ArrowDown, ArrowUpRight } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    sound.playFanfare();
    setIsSent(true);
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
        className="relative w-full max-w-xl rounded-3xl bg-white/95 dark:bg-[#111216]/95 border border-neutral-200 dark:border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.28)] p-6 sm:p-8 animate-editorial-scale overflow-hidden text-neutral-900 dark:text-white backdrop-blur-2xl"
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
            Let&apos;s build together.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Full Stack Backend First AI Engineer
          </p>
        </div>

        {/* Direct Email with Copy */}
        <div className="p-4 rounded-2xl bg-neutral-100/80 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/[0.06] space-y-2 mb-6">
          <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
            Direct Email
          </span>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={`mailto:${RESUME_DATA.contact.email}`}
              className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white hover:underline font-mono"
            >
              {RESUME_DATA.contact.email}
            </a>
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
          </div>
        </div>

        {/* Direct Note Form */}
        {isSent ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold">Message Dispatched</h4>
            <p className="text-xs text-neutral-500 max-w-xs mx-auto">
              Priyansh has received your note and will get back to you shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsSent(false);
                setFormState({ name: '', email: '', message: '' });
              }}
              className="text-xs font-mono text-neutral-400 hover:text-black dark:hover:text-white underline cursor-pointer"
            >
              Send another note
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 mb-6">
            <div>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-100/80 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/[0.08] text-xs sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400/40 dark:focus:ring-white/20 transition-all"
              />
            </div>
            <div>
              <input
                type="email"
                required
                placeholder="Your Email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-100/80 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/[0.08] text-xs sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400/40 dark:focus:ring-white/20 transition-all"
              />
            </div>
            <div>
              <textarea
                required
                rows={3}
                placeholder="Your Message..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-100/80 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/[0.08] text-xs sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400/40 dark:focus:ring-white/20 resize-none transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs tracking-tight hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer shadow-md"
            >
              Send Message
            </button>
          </form>
        )}

        {/* Action Bottom Row: Download PDF & Socials */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-200/80 dark:border-white/[0.08] text-xs font-mono">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white font-semibold cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            <span>Download Official PDF</span>
          </button>

          <div className="flex items-center gap-4">
            <a
              href={RESUME_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={RESUME_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
