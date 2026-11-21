import React, { useState } from 'react';
import { ProjectItem } from '../../types/portfolio';
import { sound } from '../../utils/soundEngine';
import { triggerBurstConfetti } from '../../utils/confetti';
import { Sparkles, Bot, ExternalLink, CheckCircle, RefreshCw, FileText } from 'lucide-react';
import { GithubIcon } from '../Icons';

interface ProfiliioCardProps {
  project: ProjectItem;
}

export const ProfiliioCard: React.FC<ProfiliioCardProps> = ({ project }) => {
  const [atsScore, setAtsScore] = useState<number>(42);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState<'ATS-Classic' | 'Tech-Modern' | 'Minimal'>('Tech-Modern');

  const runAtsOptimization = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isOptimizing) return;

    sound.playRobot();
    setIsOptimizing(true);
    setAtsScore(42);

    let current = 42;
    const interval = setInterval(() => {
      current += 4;
      if (current >= 98) {
        current = 98;
        clearInterval(interval);
        setIsOptimizing(false);
        sound.playFanfare();
        triggerBurstConfetti(0.3, 0.6);
      }
      setAtsScore(current);
    }, 45);
  };

  return (
    <div className="bg-white dark:bg-[#303134] rounded-2xl border border-gray-200 dark:border-gray-700/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
      {/* Top Banner with Google Accent & Category */}
      <div className="bg-gradient-to-r from-blue-500/10 via-purple-500/5 to-transparent p-5 border-b border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-[#1A73E8] dark:text-[#8AB4F8] flex items-center justify-center font-bold">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
              GenAI Platform • {project.period}
            </span>
            <h3 className="text-xl font-bold text-[#202124] dark:text-white">
              {project.title}
            </h3>
          </div>
        </div>

        <span className="bg-blue-50 dark:bg-blue-950/50 text-[#1A73E8] dark:text-[#8AB4F8] text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#FBBC05]" /> Groq API
        </span>
      </div>

      {/* Main Content Area */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            {project.tagline}
          </p>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            {project.description}
          </p>

          {/* Key Engineering Highlights */}
          <div className="space-y-2 mb-6">
            {project.highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-300">
                <CheckCircle className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* LIVE INTERACTIVE ATS SCORE METER WIDGET */}
          <div className="bg-gray-50 dark:bg-gray-800/80 rounded-xl p-4 border border-gray-200 dark:border-gray-700 mb-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-700 dark:text-gray-200">
                  ATS Score Analysis
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                  atsScore > 80
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'
                }`}>
                  {atsScore > 80 ? '✓ Ready for FAANG Screening' : '⚠️ Missing Keyword Matches'}
                </span>
              </div>

              <button
                onClick={runAtsOptimization}
                disabled={isOptimizing}
                className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 flex items-center gap-1 cursor-pointer bg-white dark:bg-gray-700 px-2.5 py-1 rounded-md border border-gray-200 dark:border-gray-600 shadow-2xs hover:shadow"
              >
                <RefreshCw className={`w-3 h-3 ${isOptimizing ? 'animate-spin' : ''}`} />
                {isOptimizing ? 'Optimizing...' : 'Simulate Groq Fix'}
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 h-3 rounded-full overflow-hidden relative">
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  atsScore > 80
                    ? 'bg-gradient-to-r from-blue-500 via-green-500 to-emerald-400'
                    : 'bg-gradient-to-r from-amber-400 to-amber-500'
                }`}
                style={{ width: `${atsScore}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between mt-2 text-xs">
              <span className="text-gray-500 dark:text-gray-400">
                Score: <strong className="text-lg font-bold font-mono text-gray-900 dark:text-white">{atsScore}%</strong>
              </span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400">
                Target ATS Threshold: 85%+
              </span>
            </div>

            {/* Template Preview Switcher */}
            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-xs">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-blue-500" /> Template:
              </span>
              <div className="flex gap-1.5">
                {(['Tech-Modern', 'ATS-Classic', 'Minimal'] as const).map(tmpl => (
                  <button
                    key={tmpl}
                    onClick={() => {
                      sound.playPop(480, 0.04);
                      setActiveTemplate(tmpl);
                    }}
                    className={`text-[10px] px-2 py-0.5 rounded transition-colors ${
                      activeTemplate === tmpl
                        ? 'bg-blue-600 text-white font-medium'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
                    }`}
                  >
                    {tmpl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.techStack.map(tech => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md border border-gray-200 dark:border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons: Live Demo and GitHub */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700/60">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playPop(520, 0.08)}
            className="flex-1 bg-[#4285F4] hover:bg-[#1A73E8] text-white py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all"
          >
            <span>Live Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playPop(440, 0.08)}
            className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 border border-gray-200 dark:border-gray-700 transition-all"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
};
