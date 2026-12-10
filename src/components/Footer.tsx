import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onOpenContact();
    }
  };

  return (
    <footer className="w-full max-w-[1440px] 3xl:max-w-[1720px] 4xl:max-w-[2040px] 5xl:max-w-[2320px] mx-auto px-5 sm:px-8 lg:px-14 3xl:px-20 pt-16 sm:pt-20 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-black/[0.12]">
        {/* Left: Identity & Availability */}
        <div className="md:col-span-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#388E9C]" />
            <span className="font-mono text-xs tracking-wide text-[#141414] font-medium">
              {CONTACT_INFO.availability}
            </span>
          </div>
          <p className="font-mono text-xs text-[#52525B]">
            {CONTACT_INFO.experience} • Languages: {CONTACT_INFO.languages}
          </p>
        </div>

        {/* Right: Direct Links */}
        <div className="md:col-span-6 flex flex-col sm:flex-row sm:items-start md:justify-end gap-8 sm:gap-12">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B7280] mb-2.5">
              Direct Email
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-2 text-sm text-[#141414] hover:text-[#388E9C] transition-colors cursor-pointer"
            >
              <span>{CONTACT_INFO.email}</span>
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#388E9C]" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#388E9C] transition-colors" />
              )}
            </button>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B7280] mb-2.5">
              Profiles
            </span>
            <div className="flex items-center gap-5">
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-[#141414] hover:text-[#388E9C] transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280]" />
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-[#141414] hover:text-[#D97324] transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Hero-Style Closing Sign-Off + Broad Gradient Rule */}
      <div className="pt-12 pb-4 select-none">
        <div className="flex items-end justify-between gap-4 mb-3">
          <button
            type="button"
            onClick={onOpenContact}
            className="text-left group cursor-pointer"
          >
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B7280] mb-2 group-hover:text-[#388E9C] transition-colors">
              Get In Touch →
            </span>
            <span className="block text-[clamp(2.5rem,9vw,8rem)] font-light tracking-[-0.03em] leading-[0.88] text-[#141414] uppercase group-hover:opacity-75 transition-opacity">
              LET&apos;S BUILD
            </span>
          </button>
          <span className="font-mono text-[11px] text-[#6B7280] hidden sm:inline pb-2">
            © {new Date().getFullYear()} {CONTACT_INFO.name}
          </span>
        </div>

        <div className="w-full h-5 sm:h-6 gradient-rule" />
      </div>
    </footer>
  );
};
