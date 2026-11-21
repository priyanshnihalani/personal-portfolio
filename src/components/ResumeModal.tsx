import React, { useState } from 'react';
import { ResumeData } from '../types/portfolio';
import { sound } from '../utils/soundEngine';
import { X, Printer, Copy, Check, Download, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  resumeData,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    sound.playPop(520, 0.05);
    window.print();
  };

  const handleCopyMarkdown = () => {
    const md = `
# ${resumeData.name}
**${resumeData.role}**
Email: ${resumeData.contact.email} | Phone: ${resumeData.contact.phone} | Location: ${resumeData.contact.location}
LinkedIn: ${resumeData.contact.linkedin} | GitHub: ${resumeData.contact.github}

## Summary
${resumeData.summary}

## Key Production Impact
- 99% Time Reduction: Cut financial reconciliation from 3-4 months down to 20-30 minutes.
- 70% Manpower Cut across 16 hotel properties via automated Parking Management System.
- $7/user/month saved in licensing costs via in-house Training Management Platform (Puppeteer).

## Experience
${resumeData.experience
  .map(
    exp => `### ${exp.role} — ${exp.company} (${exp.period})
${exp.summary}
${exp.keyWins.map(w => `- **${w.title}:** ${w.description} (*${w.impact}*)`).join('\n')}
Tech Stack: ${exp.techStack.join(', ')}`
  )
  .join('\n\n')}

## Featured Projects
${resumeData.projects
  .map(
    p => `### ${p.title} (${p.period})
${p.tagline}
${p.highlights.map(h => `- ${h}`).join('\n')}
Tech Stack: ${p.techStack.join(', ')}`
  )
  .join('\n\n')}

## Education
- **${resumeData.education.degree}**, ${resumeData.education.institution}, ${resumeData.education.location} (${resumeData.education.period})

## Languages
- Spoken: ${resumeData.spokenLanguages.map(l => `${l.language} (${l.proficiency})`).join(', ')}
    `.trim();

    navigator.clipboard.writeText(md);
    sound.playFanfare();
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-[#202124] w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 bg-gray-50 dark:bg-[#303134] border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#34A853]"></span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 dark:text-gray-200 font-mono">
              Priyansh Nihalani — Official Resume (ATS Verified)
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 flex items-center gap-1.5 shadow-2xs"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5 text-blue-500" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={handleCopyMarkdown}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 flex items-center gap-1.5 shadow-2xs"
              title="Copy plain markdown text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5 text-blue-500" />}
              <span>{copied ? 'Copied MD!' : 'Copy Markdown'}</span>
            </button>

            <button
              onClick={() => {
                sound.playPop(350, 0.05);
                onClose();
              }}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors ml-2"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable/Readable Resume Document Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-6 text-[#202124] dark:text-[#E8EAED]">
          {/* Header */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
            <h1 className="text-3xl font-extrabold text-[#202124] dark:text-white">
              {resumeData.name}
            </h1>
            <div className="text-base font-semibold text-[#1A73E8] dark:text-[#8AB4F8] mt-1">
              {resumeData.role}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 dark:text-gray-400 mt-3 font-mono">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-red-500" /> {resumeData.contact.email}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-green-500" /> {resumeData.contact.phone}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-yellow-500" /> {resumeData.contact.location}
              </span>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
              Professional Summary
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              {resumeData.summary}
            </p>
          </div>

          {/* Work Experience */}
          <div>
            <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
              Work Experience
            </h3>
            <div className="space-y-6">
              {resumeData.experience.map(exp => (
                <div key={exp.company} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <span className="font-bold text-gray-900 dark:text-white">
                      {exp.role} — <span className="text-blue-600 dark:text-blue-400">{exp.company}</span>
                    </span>
                    <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                      {exp.period} | {exp.location}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 italic">
                    {exp.summary}
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-gray-700 dark:text-gray-300">
                    {exp.keyWins.map((w, idx) => (
                      <li key={idx} className="leading-relaxed">
                        <strong className="font-semibold">{w.title}:</strong> {w.description} (<em>{w.impact}</em>)
                      </li>
                    ))}
                  </ul>
                  <div className="text-[11px] font-mono text-gray-500 dark:text-gray-400 pt-1">
                    Tech: {exp.techStack.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
              Featured Engineering Projects
            </h3>
            <div className="space-y-4">
              {resumeData.projects.map(proj => (
                <div key={proj.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-gray-900 dark:text-white">
                      {proj.title}
                    </span>
                    <span className="text-xs font-mono text-gray-500">{proj.period}</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {proj.description}
                  </p>
                  <div className="text-[11px] font-mono text-blue-600 dark:text-blue-400">
                    Stack: {proj.techStack.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
              Education
            </h3>
            <div className="text-xs text-gray-700 dark:text-gray-300">
              <div className="font-bold text-gray-900 dark:text-white">
                {resumeData.education.degree}
              </div>
              <div>
                {resumeData.education.institution}, {resumeData.education.location} ({resumeData.education.period})
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
