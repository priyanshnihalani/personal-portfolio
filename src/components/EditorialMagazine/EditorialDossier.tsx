import React, { useState } from 'react';
import { EditorialRoute } from '../../types/editorial';
import { sound } from '../../utils/soundEngine';
import { RESUME_DATA } from '../../data/resumeData';
import { ArrowLeft, ArrowDown, Copy, Check, ArrowUpRight, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons';

interface EditorialDossierProps {
  onRouteChange: (route: EditorialRoute) => void;
}

export const EditorialDossier: React.FC<EditorialDossierProps> = ({ onRouteChange }) => {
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
    <article className="w-full min-h-screen bg-[#050507] text-white selection:bg-white/20 selection:text-white pb-32 animate-editorial-fade">
      
      {/* Top Breadcrumb Navigation */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <button
          onClick={() => {
            sound.playPop(480, 0.03);
            onRouteChange('cover');
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#86868B] hover:text-white transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>INDEX // ISSUE 2026</span>
        </button>
      </div>

      {/* Dossier Header */}
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5 mb-6 text-xs font-mono text-[#86868B]">
          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-white">
            COMMUNICATION // EXECUTIVE DOSSIER
          </span>
          <span>•</span>
          <span className="text-emerald-400">READY FOR PRODUCTION ROLES</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] font-sans">
          Let&apos;s Build Something Exceptional.
        </h1>

        <p className="text-base sm:text-xl text-[#A1A1A6] mt-6 leading-relaxed font-normal max-w-3xl">
          Whether you have a high-volume system to automate, an engineering role to fill, or an ambitious project to build—here is how to reach me directly.
        </p>
      </header>

      {/* Main Dossier Split View */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Direct Credentials & Status */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-[#A1A1A6]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for Full-Stack Opportunities</span>
            </div>

            {/* Direct Email */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-semibold block">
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
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-semibold block">
                Phone & Location
              </span>
              <p className="text-sm text-[#86868B] leading-relaxed">
                <span className="text-white/90 font-medium">{RESUME_DATA.contact.phone}</span>
                <span className="mx-2 text-[#6E6E73]">•</span>
                <span>Bantva, Gujarat, India (IST / UTC+5:30)</span>
              </p>
            </div>

            {/* Official PDF Download Action */}
            <div className="pt-2">
              <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-black font-bold text-xs tracking-tight hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-xl group"
              >
                <span>Download Official Curriculum Vitae</span>
                <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Languages spoken */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] font-semibold block">
                Languages Spoken
              </span>
              <div className="flex flex-wrap gap-2">
                {['English', 'Gujarati', 'Sindhi', 'Hindi'].map((l) => (
                  <span
                    key={l}
                    className="text-xs font-mono text-white/90 bg-white/[0.05] border border-white/[0.08] px-3 py-1 rounded-md"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={RESUME_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playPop(520, 0.05)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161620] border border-white/[0.08] hover:border-white/25 text-xs font-medium text-white shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all group"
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161620] border border-white/[0.08] hover:border-white/25 text-xs font-medium text-white shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all group"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-[#A1A1A6] group-hover:text-white" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-[#6E6E73] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

          </div>

          {/* Right Column: Direct Dispatch Letter Composer */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#0E0E14] border border-white/[0.08] p-7 sm:p-9 shadow-2xl relative overflow-hidden">
              <h3 className="text-xl font-bold text-white tracking-tight mb-6">
                Send a Direct Message
              </h3>

              {isSent ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Message dispatched</h4>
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
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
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

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E73]">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your project, team, or role..."
                      className="w-full bg-transparent border-0 border-b border-white/[0.08] focus:border-white/40 px-0 py-2.5 text-white placeholder-[#5F6368] focus:outline-none transition-colors text-sm resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-bold text-xs tracking-wide hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-lg group"
                    >
                      <span>Dispatch Message</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Chapter Forward / Backward Navigation Footer */}
      <footer className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 border-t border-white/[0.08] flex items-center justify-between">
        <button
          onClick={() => {
            sound.playPop(480, 0.03);
            onRouteChange('ledger');
          }}
          className="text-xs font-mono text-[#86868B] hover:text-white transition-colors cursor-pointer"
        >
          ← Production Career Ledger
        </button>

        <button
          onClick={() => {
            sound.playPop(520, 0.04);
            onRouteChange('cover');
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg group"
        >
          <span>Return to Issue Cover</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </footer>

    </article>
  );
};
