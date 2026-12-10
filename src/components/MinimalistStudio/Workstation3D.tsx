import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createSoftShadowTexture, createStudioRenderer } from './threeStudioHelpers';
import { sound } from '../../utils/soundEngine';

interface ProjectScreenSpec {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  accent: string;
  lines: string[];
  metric: string;
}

const PROJECT_SCREENS: ProjectScreenSpec[] = [
  {
    id: 'recon',
    label: 'Reconciliation',
    title: 'Reconciliation Platform',
    subtitle: 'Techrover Solutions • System of Record',
    accent: '#10b981',
    lines: [
      '$ audit-engine --mode=dual-ledger --db=postgresql',
      '✓ Ingested bank clearing feeds & internal ledger',
      '✓ Atomic lock validation rules applied',
      '✓ Audit cycle cut: 3–4 mo Excel → 20–30 mins',
    ],
    metric: '-99% Verification Time',
  },
  {
    id: 'profiliio',
    label: 'Profiliio',
    title: 'Profiliio GenAI Engine',
    subtitle: 'Production App • Groq API + AWS CI/CD',
    accent: '#a855f7',
    lines: [
      '$ groq-lpu extract --schema=ats-resume.json',
      '✓ Parsed experience against target job description',
      '✓ Structured JSON validated (zero hallucination)',
      '✓ Dual template sync & PDF export ready',
    ],
    metric: 'Sub-Second Groq LPU',
  },
  {
    id: 'sanchaya',
    label: 'Sanchaya',
    title: 'Sanchaya WebRTC Pipe',
    subtitle: 'Distributed Systems • P2P Transfer',
    accent: '#06b6d4',
    lines: [
      '$ sanchaya-node --signaling=socketio --ice=stun',
      '✓ SDP handshake bridged & DTLS tunnel open',
      '✓ Chunked SCTP stream w/ backpressure guard',
      '✓ Payload routed browser-to-browser directly',
    ],
    metric: '$0 Server Storage Cost',
  },
  {
    id: 'parking',
    label: 'Parking Ops',
    title: 'Smart Parking System',
    subtitle: 'Techrover Solutions • 16 Properties',
    accent: '#f59e0b',
    lines: [
      '$ fleet-sync --tenants=16 --transport=socketio',
      '✓ Online reservation & digital QR gate active',
      '✓ Cashless payment checkouts verified',
      '✓ Live multi-property slot telemetry synced',
    ],
    metric: '~70% Manpower Cut',
  },
];

function drawScreenTexture(canvas: HTMLCanvasElement, spec: ProjectScreenSpec) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  // Deep crisp obsidian OLED screen background
  ctx.fillStyle = '#0b0d12';
  ctx.fillRect(0, 0, w, h);

  // Top subtle accent gradient glow
  const glow = ctx.createRadialGradient(w * 0.25, h * 0.15, 20, w * 0.25, h * 0.15, w * 0.7);
  glow.addColorStop(0, `${spec.accent}24`);
  glow.addColorStop(1, 'rgba(11, 13, 18, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Header window bar
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  ctx.fillRect(0, 0, w, 64);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 64);
  ctx.lineTo(w, 64);
  ctx.stroke();

  // Header title & metric pill
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 26px "JetBrains Mono", monospace';
  ctx.fillText(spec.title, 44, 42);

  ctx.fillStyle = spec.accent;
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  const metricW = ctx.measureText(spec.metric).width;
  ctx.fillText(spec.metric, w - metricW - 44, 40);

  // Subtitle
  ctx.fillStyle = '#94a3b8';
  ctx.font = '18px "JetBrains Mono", monospace';
  ctx.fillText(spec.subtitle, 44, 110);

  // Terminal Panel Card
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(44, 144, w - 88, h - 196, 18);
  ctx.fill();
  ctx.stroke();

  // Terminal lines
  let y = 212;
  spec.lines.forEach((line, idx) => {
    ctx.fillStyle = idx === 0 ? '#e2e8f0' : spec.accent;
    ctx.font = idx === 0 ? 'bold 22px "JetBrains Mono", monospace' : '21px "JetBrains Mono", monospace';
    ctx.fillText(line, 74, y);
    y += 66;
  });
}

