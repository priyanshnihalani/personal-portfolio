import React, { useEffect, useState } from 'react';
import { sound } from '../../utils/soundEngine';
import { RESUME_DATA } from '../../data/resumeData';
import { Copy, Check, ArrowUpRight, Send, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons';

interface ContactSlidePageProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: 'work' | 'about' | 'experience' | 'contact' | 'resume') => void;
  onOpenResumeModal?: () => void;
}

export const ContactSlidePage: React.FC<ContactSlidePageProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
  onOpenResumeModal,
}) => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSent, setIsSent] = useState(false);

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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RESUME_DATA.contact.email);
    sound.playPing(750, 0.15);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    sound.playFanfare();
    setIsSent(true);
  };

  return (
    <div
      className={`fixed inset-0 z-30 bg-[#050505] text-white overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pb-36 ${
        isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Background ambient lighting vignette */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-600/10 via-emerald-600/5 to-transparent blur-[140px] pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 py-10 sm:py-16 space-y-12">
        {/* HERO HEADER */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-white text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.15] font-sans">
            Let&apos;s build something exceptional.
          </h1>
          <p className="text-base sm:text-[17px] text-[#86868B] leading-relaxed max-w-[600px] font-normal">
            Whether you have a high-volume system to automate, an engineering role to fill, or an ambitious project to build—let&apos;s talk.
          </p>
        </div>

        {/* ========================================================== */}
        {/* 3. THE 2-COLUMN SPLIT INTERACTION GRID                     */}
        {/* ========================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-2">
          
          {/* -------------------------------------------------------- */}
          {/* LEFT COLUMN: Direct Connection & Status (Open layout)    */}
          {/* -------------------------------------------------------- */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Availability Pill */}
            <div>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-[#A1A1A6] shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Available for Full-Stack Opportunities</span>
              </div>
            </div>

            {/* Big Direct Email with interactive copy button */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-semibold block">
                Direct Email
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${RESUME_DATA.contact.email}`}
                  className="text-xl sm:text-2xl font-bold text-white hover:text-white/80 transition-colors tracking-tight font-sans"
                >
                  {RESUME_DATA.contact.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-mono text-white/90 transition-all cursor-pointer group active:scale-95"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#86868B] group-hover:text-white" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone & Location */}
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-semibold block">
                Direct Line & Base
              </span>
              <p className="text-sm sm:text-[15px] text-[#86868B] leading-relaxed">
                <span className="text-white/90 font-medium">{RESUME_DATA.contact.phone}</span>
                <span className="mx-2 text-[#6E6E73]">•</span>
                <span>Bantva, Gujarat, India (IST / UTC+5:30)</span>
              </p>
            </div>

            {/* Social / Code Pill Buttons */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-semibold block">
                Profiles & Credentials
              </span>
              <div className="flex flex-wrap gap-2.5">
                {/* GitHub */}
                <a
                  href={RESUME_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playPop(520, 0.05)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F11] border border-white/[0.08] hover:border-white/25 text-xs font-medium text-white shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all group"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-[#A1A1A6] group-hover:text-white" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-[#6E6E73] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                {/* LinkedIn */}
                <a
                  href={RESUME_DATA.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playPop(540, 0.05)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F11] border border-white/[0.08] hover:border-white/25 text-xs font-medium text-white shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all group"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-[#A1A1A6] group-hover:text-white" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-[#6E6E73] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                {/* Download Resume */}
                <button
                  onClick={() => {
                    sound.playPop(560, 0.05);
                    if (onOpenResumeModal) {
                      onOpenResumeModal();
                    } else {
                      onNavigateTab('resume');
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F11] border border-white/[0.08] hover:border-white/25 text-xs font-medium text-white shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all group cursor-pointer"
                >
                  <span>Download Resume</span>
                  <ArrowUpRight className="w-3 h-3 text-[#6E6E73] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>

          </div>

          {/* -------------------------------------------------------- */}
          {/* RIGHT COLUMN: Minimalist Message Composer (Apple-Style)  */}
          {/* -------------------------------------------------------- */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#0F0F11] border border-white/[0.06] p-7 sm:p-9 shadow-2xl relative overflow-hidden">
              <h2 className="text-lg font-bold text-white tracking-tight mb-6">
                Drop a quick note
              </h2>

              {isSent ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Message dispatched</h3>
                  <p className="text-sm text-[#86868B] max-w-sm mx-auto leading-relaxed">
                    Thank you! Priyansh has received your note and will get back to you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSent(false);
                      setFormState({ name: '', email: '', message: '' });
                    }}
                    className="text-xs font-mono text-[#86868B] hover:text-white underline cursor-pointer pt-2"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Input 1: Name */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E73]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full bg-transparent border-0 border-b border-white/[0.08] focus:border-white/40 px-0 py-2.5 text-white placeholder-[#5F6368] focus:outline-none transition-colors text-sm"
                    />
                  </div>

                  {/* Input 2: Email */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E73]">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full bg-transparent border-0 border-b border-white/[0.08] focus:border-white/40 px-0 py-2.5 text-white placeholder-[#5F6368] focus:outline-none transition-colors text-sm"
                    />
                  </div>

                  {/* Input 3: Message */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E73]">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your project, team, or idea..."
                      className="w-full bg-transparent border-0 border-b border-white/[0.08] focus:border-white/40 px-0 py-2.5 text-white placeholder-[#5F6368] focus:outline-none transition-colors text-sm resize-none"
                    />
                  </div>

                  {/* Send Action */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-bold text-xs tracking-wide hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-lg group"
                    >
                      <span>Send Message</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
