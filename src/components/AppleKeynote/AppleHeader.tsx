import React from 'react';
import { sound } from '../../utils/soundEngine';
import { Volume2, VolumeX, Sparkles, Layers } from 'lucide-react';

interface AppleHeaderProps {
  onToggleAesthetic: () => void;
  currentMode: 'apple' | 'doodle';
}

export const AppleHeader: React.FC<AppleHeaderProps> = ({
  onToggleAesthetic,
  currentMode,
}) => {
  const [isMuted, setIsMuted] = React.useState(sound.getMuted());

  const handleToggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  return (
    <header className="w-full max-w-7xl mx-auto px-6 sm:px-10 pt-10 sm:pt-14 pb-6 select-none">
      {/* Top Navbar Row */}
      <div className="flex items-center justify-between mb-8 sm:mb-12">
        {/* Status Pill */}
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-xs font-mono text-white/70">
            Available for High-Impact Engineering Roles
          </span>
        </div>

        {/* Right Controls: Sound & Mode Switcher */}
        <div className="flex items-center gap-2.5">
          {/* Mute / Unmute Button */}
          <button
            onClick={handleToggleSound}
            className={`p-2 rounded-full border transition-all ${
              !isMuted
                ? 'bg-white/[0.1] text-white border-white/[0.2] shadow-sm'
                : 'bg-white/[0.04] text-white/40 border-white/[0.06]'
            }`}
            title={isMuted ? 'Unmute Audio SFX' : 'Mute Audio SFX'}
          >
            {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Aesthetic View Switcher */}
          <button
            onClick={() => {
              sound.playFanfare();
              onToggleAesthetic();
            }}
            className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-medium text-white/90 hover:text-white transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
            title="Switch Aesthetic Mode"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Switch to Google Doodle</span>
          </button>
        </div>
      </div>

      {/* Hero Headline Hierarchy */}
      <div className="max-w-4xl">
        {/* Eyebrow text (muted gray #86868B, 15px) */}
        <p className="text-[#86868B] text-[15px] font-medium tracking-normal mb-3 font-sans">
          Priyansh Nihalani
        </p>

        {/* Massive, high-contrast 48px white headline */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-[48px] font-bold tracking-[-0.03em] leading-[1.12] font-sans">
          Full-Stack Software Engineer building high-impact systems that automate the heavy lifting.
        </h1>
      </div>
    </header>
  );
};
