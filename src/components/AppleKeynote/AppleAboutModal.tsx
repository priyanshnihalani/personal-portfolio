import React from 'react';
import { RESUME_DATA } from '../../data/resumeData';
import { sound } from '../../utils/soundEngine';
import { X, GraduationCap, Globe, Code2, Sparkles } from 'lucide-react';

interface AppleAboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AppleAboutModal: React.FC<AppleAboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-[#161618] border border-white/10 rounded-[32px] shadow-2xl flex flex-col overflow-hidden text-white animate-scaleUp">
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-white/[0.08] flex items-center justify-between bg-[#1A1A1E]">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-semibold">
              Profile & Engineering Philosophy
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white mt-0.5">
              About Priyansh Nihalani
            </h2>
          </div>

          <button
            onClick={() => {
              sound.playPop(420, 0.05);
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
          {/* Bio */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-bold mb-2">
              Executive Summary
            </h3>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed font-normal">
              {RESUME_DATA.summary}
            </p>
          </div>

          {/* Education Box */}
          <div className="p-4 rounded-2xl bg-[#1C1C20] border border-white/[0.06] flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-white/[0.06] text-[#2997FF]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                {RESUME_DATA.education.degree}
              </div>
              <div className="text-xs text-[#86868B] mt-0.5">
                {RESUME_DATA.education.institution}, {RESUME_DATA.education.location} • {RESUME_DATA.education.period}
              </div>
              <div className="text-xs text-white/60 mt-1">
                {RESUME_DATA.education.details}
              </div>
            </div>
          </div>

          {/* Languages Spoken (Polyglot) */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-bold mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#30D158]" />
              Spoken Languages (Multilingual Communicator)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {RESUME_DATA.spokenLanguages.map((lang) => (
                <div key={lang.language} className="p-3 rounded-xl bg-[#1C1C20] border border-white/[0.06]">
                  <div className="text-lg">{lang.flagEmoji}</div>
                  <div className="text-xs font-bold text-white mt-1">{lang.language}</div>
                  <div className="text-[10px] text-[#86868B] font-mono">{lang.nativeScript}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-bold mb-3 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#FF9F0A]" />
              Production Technical Arsenal
            </h3>
            <div className="space-y-3">
              {RESUME_DATA.skillGroups.map((group) => (
                <div key={group.category} className="p-3.5 rounded-xl bg-[#1C1C20] border border-white/[0.06]">
                  <div className="text-xs font-bold text-white mb-2">{group.category}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                          skill.highlight
                            ? 'bg-blue-500/10 text-blue-300 border-blue-500/30'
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
        </div>
      </div>
    </div>
  );
};
