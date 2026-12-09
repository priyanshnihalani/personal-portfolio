import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown } from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import { RESUME_DATA } from '../../data/resumeData';
import { FooterWordmark } from './FooterWordmark';

export const StudioFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(RESUME_DATA.contact.email);
    sound.playPing(750, 0.12);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="border-t border-neutral-200/80 dark:border-white/[0.08] pt-8 3xl:pt-12 pb-10 3xl:pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs 3xl:text-sm font-mono text-neutral-500 dark:text-neutral-400 mb-10 3xl:mb-14">
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={RESUME_DATA.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-neutral-950 dark:hover:text-white transition-colors group"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
          <a
            href={RESUME_DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-neutral-950 dark:hover:text-white transition-colors group"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
          <button
            type="button"
            onClick={() => {
              sound.playFanfare();
              window.print();
            }}
            className="inline-flex items-center gap-1.5 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer group"
          >
            <FileDown className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            <span>Resume</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="mailto:priyansh.nihalani@gmail.com"
            className="hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            priyansh.nihalani@gmail.com
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            title="Copy email"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-200/70 dark:bg-white/[0.06] hover:bg-neutral-300/70 dark:hover:bg-white/[0.12] text-[11px] text-neutral-700 dark:text-neutral-300 transition-all cursor-pointer active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Liquid Full-Width Vector Wordmark */}
      <FooterWordmark />
    </footer>
  );
};
