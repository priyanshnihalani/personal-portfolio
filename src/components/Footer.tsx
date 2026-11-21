import React, { useState } from 'react';
import { ResumeData } from '../types/portfolio';
import { GuestbookCanvas } from './GuestbookCanvas';
import { sound } from '../utils/soundEngine';
import { Mail, Phone, MapPin, GraduationCap, Copy, Check, ExternalLink, Heart } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';

interface FooterProps {
  resumeData: ResumeData;
  onOpenResumeModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ resumeData, onOpenResumeModal }) => {
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    sound.playPop(700, 0.05);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <footer id="contact" className="w-full bg-gray-50/70 dark:bg-[#1A1A1D] border-t border-gray-200 dark:border-gray-800 transition-colors pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-4">
        {/* About Priyansh Profile Card */}
        <div id="about" className="bg-white dark:bg-[#303134] rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700/80 shadow-xs mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Bio Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#34A853]"></span>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-green-600 dark:text-green-400">
                  Ready to Build & Automate
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#202124] dark:text-white">
                Let&apos;s build fast, resilient systems together.
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {resumeData.summary}
              </p>

              {/* Education Box */}
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#4285F4] flex-shrink-0 mt-0.5" />
                <div className="text-xs">
                  <div className="font-bold text-gray-900 dark:text-white">
                    {resumeData.education.degree}
                  </div>
                  <div className="text-gray-500 dark:text-gray-400">
                    {resumeData.education.institution}, {resumeData.education.location} • {resumeData.education.period}
                  </div>
                  <div className="text-gray-400 text-[11px] mt-0.5">
                    {resumeData.education.details}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Quick-Actions */}
            <div className="lg:col-span-5 bg-gray-50 dark:bg-gray-800/80 rounded-xl p-5 border border-gray-200 dark:border-gray-700 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider font-bold text-gray-500 dark:text-gray-400 block mb-2">
                Direct Contact Channels
              </span>

              {/* Email */}
              <div className="flex items-center justify-between p-2.5 bg-white dark:bg-[#303134] rounded-lg border border-gray-200 dark:border-gray-700 text-xs">
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-[#EA4335] flex-shrink-0" />
                  <span className="font-mono truncate">{resumeData.contact.email}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(resumeData.contact.email, 'email')}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500"
                  title="Copy email"
                >
                  {copiedType === 'email' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between p-2.5 bg-white dark:bg-[#303134] rounded-lg border border-gray-200 dark:border-gray-700 text-xs">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#34A853] flex-shrink-0" />
                  <span className="font-mono">{resumeData.contact.phone}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(resumeData.contact.phone, 'phone')}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-500"
                  title="Copy phone"
                >
                  {copiedType === 'phone' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 p-2.5 bg-white dark:bg-[#303134] rounded-lg border border-gray-200 dark:border-gray-700 text-xs text-gray-600 dark:text-gray-300">
                <MapPin className="w-4 h-4 text-[#FBBC05] flex-shrink-0" />
                <span>{resumeData.contact.location}</span>
              </div>

              {/* Social Buttons */}
              <div className="flex gap-2 pt-2">
                <a
                  href={resumeData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playPop(520, 0.05)}
                  className="flex-1 bg-[#0A66C2] hover:bg-[#004182] text-white py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={resumeData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playPop(520, 0.05)}
                  className="flex-1 bg-gray-900 hover:bg-black text-white dark:bg-gray-700 dark:hover:bg-gray-600 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Doodle Guestbook */}
        <GuestbookCanvas />

        {/* Google Homepage Style Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center justify-between pb-3 border-b border-gray-200/60 dark:border-gray-800/60 mb-3">
            <span className="font-semibold text-gray-600 dark:text-gray-300">
              India • Junagadh & Bantva, Gujarat
            </span>
            <div className="flex items-center gap-1 font-mono text-[11px]">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span>Available for Full-Time Roles</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
            <div className="flex items-center gap-4 flex-wrap">
              <button
                onClick={onOpenResumeModal}
                className="hover:underline text-gray-600 dark:text-gray-300"
              >
                View Full ATS Resume
              </button>
              <span>•</span>
              <a href="#projects" className="hover:underline">Projects Showcase</a>
              <span>•</span>
              <a href="#experience" className="hover:underline">Work History</a>
            </div>

            <div className="flex items-center gap-1">
              <span>Crafted with</span>
              <Heart className="w-3 h-3 text-[#EA4335] fill-current" />
              <span>for Priyansh Nihalani &copy; 2026</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
