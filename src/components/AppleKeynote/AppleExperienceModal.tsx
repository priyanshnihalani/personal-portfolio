import React from 'react';
import { RESUME_DATA } from '../../data/resumeData';
import { sound } from '../../utils/soundEngine';
import { X, Briefcase, Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';

interface AppleExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AppleExperienceModal: React.FC<AppleExperienceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#161618] border border-white/10 rounded-[32px] shadow-2xl flex flex-col overflow-hidden text-white animate-scaleUp">
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-white/[0.08] flex items-center justify-between bg-[#1A1A1E]">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-semibold">
              Career Timeline & Production Milestones
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white mt-0.5">
              Work Experience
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
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8">
          {RESUME_DATA.experience.map((job) => (
            <div key={job.company} className="p-5 sm:p-6 rounded-2xl bg-[#1C1C20] border border-white/[0.06] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#2997FF]" />
                    <h3 className="text-lg font-bold text-white">{job.company}</h3>
                    {job.current && (
                      <span className="text-[10px] font-mono font-bold bg-blue-500/20 text-[#2997FF] border border-blue-500/30 px-2 py-0.5 rounded-full">
                        SYSTEM OF RECORD
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#86868B] mt-1">
                    {job.role} • {job.type}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-[#86868B] font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {job.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {job.location}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {job.summary}
              </p>

              {/* Key Wins */}
              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                <span className="text-[11px] font-mono text-[#86868B] uppercase font-bold block mb-1">
                  High-Impact Deliveries:
                </span>
                {job.keyWins.map((win, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-black/30 border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">{win.title}</span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {win.impact}
                      </span>
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed">{win.description}</p>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {job.techStack.map((tech) => (
                  <span key={tech} className="text-[10px] font-mono px-2 py-0.5 bg-white/[0.05] border border-white/[0.08] text-white/70 rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
