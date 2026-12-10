import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface SculptureShaderParams {
  noiseScale: number;
  ridgeFreq: number;
  viscosity: number;
  rimTint: [number, number, number];
}

interface ObsidianGelSculptureProps {
  shaderParams: SculptureShaderParams;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uNoiseScale;
  uniform float uRidgeFreq;
  uniform float uViscosity;
  uniform vec3 uHoverPoint;
  uniform float uHoverStrength;
  uniform vec2 uPointerVel;
  uniform vec3 uRippleOrigin;
  uniform float uRippleTime;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vElevation;
  varying float vRipple;

  // 3D Simplex Noise (Ashima Arts)
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float evalDisplacement(vec3 pos, out float rippleOut) {
    float t = uTime * 0.28;
    // Macro organic fluid lobes
    float n1 = snoise(pos * uNoiseScale * 0.72 + vec3(t * 0.6, -t * 0.4, t * 0.5));
    float n2 = snoise(pos * uNoiseScale * 1.45 + vec3(-t * 0.5, t * 0.7, -t * 0.3)) * 0.45;
    float baseWave = n1 * 0.24 + n2 * 0.11;

    // Fine topographic contour ridges
    float contour = sin((pos.y * 1.3 + baseWave * 2.8) * uRidgeFreq * 0.35) * 0.016;
    float microRidge = sin((n1 * 3.5 + n2 * 2.0) * uRidgeFreq * 0.28) * 0.010;

    // Viscous cursor proximity pull & shear
    float distToHover = distance(pos, uHoverPoint);
    float hoverFalloff = exp(-distToHover * distToHover * (1.8 / max(uViscosity, 0.3)));
    float hoverWave = sin(distToHover * 9.0 - uTime * 5.0) * 0.045 * hoverFalloff;
    float hoverPull = hoverFalloff * 0.22 * uHoverStrength + hoverWave * uHoverStrength;

    // Click ripple propagation
    float distToRipple = distance(pos, uRippleOrigin);
    float rippleRadius = uRippleTime * 2.6;
    float rippleBand = exp(-pow((distToRipple - rippleRadius) * 3.2, 2.0));
    float rippleDecay = exp(-uRippleTime * 1.6);
    float ripple = sin((distToRipple - rippleRadius) * 14.0) * 0.09 * rippleBand * rippleDecay;
    rippleOut = rippleBand * rippleDecay;

    return baseWave + contour + microRidge + hoverPull + ripple;
  }

  vec3 displacePoint(vec3 p, out float elev, out float rip) {
    elev = evalDisplacement(p, rip);
    vec3 n = normalize(p);
    // Subtle viscous tangential drag from pointer velocity
    vec3 dragOffset = vec3(uPointerVel.x, uPointerVel.y, 0.0) * 0.14 * (1.0 - smoothstep(0.0, 2.0, distance(p, uHoverPoint)));
    return p + n * elev + dragOffset;
  }

  void main() {
    vec3 pos = position;
    float elev = 0.0;
    float rip = 0.0;
    vec3 displaced = displacePoint(pos, elev, rip);

    // Finite-difference tangent space normal for silky liquid speculars
    vec3 n = normalize(pos);
    vec3 up = abs(n.y) < 0.999 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(up, n));
    vec3 bitangent = normalize(cross(n, tangent));

    float eps = 0.018;
    float e1, r1, e2, r2;
    vec3 p1 = displacePoint(normalize(pos + tangent * eps) * length(pos), e1, r1);
    vec3 p2 = displacePoint(normalize(pos + bitangent * eps) * length(pos), e2, r2);

