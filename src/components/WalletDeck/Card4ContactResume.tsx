import React, { useState } from 'react';
import { sound } from '../../utils/soundEngine';
import { RESUME_DATA } from '../../data/resumeData';
import { Copy, Check, ArrowDown, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons';

export const Card4ContactResume: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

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
      id="section-contact"
      className="w-full max-w-5xl rounded-[28px] sm:rounded-[32px] bg-[#1D1D26] border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.85)] p-5 sm:p-7 lg:p-8 flex flex-col justify-between max-h-[calc(100vh-130px)] overflow-y-auto transition-all duration-300"
    >
      {/* Main Headline */}
      <div className="space-y-1.5 mb-5 pt-1">
        <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-white tracking-[-0.03em] leading-tight font-sans">
          Let&apos;s build something exceptional.
        </h2>
        <p className="text-xs sm:text-sm text-[#86868B] max-w-2xl leading-relaxed">
          Whether you have a high-volume system to automate, an engineering role to fill, or an ambitious project to build—let&apos;s talk.
        </p>
      </div>

      {/* Split Layout: Left Contact & Status + Right Borderless Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start flex-1">
        
        {/* Left Column: Direct Credentials & PDF Download */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-[#A1A1A6]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Available for Full-Stack Opportunities</span>
          </div>

          {/* Big Direct Email with interactive copy button */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E73] font-semibold block">
              Direct Email
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="text-lg sm:text-xl font-bold text-white hover:text-white/80 transition-colors tracking-tight font-sans"
              >
                {RESUME_DATA.contact.email}
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-mono text-white/90 transition-all cursor-pointer group active:scale-95"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-semibold text-[11px]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#86868B] group-hover:text-white" />
                    <span className="text-[11px]">Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Phone & Location */}
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E73] font-semibold block">
              Phone & Location
            </span>
            <p className="text-xs sm:text-sm text-[#86868B] leading-relaxed">
              <span className="text-white/90 font-medium">{RESUME_DATA.contact.phone}</span>
              <span className="mx-2 text-[#6E6E73]">•</span>
              <span>Bantva, Gujarat, India (IST / UTC+5:30)</span>
            </p>
          </div>

          {/* Download Official PDF Action Pill */}
          <div id="section-resume" className="pt-1">
            <button
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg group"
            >
              <span>Download Official PDF</span>
              <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href={RESUME_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playPop(520, 0.05)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161620] border border-white/[0.08] hover:border-white/25 text-xs font-medium text-white shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all group"
            >
              <GithubIcon className="w-3.5 h-3.5 text-[#A1A1A6] group-hover:text-white" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-[#6E6E73] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href={RESUME_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playPop(540, 0.05)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161620] border border-white/[0.08] hover:border-white/25 text-xs font-medium text-white shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all group"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-[#A1A1A6] group-hover:text-white" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-[#6E6E73] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

        </div>

        {/* Right Column: Minimalist Message Composer */}
        <div className="lg:col-span-7">
          <div className="rounded-[20px] bg-[#161620] border border-white/[0.06] p-5 sm:p-6 shadow-lg relative overflow-hidden">
            <h3 className="text-base font-bold text-white tracking-tight mb-4">
              Drop a quick note
            </h3>

            {isSent ? (
              <div className="py-8 text-center space-y-3 animate-fadeIn">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-white">Message dispatched</h4>
                <p className="text-xs text-[#86868B] max-w-sm mx-auto leading-relaxed">
                  Thank you! Priyansh has received your note and will get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setIsSent(false);
                    setFormState({ name: '', email: '', message: '' });
                  }}
                  className="text-xs font-mono text-[#86868B] hover:text-white underline cursor-pointer pt-1"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="space-y-0.5">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full bg-transparent border-0 border-b border-white/[0.08] focus:border-white/40 px-0 py-1.5 text-white placeholder-[#5F6368] focus:outline-none transition-colors text-xs sm:text-sm"
                  />
                </div>

                <div className="space-y-0.5">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73]">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="w-full bg-transparent border-0 border-b border-white/[0.08] focus:border-white/40 px-0 py-1.5 text-white placeholder-[#5F6368] focus:outline-none transition-colors text-xs sm:text-sm"
                  />
                </div>

                <div className="space-y-0.5">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#6E6E73]">
                    Message
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your project, team, or idea..."
                    className="w-full bg-transparent border-0 border-b border-white/[0.08] focus:border-white/40 px-0 py-1.5 text-white placeholder-[#5F6368] focus:outline-none transition-colors text-xs sm:text-sm resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white text-black font-bold text-xs tracking-wide hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-md group"
                  >
                    <span>Send Message</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
