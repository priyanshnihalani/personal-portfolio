import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createSoftShadowTexture, createStudioRenderer } from './threeStudioHelpers';
import { sound } from '../../utils/soundEngine';

interface StackLayerSpec {
  id: number;
  code: string;
  title: string;
  stack: string;
  impact: string;
  accentHex: number;
  dotColor: string;
}

const STACK_LAYERS: StackLayerSpec[] = [
  {
    id: 3,
    code: 'L4',
    title: 'Client & P2P Edge',
    stack: 'React • TypeScript • WebRTC',
    impact: 'Direct browser DataChannels with $0 server storage cost',
    accentHex: 0x06b6d4,
    dotColor: 'bg-cyan-500',
  },
  {
    id: 2,
    code: 'L3',
    title: 'Applied AI Pipeline',
    stack: 'Groq LPU • Llama 3 • JSON Schema',
    impact: 'Sub-second structured extraction without hallucination',
    accentHex: 0xa855f7,
    dotColor: 'bg-purple-500',
  },
  {
    id: 1,
    code: 'L2',
    title: 'Real-Time & Queues',
    stack: 'Node.js • Express • Socket.IO • Redis',
    impact: 'Live telemetry across 16 properties & async workers',
    accentHex: 0xf59e0b,
    dotColor: 'bg-amber-500',
  },
  {
    id: 0,
    code: 'L1',
    title: 'System of Record',
    stack: 'PostgreSQL • Prisma • Atomic Locks',
    impact: 'Cuts 3–4 mo Excel audits down to 20–30 min batches',
    accentHex: 0x10b981,
    dotColor: 'bg-emerald-500',
  },
];

function makeRoundedSlabGeometry(w: number, h: number, d: number, r: number): THREE.ExtrudeGeometry {
  const hw = w / 2 - r;
  const hd = d / 2 - r;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -d / 2);
  shape.lineTo(hw, -d / 2);
  shape.quadraticCurveTo(w / 2, -d / 2, w / 2, -hd);
  shape.lineTo(w / 2, hd);
  shape.quadraticCurveTo(w / 2, d / 2, hw, d / 2);
  shape.lineTo(-hw, d / 2);
  shape.quadraticCurveTo(-w / 2, d / 2, -w / 2, hd);
  shape.lineTo(-w / 2, -hd);
  shape.quadraticCurveTo(-w / 2, -d / 2, -hw, -d / 2);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  geo.rotateX(Math.PI / 2);
  geo.center();
  return geo;
}

