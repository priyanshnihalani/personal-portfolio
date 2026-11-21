import React, { useState } from 'react';
import { ProjectItem } from '../../types/portfolio';
import { sound } from '../../utils/soundEngine';
import { triggerBurstConfetti } from '../../utils/confetti';
import { Share2, Zap, ExternalLink, CheckCircle, Smartphone, Laptop, Radio } from 'lucide-react';
import { GithubIcon } from '../Icons';

interface SanchayaCardProps {
  project: ProjectItem;
}

export const SanchayaCard: React.FC<SanchayaCardProps> = ({ project }) => {
  const [transferProgress, setTransferProgress] = useState<number>(0);
  const [isTransferring, setIsTransferring] = useState(false);
  const [activeChunk, setActiveChunk] = useState<number>(0);

  const simulateTransfer = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isTransferring) return;

    sound.playLaser();
    setIsTransferring(true);
    setTransferProgress(0);
    setActiveChunk(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setActiveChunk(prev => (prev + 1) % 6);
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setIsTransferring(false);
        sound.playFanfare();
        triggerBurstConfetti(0.7, 0.6);
      }
      setTransferProgress(progress);
    }, 60);
  };

  return (
    <div className="bg-white dark:bg-[#303134] rounded-2xl border border-gray-200 dark:border-gray-700/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
      {/* Top Banner with Google Accent & Category */}
      <div className="bg-gradient-to-r from-green-500/10 via-emerald-500/5 to-transparent p-5 border-b border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-900/40 text-[#188038] dark:text-[#81C995] flex items-center justify-center font-bold">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-green-600 dark:text-green-400 font-semibold">
              Real-Time Protocol • {project.period}
            </span>
            <h3 className="text-xl font-bold text-[#202124] dark:text-white">
              {project.title}
            </h3>
          </div>
        </div>

        <span className="bg-green-50 dark:bg-green-950/50 text-[#188038] dark:text-[#81C995] text-xs font-semibold px-2.5 py-1 rounded-full border border-green-200 dark:border-green-800 flex items-center gap-1">
          <Zap className="w-3 h-3 text-[#34A853]" /> 0 Server Cost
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
                <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* LIVE INTERACTIVE P2P TRANSFER SIMULATOR */}
          <div className="bg-gray-50 dark:bg-gray-800/80 rounded-xl p-4 border border-gray-200 dark:border-gray-700 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Radio className="w-4 h-4 text-green-500 animate-pulse" />
                <span className="text-xs font-bold text-gray-700 dark:text-gray-200">
                  WebRTC DataChannel Simulator
                </span>
              </div>

              <button
                onClick={simulateTransfer}
                disabled={isTransferring}
                className="text-[11px] font-semibold text-green-700 dark:text-green-300 hover:text-green-900 dark:hover:text-green-100 flex items-center gap-1 cursor-pointer bg-white dark:bg-gray-700 px-2.5 py-1 rounded-md border border-gray-200 dark:border-gray-600 shadow-2xs hover:shadow"
              >
                <Zap className={`w-3 h-3 ${isTransferring ? 'animate-bounce' : ''}`} />
                {isTransferring ? 'Transferring...' : 'Simulate P2P Transfer'}
              </button>
            </div>

            {/* Visual Node Diagram (Peer A -> Peer B) */}
            <div className="flex items-center justify-between px-3 py-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 mb-3">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-blue-500" />
                <div className="text-[10px] leading-tight">
                  <div className="font-semibold text-gray-800 dark:text-gray-200">Peer A (Local)</div>
                  <div className="text-gray-400 font-mono">192.168.1.12</div>
                </div>
              </div>

              {/* Data stream packet beam */}
              <div className="flex-1 mx-3 flex items-center justify-center relative">
                <div className="w-full h-0.5 bg-gray-200 dark:bg-gray-700"></div>
                {isTransferring && (
                  <div className="absolute inset-0 flex items-center justify-center gap-1">
                    {[0, 1, 2, 3].map(i => (
                      <span
                        key={i}
                        className={`w-2 h-2 rounded-full bg-green-500 transition-opacity ${
                          activeChunk % 4 === i ? 'opacity-100 scale-125' : 'opacity-30'
                        }`}
                      ></span>
                    ))}
                  </div>
                )}
                {!isTransferring && (
                  <span className="absolute text-[9px] font-mono text-gray-400 bg-white dark:bg-gray-900 px-1">
                    STUN Handshake OK
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <div className="text-right text-[10px] leading-tight">
                  <div className="font-semibold text-gray-800 dark:text-gray-200">Peer B (Remote)</div>
                  <div className="text-gray-400 font-mono">10.0.4.88</div>
                </div>
                <Laptop className="w-4 h-4 text-purple-500" />
              </div>
            </div>

            {/* Progress Bar & Telemetry */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 h-2.5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-150 rounded-full"
                style={{ width: `${transferProgress}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between mt-2 text-xs">
              <span className="text-gray-500 dark:text-gray-400">
                Transferred: <strong className="font-mono text-gray-900 dark:text-white">{transferProgress}%</strong>
              </span>
              <span className="text-[11px] font-mono text-green-600 dark:text-green-400 font-semibold">
                {isTransferring ? '48.2 MB/s (Direct P2P)' : transferProgress === 100 ? 'Transfer Complete ✓' : 'Standby'}
              </span>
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
            className="flex-1 bg-[#34A853] hover:bg-[#188038] text-white py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all"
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