export const Workstation3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const screenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const screenTexRef = useRef<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    const canvas = screenCanvasRef.current;
    const tex = screenTexRef.current;
    if (canvas && tex) {
      drawScreenTexture(canvas, PROJECT_SCREENS[selectedIdx]);
      tex.needsUpdate = true;
    }
  }, [selectedIdx]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { scene, camera, renderer, dispose } = createStudioRenderer(container, 32);
    camera.position.set(2.5, 2.05, 4.1);

    // 3-Point Studio Lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x334155, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 6, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x94a3b8, 1.0);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    // Machined Anodized Aluminum Materials
    const aluminumMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.88,
      roughness: 0.24,
    });

    const keycapMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      metalness: 0.25,
      roughness: 0.55,
    });

    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      metalness: 0.35,
      roughness: 0.2,
    });

    // Dynamic OLED Canvas Screen
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 1024;
    screenCanvas.height = 640;
    screenCanvasRef.current = screenCanvas;
    drawScreenTexture(screenCanvas, PROJECT_SCREENS[0]);

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenTexture.anisotropy = 8;
    screenTexRef.current = screenTexture;

    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTexture,
      emissiveMap: screenTexture,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.72,
      roughness: 0.14,
      metalness: 0.05,
    });

    const laptop = new THREE.Group();
    scene.add(laptop);

    // 1. Machined Base Deck
    const baseDeck = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, 1.92), aluminumMat);
    baseDeck.position.y = -0.35;
    baseDeck.castShadow = true;
    baseDeck.receiveShadow = true;
    laptop.add(baseDeck);

    // Subtle rubber feet
    const footGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.025, 16);
    const feetCoords: [number, number][] = [
      [-1.18, -0.78],
      [1.18, -0.78],
      [-1.18, 0.78],
      [1.18, 0.78],
    ];
    feetCoords.forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(footGeo, keycapMat);
      foot.position.set(fx, -0.4, fz);
      laptop.add(foot);
    });

    // Recessed Keyboard Well + Grid of Machined Keys
    const keyWell = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.015, 0.85), keycapMat);
    keyWell.position.set(0, -0.308, -0.34);
    laptop.add(keyWell);

    const keyGeo = new THREE.BoxGeometry(0.145, 0.02, 0.135);
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 13; c++) {
        const key = new THREE.Mesh(keyGeo, bezelMat);
        key.position.set(-1.05 + c * 0.175, -0.298, -0.68 + r * 0.168);
        laptop.add(key);
      }
    }

    // Trackpad
    const trackpad = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.012, 0.58),
      new THREE.MeshStandardMaterial({ color: 0xa1a1aa, metalness: 0.75, roughness: 0.2 })
    );
    trackpad.position.set(0, -0.308, 0.48);
    laptop.add(trackpad);

    // 2. Hinged Display Lid Assembly
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, -0.31, -0.94);
    lidPivot.rotation.x = -0.32; // Open comfortable ergonomic angle (~108 deg)
    laptop.add(lidPivot);

    const lidBack = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.82, 0.055), aluminumMat);
    lidBack.position.set(0, 0.91, -0.028);
    lidBack.castShadow = true;
    lidPivot.add(lidBack);

    const lidBezel = new THREE.Mesh(new THREE.BoxGeometry(2.74, 1.76, 0.014), bezelMat);
    lidBezel.position.set(0, 0.91, 0.004);
    lidPivot.add(lidBezel);

    const displayPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.62), screenMat);
    displayPlane.position.set(0, 0.92, 0.013);
    lidPivot.add(displayPlane);

    // Soft Ground Contact Shadow
    const shadowTex = createSoftShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.44;
    scene.add(shadowPlane);

    const syncTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      aluminumMat.color.setHex(isDark ? 0x52525b : 0xe4e4e7);
      hemi.intensity = isDark ? 0.75 : 1.05;
    };
    syncTheme();

    const themeObs = new MutationObserver(syncTheme);
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.target.set(0, 0.35, -0.1);
    controls.minPolarAngle = Math.PI / 5;
    controls.maxPolarAngle = Math.PI / 2.05;

    const onResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        laptop.rotation.y = Math.sin(t * 0.35) * 0.16;
      }
      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      themeObs.disconnect();
      controls.dispose();
      shadowTex.dispose();
      screenTexture.dispose();
      dispose();
    };
  }, []);

  return (
    <div className="w-full rounded-3xl bg-gradient-to-br from-neutral-100/90 via-white/85 to-neutral-200/70 dark:from-[#121318] dark:via-[#0E1014] dark:to-[#0A0C0F] border border-neutral-200/80 dark:border-white/[0.08] shadow-sm overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Interactive 3D Workstation Canvas */}
        <div className="lg:col-span-7 relative h-[300px] sm:h-[360px]">
          <div
            ref={mountRef}
            className="w-full h-full cursor-grab active:cursor-grabbing"
            aria-label="Interactive 3D workstation displaying Priyansh's production systems — drag to orbit"
          />
          <span className="pointer-events-none bottom-3 left-4 absolute text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            3D Production Workstation • Drag to orbit
          </span>
        </div>

        {/* Interactive Screen Switcher + Architecture Summary */}
        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-neutral-200/70 dark:border-white/[0.07] space-y-5 text-left">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 block mb-2">
              Inspect System on 3D Display
            </span>
            <div className="flex flex-wrap gap-2">
              {PROJECT_SCREENS.map((proj, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => {
                      sound.playPop(540 + idx * 30, 0.04);
                      setSelectedIdx(idx);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                      active
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                        : 'bg-neutral-200/70 dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {proj.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-neutral-200/70 dark:border-white/[0.06]">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                {PROJECT_SCREENS[selectedIdx].title}
              </h3>
              <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                {PROJECT_SCREENS[selectedIdx].metric}
              </span>
            </div>
            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              {PROJECT_SCREENS[selectedIdx].subtitle}
            </p>
            <ul className="space-y-1 pt-2 text-xs text-neutral-600 dark:text-neutral-300 font-mono">
              {PROJECT_SCREENS[selectedIdx].lines.slice(1).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
