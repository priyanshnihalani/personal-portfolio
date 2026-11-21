import React, { useEffect } from 'react';
import { RESUME_DATA } from '../../data/resumeData';
import { sound } from '../../utils/soundEngine';
import { ArrowLeft, GraduationCap, Globe, Code2, Sparkles, Building2, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../Icons';

interface AboutSlidePageProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutSlidePage: React.FC<AboutSlidePageProps> = ({ isOpen, onClose }) => {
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

  return (
    <div
      className={`fixed inset-0 z-30 bg-[#0A0A0A] text-white overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pb-32 ${
        isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Background ambient lighting */}
      <div className="fixed top-0 right-1/4 w-[600px] h-[300px] bg-gradient-to-b from-blue-500/10 via-purple-500/5 to-transparent blur-[140px] pointer-events-none -z-10"></div>

      {/* Top Header / Navigation Bar */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-[#0A0A0A]/80 border-b border-white/[0.08] px-6 sm:px-12 py-5 flex items-center justify-between">
        <button
          onClick={() => {
            sound.playPop(480, 0.05);
            onClose();
          }}
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#86868B] hover:text-white transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Work</span>
        </button>

        <span className="text-xs font-mono text-white/50">
          About • Priyansh Nihalani
        </span>
      </div>

      {/* Main Slide Page Content */}
      <div className="max-w-4xl mx-auto px-6 sm:px-12 pt-10 sm:pt-16 space-y-12">
        {/* Hero Title */}
        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-wider text-[#2997FF] font-semibold">
            Background & Engineering Journey
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Building systems with zero waste & maximum operational leverage.
          </h1>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed pt-2 font-normal">
            {RESUME_DATA.summary}
          </p>
        </div>

        {/* Education Highlight Card */}
        <div className="p-6 sm:p-8 rounded-[28px] bg-[#161618] border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#2997FF] flex-shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block">
                Academic Foundation
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                {RESUME_DATA.education.degree}
              </h3>
              <p className="text-xs sm:text-sm text-[#86868B] mt-1">
                {RESUME_DATA.education.institution}, {RESUME_DATA.education.location}
              </p>
              <p className="text-xs text-white/60 mt-1">
                {RESUME_DATA.education.details}
              </p>
            </div>
          </div>

          <div className="sm:text-right font-mono text-xs sm:text-sm text-emerald-400 font-bold px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 whitespace-nowrap">
            {RESUME_DATA.education.period}
          </div>
        </div>

        {/* Multilingual Communicator (Languages Spoken) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#30D158]" />
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-bold">
              Languages Spoken (Multilingual Communicator)
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {RESUME_DATA.spokenLanguages.map((lang) => (
              <div
                key={lang.language}
                className="p-4 rounded-2xl bg-[#161618] border border-white/[0.06] hover:border-white/[0.15] transition-colors"
              >
                <div className="text-2xl mb-1">{lang.flagEmoji}</div>
                <div className="text-sm font-bold text-white">{lang.language}</div>
                <div className="text-xs font-mono text-[#86868B] mt-0.5">{lang.nativeScript}</div>
                <div className="text-[11px] text-white/50 mt-1 leading-tight">{lang.proficiency}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Arsenal Grid */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#FF9F0A]" />
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-bold">
              Production Technical Arsenal
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {RESUME_DATA.skillGroups.map((group) => (
              <div
                key={group.category}
                className="p-5 rounded-2xl bg-[#161618] border border-white/[0.06] space-y-3"
              >
                <div>
                  <h3 className="text-sm font-bold text-white">{group.category}</h3>
                  <p className="text-xs text-[#86868B] mt-0.5">{group.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${
                        skill.highlight
                          ? 'bg-blue-500/10 text-blue-300 border-blue-500/30 font-medium'
                          : 'bg-white/[0.04] text-white/70 border-white/[0.06]'
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Contact & Roots */}
        <div className="p-6 sm:p-8 rounded-[28px] bg-[#161618] border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-semibold block">
              Origin & Location
            </span>
            <div className="flex items-center gap-2 mt-1">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span className="text-base font-bold text-white">{RESUME_DATA.contact.location}</span>
            </div>
            <p className="text-xs text-[#86868B] mt-1">
              Available for full-time engineering opportunities globally and remote.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${RESUME_DATA.contact.email}`}
              onClick={() => sound.playPop(520, 0.05)}
              className="px-4 py-2 rounded-full bg-white text-black font-semibold text-xs flex items-center gap-1.5 hover:bg-white/90 transition-colors shadow-md"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email Priyansh</span>
            </a>

            <a
              href={RESUME_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playPop(520, 0.05)}
              className="p-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-white transition-colors"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={RESUME_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playPop(520, 0.05)}
              className="p-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-white transition-colors"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
