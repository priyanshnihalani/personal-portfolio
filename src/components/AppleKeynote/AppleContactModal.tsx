import React, { useState } from 'react';
import { RESUME_DATA } from '../../data/resumeData';
import { sound } from '../../utils/soundEngine';
import { X, Mail, Phone, MapPin, Copy, Check, ExternalLink } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../Icons';

interface AppleContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AppleContactModal: React.FC<AppleContactModalProps> = ({ isOpen, onClose }) => {
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    sound.playPop(700, 0.05);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#161618] border border-white/10 rounded-[32px] shadow-2xl flex flex-col overflow-hidden text-white animate-scaleUp">
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-white/[0.08] flex items-center justify-between bg-[#1A1A1E]">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#86868B] font-semibold">
              Get in Touch
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white mt-0.5">
              Contact Priyansh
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
        <div className="p-6 sm:p-8 space-y-4">
          <p className="text-sm text-white/80 leading-relaxed">
            Interested in building high-throughput systems, real-time architectures, or operational automation? Let&apos;s connect.
          </p>

          {/* Email */}
          <div className="flex items-center justify-between p-3.5 bg-[#1C1C20] border border-white/[0.06] rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-red-500/10 text-red-400">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] text-[#86868B] uppercase font-mono block">Email</span>
                <span className="text-xs sm:text-sm font-bold text-white">{RESUME_DATA.contact.email}</span>
              </div>
            </div>
            <button
              onClick={() => handleCopy(RESUME_DATA.contact.email, 'email')}
              className="p-2 hover:bg-white/[0.08] rounded-xl text-white/60 hover:text-white transition-colors"
              title="Copy Email"
            >
              {copiedType === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Phone */}
          <div className="flex items-center justify-between p-3.5 bg-[#1C1C20] border border-white/[0.06] rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] text-[#86868B] uppercase font-mono block">Phone</span>
                <span className="text-xs sm:text-sm font-bold text-white">{RESUME_DATA.contact.phone}</span>
              </div>
            </div>
            <button
              onClick={() => handleCopy(RESUME_DATA.contact.phone, 'phone')}
              className="p-2 hover:bg-white/[0.08] rounded-xl text-white/60 hover:text-white transition-colors"
              title="Copy Phone"
            >
              {copiedType === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 p-3.5 bg-[#1C1C20] border border-white/[0.06] rounded-2xl text-xs sm:text-sm">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-[#86868B] uppercase font-mono block">Location</span>
              <span className="font-semibold text-white">{RESUME_DATA.contact.location}</span>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={RESUME_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playPop(520, 0.05)}
              className="p-3 bg-[#0077B5]/20 hover:bg-[#0077B5]/30 border border-[#0077B5]/40 rounded-2xl flex items-center justify-center gap-2 text-xs font-semibold text-white transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 text-[#0077B5]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={RESUME_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playPop(520, 0.05)}
              className="p-3 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 rounded-2xl flex items-center justify-center gap-2 text-xs font-semibold text-white transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