export const Architecture3DStack: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0); // 0 = L4 top visually, maps to STACK_LAYERS[activeIndex]
  const activeIdRef = useRef<number>(STACK_LAYERS[0].id);

  useEffect(() => {
    activeIdRef.current = STACK_LAYERS[activeIndex].id;
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { scene, camera, renderer, dispose } = createStudioRenderer(container, 34);
    camera.position.set(4.1, 3.05, 4.4);

    // 3-Point Studio Lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x334155, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(5, 7, 4);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x94a3b8, 1.1);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const stackGroup = new THREE.Group();
    scene.add(stackGroup);

    const slabGeo = makeRoundedSlabGeometry(2.35, 0.2, 1.75, 0.16);
    const frameGeo = makeRoundedSlabGeometry(2.42, 0.06, 1.82, 0.18);

    interface SlabEntry {
      id: number;
      group: THREE.Group;
      baseY: number;
      bodyMat: THREE.MeshPhysicalMaterial;
      stripMat: THREE.MeshStandardMaterial;
      accentHex: number;
    }

    const slabs: SlabEntry[] = [];
    const sortedByBottom = [...STACK_LAYERS].sort((a, b) => a.id - b.id);

    sortedByBottom.forEach((spec, idx) => {
      const layerGroup = new THREE.Group();
      const baseY = (idx - 1.5) * 0.62;
      layerGroup.position.y = baseY;

      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: 0xf4f4f5,
        metalness: 0.15,
        roughness: 0.18,
        clearcoat: 0.85,
        clearcoatRoughness: 0.1,
      });

      const chassisMat = new THREE.MeshStandardMaterial({
        color: 0x27272a,
        metalness: 0.85,
        roughness: 0.25,
      });

      const stripMat = new THREE.MeshStandardMaterial({
        color: spec.accentHex,
        emissive: spec.accentHex,
        emissiveIntensity: 0.3,
        roughness: 0.25,
        metalness: 0.4,
      });

      const slabMesh = new THREE.Mesh(slabGeo, bodyMat);
      slabMesh.castShadow = true;
      slabMesh.receiveShadow = true;
      slabMesh.userData.layerId = spec.id;

      const chassisMesh = new THREE.Mesh(frameGeo, chassisMat);
      chassisMesh.position.y = -0.06;
      chassisMesh.userData.layerId = spec.id;

      // Front status accent bar on each blade
      const stripMesh = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 0.04), stripMat);
      stripMesh.position.set(-0.65, 0.02, 0.91);

      // Precision vertical corner bus pins connecting layers
      const pinGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.28, 12);
      const pinPositions: [number, number][] = [
        [-0.98, -0.7],
        [0.98, -0.7],
        [-0.98, 0.7],
        [0.98, 0.7],
      ];
      pinPositions.forEach(([px, pz]) => {
        const pin = new THREE.Mesh(pinGeo, chassisMat);
        pin.position.set(px, -0.18, pz);
        layerGroup.add(pin);
      });

      layerGroup.add(slabMesh, chassisMesh, stripMesh);
      stackGroup.add(layerGroup);

      slabs.push({
        id: spec.id,
        group: layerGroup,
        baseY,
        bodyMat,
        stripMat,
        accentHex: spec.accentHex,
      });
    });

    // Vertical Data Conduit Pulse rising through the 4 architectural tiers
    const busGeo = new THREE.CylinderGeometry(0.022, 0.022, 2.35, 16);
    const busMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.4,
    });
    const busMesh = new THREE.Mesh(busGeo, busMat);
    busMesh.position.set(0.72, 0, 0.52);
    stackGroup.add(busMesh);

    const pulseSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x34d399,
        emissiveIntensity: 1.5,
      })
    );
    pulseSphere.position.set(0.72, -1, 0.52);
    stackGroup.add(pulseSphere);

    // Soft Ground Contact Shadow
    const shadowTex = createSoftShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.42;
    scene.add(shadowPlane);

    const syncTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      for (const s of slabs) {
        s.bodyMat.color.setHex(isDark ? 0x1f2229 : 0xfafafa);
      }
      hemi.intensity = isDark ? 0.7 : 1.05;
    };
    syncTheme();

    const themeObs = new MutationObserver(syncTheme);
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // Raycaster to click 3D layer directly
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (moved > 6) return; // Ignore drag orbits
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(stackGroup.children, true);
      for (const hit of hits) {
        const lid = hit.object.userData?.layerId;
        if (typeof lid === 'number') {
          const idx = STACK_LAYERS.findIndex((l) => l.id === lid);
          if (idx !== -1) {
            sound.playPop(540 + lid * 40, 0.04);
            setActiveIndex(idx);
          }
          break;
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI / 5;
    controls.maxPolarAngle = Math.PI / 2.15;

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
      const selectedId = activeIdRef.current;

      for (const s of slabs) {
        const isSelected = s.id === selectedId;
        const targetZ = isSelected ? 0.34 : 0;
        const targetY = s.baseY + (isSelected ? 0.06 : 0);
        s.group.position.z += (targetZ - s.group.position.z) * 0.12;
        s.group.position.y += (targetY - s.group.position.y) * 0.12;
        s.stripMat.emissiveIntensity += ((isSelected ? 1.5 : 0.22) - s.stripMat.emissiveIntensity) * 0.12;
      }

      if (!prefersReducedMotion) {
        stackGroup.rotation.y = Math.sin(t * 0.35) * 0.18;
        // Data packet gliding upward from PostgreSQL L1 to Client L4
        const cycle = (t * 0.55) % 1;
        pulseSphere.position.y = -1.1 + cycle * 2.2;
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
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      shadowTex.dispose();
      dispose();
    };
  }, []);

  const current = STACK_LAYERS[activeIndex];

  return (
    <div className="w-full rounded-3xl bg-white/90 dark:bg-[#111216]/90 border border-neutral-200/90 dark:border-white/[0.08] shadow-sm overflow-hidden flex flex-col">
      {/* 3D Interactive Stack Canvas */}
      <div className="relative h-[220px] sm:h-[245px] bg-gradient-to-br from-neutral-100/90 via-white/80 to-neutral-200/60 dark:from-[#13151B] dark:via-[#0F1015] dark:to-[#0A0B0E]">
        <div
          ref={mountRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D Backend & AI System Stack — click a layer or drag to orbit"
        />
        <span className="pointer-events-none absolute top-3 left-3.5 text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
          3D Architecture Stack • Click Layer
        </span>
      </div>

      {/* Interactive Layer Selector + Real Stack Readout */}
      <div className="p-4 sm:p-5 border-t border-neutral-200/80 dark:border-white/[0.07] space-y-3 bg-white/80 dark:bg-[#111216]/95">
        <div className="grid grid-cols-4 gap-1.5">
          {STACK_LAYERS.map((layer, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  sound.playPop(540 + layer.id * 40, 0.04);
                  setActiveIndex(idx);
                }}
                className={`py-1.5 px-2 rounded-lg text-[10px] font-mono font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  active
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-black shadow-sm'
                    : 'bg-neutral-100 dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${layer.dotColor}`} />
                <span>{layer.code}</span>
              </button>
            );
          })}
        </div>

        <div className="text-left space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
              {current.title}
            </span>
            <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 truncate">
              {current.stack}
            </span>
          </div>
          <p className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 leading-snug">
            {current.impact}
          </p>
        </div>
      </div>
    </div>
  );
};