    vec3 computedNormal = normalize(cross(p1 - displaced, p2 - displaced));

    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * computedNormal);
    vViewDir = normalize(cameraPosition - worldPosition.xyz);
    vElevation = elev;
    vRipple = rip;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uRimTint;
  uniform float uRidgeFreq;
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vElevation;
  varying float vRipple;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);

    // Studio 3-point lighting for dark obsidian gel
    vec3 keyLightDir = normalize(vec3(2.8, 3.6, 3.2));
    vec3 fillLightDir = normalize(vec3(-3.5, -1.2, 2.0));
    vec3 rimLightDir = normalize(vec3(-1.5, 2.2, -3.5));

    float NdotLKey = max(dot(N, keyLightDir), 0.0);
    float NdotLFill = max(dot(N, fillLightDir), 0.0);

    // Half-vectors for crisp liquid specular highlights
    vec3 HKey = normalize(keyLightDir + V);
    vec3 HFill = normalize(fillLightDir + V);
    vec3 HRim = normalize(rimLightDir + V);

    float specKey = pow(max(dot(N, HKey), 0.0), 72.0) * 0.85;
    float specBroad = pow(max(dot(N, HKey), 0.0), 16.0) * 0.18;
    float specFill = pow(max(dot(N, HFill), 0.0), 36.0) * 0.25;
    float specRim = pow(max(dot(N, HRim), 0.0), 28.0) * 0.35;

    // Fresnel edge glow
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

    // Fine topographic contour lines etched along elevation bands
    float contourPhase = fract((vWorldPos.y * 0.85 + vElevation * 3.8) * (uRidgeFreq * 0.22));
    float contourLine = smoothstep(0.06, 0.0, abs(contourPhase - 0.5)) * 0.22;

    // Obsidian base color
    vec3 baseObsidian = vec3(0.038, 0.041, 0.048);
    vec3 midCharcoal = vec3(0.11, 0.12, 0.14);

    vec3 color = mix(baseObsidian, midCharcoal, NdotLKey * 0.65 + NdotLFill * 0.25);

    // Add soft white/silver studio speculars
    color += vec3(0.95, 0.97, 1.0) * (specKey + specBroad);
    color += vec3(0.65, 0.72, 0.78) * specFill;

    // Subtle topographic ridge sheen
    color += vec3(0.75, 0.8, 0.85) * contourLine * (0.35 + fresnel * 0.85);

    // Tinted Fresnel rim lighting (teal -> olive -> burnt orange)
    vec3 rimColor = mix(vec3(0.75, 0.82, 0.88), uRimTint * 1.45, 0.68);
    color += rimColor * fresnel * 0.78;
    color += uRimTint * specRim * 0.65;

    // Subtle highlight on active click ripple
    color += uRimTint * vRipple * 0.35;

    // Tone mapping & gamma-friendly contrast
    color = color / (color + vec3(0.85));
    color = pow(color, vec3(0.92));

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const ObsidianGelSculpture: React.FC<ObsidianGelSculptureProps> = ({ shaderParams }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetParamsRef = useRef<SculptureShaderParams>(shaderParams);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    targetParamsRef.current = shaderParams;
  }, [shaderParams]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const getContainerSize = () => ({
      width: container.clientWidth || window.innerWidth || 1,
      height: container.clientHeight || window.innerHeight || 1,
    });

    const { width, height } = getContainerSize();
    const domElem = renderer.domElement;
    domElem.style.width = '100%';
    domElem.style.height = '100%';
    domElem.style.display = 'block';
    domElem.style.touchAction = 'pan-y';

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(domElem);

    const FOV_DEG = 40;
    const HALF_FOV_TAN = Math.tan((FOV_DEG * Math.PI) / 360);
    const BOUND_RADIUS = 2.02;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV_DEG, width / height, 0.1, 100);

    // High-subdivision icosahedron for smooth, pole-free organic gel
    const geometry = new THREE.IcosahedronGeometry(1.58, 84);

    const uniforms = {
      uTime: { value: 0 },
      uNoiseScale: { value: targetParamsRef.current.noiseScale },
      uRidgeFreq: { value: targetParamsRef.current.ridgeFreq },
      uViscosity: { value: targetParamsRef.current.viscosity },
      uHoverPoint: { value: new THREE.Vector3(0, 0, 1.58) },
      uHoverStrength: { value: 0 },
      uPointerVel: { value: new THREE.Vector2(0, 0) },
      uRippleOrigin: { value: new THREE.Vector3(0, 0, 1.58) },
      uRippleTime: { value: 10.0 },
      uRimTint: { value: new THREE.Color(...targetParamsRef.current.rimTint) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Invisible hit sphere for smooth raycasting
    const hitSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.78, 32, 32),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    scene.add(hitSphere);

    const updateLayout = (w: number, h: number) => {
      if (w <= 0 || h <= 0) return;
      const aspect = Math.max(w / h, 0.25);
      const vw = window.innerWidth;
      const offsetX = vw >= 1280 ? (vw < 1440 ? -0.22 : -0.28) : 0;

      const minZForHeight = BOUND_RADIUS / HALF_FOV_TAN;
      const minZForWidth = (BOUND_RADIUS + Math.abs(offsetX)) / (HALF_FOV_TAN * aspect);

      camera.aspect = aspect;
      camera.position.set(0, 0, Math.max(5.55, minZForHeight, minZForWidth));
      camera.updateProjectionMatrix();

      mesh.position.x = offsetX;
      hitSphere.position.copy(mesh.position);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
    };

    updateLayout(width, height);

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(0, 0);
    const prevPointerNDC = new THREE.Vector2(0, 0);
    const targetHoverPoint = new THREE.Vector3(0, 0, 1.58);
    let targetHoverStrength = 0;

    // Click-and-drag inertia state
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let rotVelX = 0.0012;
    let rotVelY = 0.0028;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObject(hitSphere);
      if (hits.length > 0) {
        const localPt = mesh.worldToLocal(hits[0].point.clone());
        targetHoverPoint.copy(localPt);
        targetHoverStrength = 1.0;
      } else {
        targetHoverStrength = 0.25;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        rotVelY += dx * 0.00085;
        rotVelX += dy * 0.00085;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      updatePointer(e.clientX, e.clientY);

      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObject(hitSphere);
      if (hits.length > 0) {
        const localPt = mesh.worldToLocal(hits[0].point.clone());
        uniforms.uRippleOrigin.value.copy(localPt);
        uniforms.uRippleTime.value = 0.0;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      isDragging = false;
      targetHoverStrength = 0.0;
    };

    domElem.addEventListener('pointermove', onPointerMove);
    domElem.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    domElem.addEventListener('pointerleave', onPointerLeave);

    const handleResize = () => {
      if (!container) return;
      const { width: w, height: h } = getContainerSize();
      updateLayout(w, h);
    };
    window.addEventListener('resize', handleResize);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;
            const { width: w, height: h } = entry.contentRect;
            if (w > 0 && h > 0) {
              updateLayout(w, h);
            }
          })
        : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);

      uniforms.uTime.value += dt;
      uniforms.uRippleTime.value += dt;

      const target = targetParamsRef.current;
      uniforms.uNoiseScale.value += (target.noiseScale - uniforms.uNoiseScale.value) * 0.04;
      uniforms.uRidgeFreq.value += (target.ridgeFreq - uniforms.uRidgeFreq.value) * 0.04;
      uniforms.uViscosity.value += (target.viscosity - uniforms.uViscosity.value) * 0.04;
      uniforms.uRimTint.value.lerp(new THREE.Color(...target.rimTint), 0.04);

      uniforms.uHoverPoint.value.lerp(targetHoverPoint, 0.09);
      uniforms.uHoverStrength.value += (targetHoverStrength - uniforms.uHoverStrength.value) * 0.08;

      const velX = (pointerNDC.x - prevPointerNDC.x) * 8.0;
      const velY = (pointerNDC.y - prevPointerNDC.y) * 8.0;
      uniforms.uPointerVel.value.lerp(new THREE.Vector2(velX, velY), 0.14);
      prevPointerNDC.copy(pointerNDC);

      mesh.rotation.y += rotVelY;
      mesh.rotation.x += rotVelX;
      rotVelY = rotVelY * 0.94 + 0.0022 * 0.06;
      rotVelX = rotVelX * 0.94 + Math.sin(uniforms.uTime.value * 0.35) * 0.0004 * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointerup', onPointerUp);
      domElem.removeEventListener('pointermove', onPointerMove);
      domElem.removeEventListener('pointerdown', onPointerDown);
      domElem.removeEventListener('pointerleave', onPointerLeave);
      geometry.dispose();
      material.dispose();
      hitSphere.geometry.dispose();
      (hitSphere.material as THREE.Material).dispose();
      renderer.dispose();
      if (domElem.parentNode === container) {
        container.removeChild(domElem);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-[min(56vw,42dvh,18rem)] aspect-square rounded-full bg-gradient-to-br from-[#23262B] via-[#141414] to-[#0B0C0D] border border-black/15 shadow-[0_0_80px_rgba(56,142,156,0.2)]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D obsidian fluid sculpture"
    />
  );
};

export default ObsidianGelSculpture;
