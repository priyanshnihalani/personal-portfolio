import React, { useEffect, useRef, useState } from 'react';
import { Paintbrush } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

interface SweatDrop {
  x: number;
  y: number;
  radius: number;
  vy: number;
  baseVy: number;
  wobblePhase: number;
  wobbleFreq: number;
  wobbleAmp: number;
  delayMs: number;
  slipPhase: number;
  alpha: number;
}

interface MeltBloom {
  x: number;
  y: number;
  maxR: number;
  delayMs: number;
  softness: number;
}

function paintNaturalMist(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isDark: boolean
) {
  ctx.clearRect(0, 0, width, height);

  // Base dense frosted mist veil matching reference density
  ctx.fillStyle = isDark ? 'rgba(11, 12, 16, 0.80)' : 'rgba(248, 250, 252, 0.84)';
  ctx.fillRect(0, 0, width, height);

  // Layered organic misty clouds (non-uniform density like real condensation)
  const cloudCount = 18;
  for (let i = 0; i < cloudCount; i++) {
    const cx = ((Math.sin(i * 12.9898) * 0.5 + 0.5) * 1.2 - 0.1) * width;
    const cy = ((Math.cos(i * 78.233) * 0.5 + 0.5) * 1.2 - 0.1) * height;
    const r = Math.max(width, height) * (0.22 + (i % 5) * 0.08);
    const grad = ctx.createRadialGradient(cx, cy, r * 0.05, cx, cy, r);
    if (isDark) {
      grad.addColorStop(0, 'rgba(30, 34, 44, 0.24)');
      grad.addColorStop(0.55, 'rgba(18, 20, 27, 0.12)');
      grad.addColorStop(1, 'rgba(11, 12, 16, 0)');
    } else {
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
      grad.addColorStop(0.55, 'rgba(241, 245, 249, 0.22)');
      grad.addColorStop(1, 'rgba(248, 250, 252, 0)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle scattered condensation micro-specks matching frosted glass texture
  const speckCount = Math.min(260, Math.floor((width * height) / 6500));
  for (let i = 0; i < speckCount; i++) {
    const sx = ((Math.sin(i * 91.7 + 1.3) * 43758.5453) % 1 + 1) % 1 * width;
    const sy = ((Math.cos(i * 47.3 + 2.7) * 24634.6345) % 1 + 1) % 1 * height;
    const sr = 1 + (i % 4) * 0.8;
    const sAlpha = 0.06 + (i % 5) * 0.035;
    ctx.fillStyle = isDark
      ? `rgba(226, 232, 240, ${sAlpha * 0.65})`
      : `rgba(255, 255, 255, ${sAlpha * 1.4})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
}

export const FogOverlay: React.FC = () => {
  const [meltState, setMeltState] = useState<'foggy' | 'melting' | 'cleared'>('foggy');
  const fogCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dropCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const blurLayerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  // Initialize and keep fog canvas matched to viewport & theme while foggy
  useEffect(() => {
    if (meltState !== 'foggy') return;

    const renderStaticFog = () => {
      const fogCanvas = fogCanvasRef.current;
      const dropCanvas = dropCanvasRef.current;
      if (!fogCanvas || !dropCanvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;

      fogCanvas.width = Math.floor(w * dpr);
      fogCanvas.height = Math.floor(h * dpr);
      dropCanvas.width = Math.floor(w * dpr);
      dropCanvas.height = Math.floor(h * dpr);

      const fCtx = fogCanvas.getContext('2d');
      if (!fCtx) return;
      fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isDark = document.documentElement.classList.contains('dark');
      paintNaturalMist(fCtx, w, h, isDark);
    };

    renderStaticFog();
    window.addEventListener('resize', renderStaticFog);

    const observer = new MutationObserver(renderStaticFog);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      window.removeEventListener('resize', renderStaticFog);
      observer.disconnect();
    };
  }, [meltState]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  if (meltState === 'cleared') {
    return null;
  }

  const handleMeltFog = () => {
    if (meltState !== 'foggy') return;
    sound.playPop(520, 0.05);
    setMeltState('melting');

    const fogCanvas = fogCanvasRef.current;
    const dropCanvas = dropCanvasRef.current;
    if (!fogCanvas || !dropCanvas) {
      setMeltState('cleared');
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isDark = document.documentElement.classList.contains('dark');

    const fCtx = fogCanvas.getContext('2d');
    const dCtx = dropCanvas.getContext('2d');
    if (!fCtx || !dCtx) {
      setMeltState('cleared');
      return;
    }

    fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Create organic meandering sweat droplets spread naturally across the glass
    const dropCount = Math.max(48, Math.min(90, Math.floor(w / 18)));
    const drops: SweatDrop[] = Array.from({ length: dropCount }, (_, i) => {
      // Cluster early drops closer to center and upper areas, others spread organically
      const nearCenter = i < dropCount * 0.35;
      const rx = nearCenter
        ? w * 0.5 + (Math.random() - 0.5) * (w * 0.42)
        : Math.random() * w;
      const ry = nearCenter
        ? h * (0.28 + Math.random() * 0.35)
        : Math.random() * (h * 0.65);

      const radius = 2.4 + Math.random() * 5.2;
      const baseVy = 48 + radius * 16 + Math.random() * 45;

      return {
        x: rx,
        y: ry,
        radius,
        vy: baseVy * 0.45,
        baseVy,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleFreq: 0.018 + Math.random() * 0.025,
        wobbleAmp: 0.35 + Math.random() * 0.85,
        delayMs: nearCenter ? Math.random() * 450 : 200 + Math.random() * 1450,
        slipPhase: Math.random() * Math.PI * 2,
        alpha: 0.65 + Math.random() * 0.35,
      };
    });

    // Soft organic evaporation/melt blooms radiating subtly from center & scattered points
    const blooms: MeltBloom[] = [
      { x: w * 0.5, y: h * 0.5, maxR: Math.max(w, h) * 0.34, delayMs: 0, softness: 0.85 },
      { x: w * 0.44, y: h * 0.48, maxR: Math.max(w, h) * 0.28, delayMs: 180, softness: 0.9 },
      { x: w * 0.56, y: h * 0.53, maxR: Math.max(w, h) * 0.26, delayMs: 300, softness: 0.9 },
      { x: w * 0.35, y: h * 0.38, maxR: Math.max(w, h) * 0.24, delayMs: 650, softness: 0.92 },
      { x: w * 0.66, y: h * 0.42, maxR: Math.max(w, h) * 0.25, delayMs: 800, softness: 0.92 },
      { x: w * 0.48, y: h * 0.72, maxR: Math.max(w, h) * 0.28, delayMs: 950, softness: 0.92 },
    ];

    const totalDuration = 4300;
    const startTime = performance.now();
    let lastTime = startTime;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const progress = Math.min(1, elapsed / totalDuration);

      // Clear droplet specular layer each frame
      dCtx.clearRect(0, 0, w, h);

      // Smoothly relax backdrop blur on the frosted glass div
      if (blurLayerRef.current) {
        const blurPx = Math.max(0, 14 * Math.pow(1 - progress, 1.35));
        blurLayerRef.current.style.backdropFilter = `blur(${blurPx.toFixed(2)}px)`;
        (blurLayerRef.current.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter = `blur(${blurPx.toFixed(2)}px)`;
      }

      // 1. Softly dissolve warm condensation bloom patches out of the fog canvas
      fCtx.save();
      fCtx.globalCompositeOperation = 'destination-out';

      for (const bloom of blooms) {
        if (elapsed < bloom.delayMs) continue;
        const localP = Math.min(1, (elapsed - bloom.delayMs) / (totalDuration - bloom.delayMs));
        const eased = 1 - Math.pow(1 - localP, 2.2);
        const r = Math.max(4, bloom.maxR * eased);
        const meltAlpha = 0.025 + localP * 0.045;
        const g = fCtx.createRadialGradient(bloom.x, bloom.y, r * 0.08, bloom.x, bloom.y, r);
        g.addColorStop(0, `rgba(0, 0, 0, ${meltAlpha})`);
        g.addColorStop(0.65, `rgba(0, 0, 0, ${meltAlpha * 0.55})`);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        fCtx.fillStyle = g;
        fCtx.beginPath();
        fCtx.arc(bloom.x, bloom.y, r, 0, Math.PI * 2);
        fCtx.fill();
      }

      // 2. Simulate meandering stick-slip sweat drops carving clear trails
      for (const drop of drops) {
        if (elapsed < drop.delayMs) continue;
        if (drop.y > h + 30) continue;

        // Natural stick-slip hesitation + gentle downward acceleration
        drop.slipPhase += dt * (2.5 + drop.radius * 0.4);
        const stickSlip = 0.55 + 0.45 * Math.sin(drop.slipPhase);
        drop.vy = Math.min(drop.baseVy * 1.9, drop.vy + dt * 22);
        const stepY = drop.vy * stickSlip * dt;

        // Organic meandering horizontal path
        drop.wobblePhase += stepY * drop.wobbleFreq;
        const stepX =
          (Math.sin(drop.wobblePhase) * 0.7 + Math.cos(drop.wobblePhase * 0.43) * 0.3) *
          drop.wobbleAmp;

        drop.x += stepX;
        drop.y += stepY;

        // Carve feathered condensation-free trail in fog canvas
        const trailR = drop.radius * 2.35;
        const trailGrad = fCtx.createRadialGradient(
          drop.x,
          drop.y,
          drop.radius * 0.25,
          drop.x,
          drop.y,
          trailR
        );
        trailGrad.addColorStop(0, 'rgba(0, 0, 0, 0.92)');
        trailGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.48)');
        trailGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        fCtx.fillStyle = trailGrad;
        fCtx.beginPath();
        fCtx.arc(drop.x, drop.y, trailR, 0, Math.PI * 2);
        fCtx.fill();

        // Draw realistic delicate water droplet bead on the glass overlay
        const fadeOut = progress > 0.75 ? Math.max(0, 1 - (progress - 0.75) / 0.25) : 1;
        const dAlpha = drop.alpha * fadeOut;
        if (dAlpha > 0.02) {
          dCtx.save();
          dCtx.translate(drop.x, drop.y);

          // Slightly elongated natural teardrop
          dCtx.scale(0.88, 1.18);

          // Subtle lower meniscus shadow
          dCtx.fillStyle = isDark
            ? `rgba(0, 0, 0, ${0.28 * dAlpha})`
            : `rgba(15, 23, 42, ${0.14 * dAlpha})`;
          dCtx.beginPath();
          dCtx.arc(0, 1.4, drop.radius, 0, Math.PI * 2);
          dCtx.fill();

          // Soft translucent bead edge
          const rimGrad = dCtx.createRadialGradient(
            -drop.radius * 0.3,
            -drop.radius * 0.35,
            drop.radius * 0.1,
            0,
            0,
            drop.radius
          );
          rimGrad.addColorStop(0, `rgba(255, 255, 255, ${0.55 * dAlpha})`);
          rimGrad.addColorStop(0.5, `rgba(226, 232, 240, ${0.16 * dAlpha})`);
          rimGrad.addColorStop(1, isDark ? `rgba(148, 163, 184, ${0.28 * dAlpha})` : `rgba(100, 116, 139, ${0.2 * dAlpha})`);

          dCtx.fillStyle = rimGrad;
          dCtx.beginPath();
          dCtx.arc(0, 0, drop.radius, 0, Math.PI * 2);
          dCtx.fill();

          // Tiny crisp upper-left water glint
          dCtx.fillStyle = `rgba(255, 255, 255, ${0.75 * dAlpha})`;
          dCtx.beginPath();
          dCtx.arc(-drop.radius * 0.32, -drop.radius * 0.34, Math.max(0.8, drop.radius * 0.22), 0, Math.PI * 2);
          dCtx.fill();

          dCtx.restore();
        }
      }

      // 3. Gradual global ambient evaporation during second half so no patchy residue remains
      if (progress > 0.35) {
        const evapP = (progress - 0.35) / 0.65;
        fCtx.fillStyle = `rgba(0, 0, 0, ${(0.012 + evapP * 0.065).toFixed(4)})`;
        fCtx.fillRect(0, 0, w, h);
      }

      fCtx.restore();

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setMeltState('cleared');
        sound.playFanfare();
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <div
      id="page-fog-overlay"
      aria-hidden={meltState !== 'foggy'}
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden select-none"
    >
      {/* Frosted Glass Blur Layer (Relaxes organically during melt) */}
      <div
        ref={blurLayerRef}
        className="absolute inset-0 backdrop-blur-[14px]"
      />

      {/* Organic Procedural Fog Canvas (Carved cleanly by meandering sweat drops) */}
      <canvas
        ref={fogCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Delicate Glistening Droplets Overlay Canvas */}
      <canvas
        ref={dropCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Centered Viewport-Sticky Paintbrush Button */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
        <button
          type="button"
          onClick={handleMeltFog}
          aria-label="Clear fog with paintbrush"
          title="Clear fog"
          className={`pointer-events-auto group relative flex items-center justify-center w-14 h-14 rounded-full bg-white/80 dark:bg-neutral-900/80 text-neutral-800 dark:text-neutral-100 border border-neutral-300/80 dark:border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.12)] backdrop-blur-xl cursor-pointer transition-all duration-700 hover:scale-110 active:scale-95 ${
            meltState === 'melting'
              ? 'opacity-0 scale-75 pointer-events-none'
              : 'opacity-100 scale-100'
          }`}
        >
          <Paintbrush className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-12" />
        </button>
      </div>
    </div>
  );
};
