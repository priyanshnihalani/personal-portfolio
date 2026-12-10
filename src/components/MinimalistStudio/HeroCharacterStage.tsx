import React, { useState } from 'react';
import { Layers, User } from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import { Architecture3DStack } from './Architecture3DStack';

export const HeroCharacterStage: React.FC = () => {
  const [mode, setMode] = useState<'avatar' | 'stack'>('avatar');
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode !== 'avatar') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * 14, y: ny * 10 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="relative w-full">
      {/* Top-right Clean Mode Toggle */}
      <div className="absolute top-3 right-3 z-20 flex items-center p-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-mono">
        <button
          type="button"
          onClick={() => {
            sound.playPop(540, 0.04);
            setMode('avatar');
          }}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition-all cursor-pointer ${
            mode === 'avatar'
              ? 'bg-white text-black font-semibold shadow-sm'
              : 'text-neutral-300 hover:text-white'
          }`}
        >
          <User className="w-3 h-3" />
          <span>3D Avatar</span>
        </button>
        <button
          type="button"
          onClick={() => {
            sound.playPop(580, 0.04);
            setMode('stack');
          }}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition-all cursor-pointer ${
            mode === 'stack'
              ? 'bg-white text-black font-semibold shadow-sm'
              : 'text-neutral-300 hover:text-white'
          }`}
        >
          <Layers className="w-3 h-3" />
          <span>3D Stack</span>
        </button>
      </div>

      {mode === 'avatar' ? (
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full h-[355px] sm:h-[385px] 3xl:h-[430px] rounded-3xl bg-[#091219] border border-neutral-200/80 dark:border-white/[0.1] shadow-[0_18px_48px_rgba(0,0,0,0.14)] dark:shadow-[0_20px_54px_rgba(0,0,0,0.55)] overflow-hidden select-none"
        >
          {/* Ambient radial glow matching reference mood */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(20, 184, 166, 0.22) 0%, rgba(9, 18, 25, 0.4) 55%, #070C12 100%)',
            }}
          />

          {/* Subtle parallax 3D Pixar Character Portrait */}
          <img
            src="/assets/priyansh-3d-avatar.jpg"
            alt="Priyansh Nihalani 3D Character Avatar"
            draggable={false}
            style={{
              transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0) scale(1.04)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="relative z-10 w-full h-full object-cover object-top"
          />

          {/* Soft bottom gradient legibility veil */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-10 bg-gradient-to-t from-[#060A0E] via-[#060A0E]/70 to-transparent" />

          {/* Clean Editorial Framing Caption */}
          <div className="pointer-events-none absolute inset-x-5 bottom-4 z-20 flex items-end justify-between gap-3 text-left">
            <div>
              <div className="text-[11px] font-mono text-teal-300/90 leading-tight">
                Hello! I&apos;m
              </div>
              <div className="text-base sm:text-lg font-extrabold tracking-tight text-white uppercase">
                Priyansh Nihalani
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                Backend First
              </div>
              <div className="text-xs font-mono font-semibold text-teal-300">
                AI Engineer
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Architecture3DStack />
      )}
    </div>
  );
};
