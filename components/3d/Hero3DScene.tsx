'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useTheme } from '../theme/ThemeContext';

interface Hero3DSceneProps {
  onReady?: () => void;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.48)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.18)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Studio-lit architectural 3D sculpture built with Three.js PBR + RoomEnvironment HDRI.
 * Features a luminous satin-titanium liquid-chrome torus knot (high contrast against obsidian
 * dark mode & anodized charcoal in light mode), an inner glowing refractive emerald prism,
 * precision brushed meridian rings with 60 instanced vernier ticks, and orbiting metal beads.
 */
export default function Hero3DScene({ onReady }: Hero3DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  const materialsRef = useRef<{
    coreMat: THREE.MeshPhysicalMaterial;
    innerPrismMat: THREE.MeshPhysicalMaterial;
    ringPrimaryMat: THREE.MeshStandardMaterial;
    ringSecondaryMat: THREE.MeshStandardMaterial;
    ringAccentMat: THREE.MeshStandardMaterial;
    tickMat: THREE.MeshStandardMaterial;
    beadMat: THREE.MeshStandardMaterial;
    shadowMat: THREE.MeshBasicMaterial;
    keyLight: THREE.DirectionalLight;
    rimLight: THREE.DirectionalLight;
    fillLight: THREE.PointLight;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    const scene = new THREE.Scene();

    // Closer, commanding studio camera framing with generous ring margin
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.1, isMobile ? 8.5 : 7.45);
    camera.lookAt(0, -0.02, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setHasWebGL(false);
      return;
    }

    // Avoid software rasterizers (e.g., SwiftShader / llvmpipe) that stall the main thread
    const gl = renderer.getContext();
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const rendererStr = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
      if (/swiftshader|llvmpipe|software|mesa offscreen/i.test(rendererStr)) {
        renderer.dispose();
        setHasWebGL(false);
        return;
      }
    }

    THREE.ColorManagement.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.32;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    // Real softbox HDRI reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const isDark = document.documentElement.classList.contains('dark');

    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.y = 0.14;
    scene.add(sculptureGroup);

    // ─── 1. Sculpted Satin-Titanium / Liquid-Chrome Torus Knot ───
    const coreGeo = new THREE.TorusKnotGeometry(
      1.08,
      0.33,
      isMobile ? 84 : 112,
      isMobile ? 18 : 24,
      2,
      3
    );
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x7a8594 : 0x202624,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.42,
      iridescenceIOR: 1.42,
      reflectivity: 1.0,
      envMapIntensity: isDark ? 2.25 : 1.7,
      emissive: isDark ? 0x092419 : 0x03140d,
      emissiveIntensity: 0.35,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    // ─── 2. Inner Suspended Luminous Emerald Prism (Single-Pass Physical) ───
    const innerPrismGeo = new THREE.OctahedronGeometry(0.58, 0);
    const innerPrismMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x5ee09b : 0x059669,
      emissive: isDark ? 0x10b981 : 0x047857,
      emissiveIntensity: isDark ? 0.58 : 0.3,
      metalness: 0.2,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: 0.9,
      envMapIntensity: 2.0,
      flatShading: true,
    });
    const innerPrism = new THREE.Mesh(innerPrismGeo, innerPrismMat);
    sculptureGroup.add(innerPrism);

    // ─── 3. Precision-Machined Brushed Platinum Meridian Ring ───
    const ringsGroup = new THREE.Group();
    sculptureGroup.add(ringsGroup);

    const ringPrimaryGeo = new THREE.TorusGeometry(2.06, 0.018, 12, 96);
    const ringPrimaryMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0xe4e6ee : 0x262622,
      metalness: 0.95,
      roughness: 0.16,
      envMapIntensity: 1.9,
    });
    const ringPrimary = new THREE.Mesh(ringPrimaryGeo, ringPrimaryMat);
    ringPrimary.rotation.set(Math.PI / 3.05, Math.PI / 6.2, 0);
    ringsGroup.add(ringPrimary);

    // Outer architectural counter-ring
    const ringSecondaryGeo = new THREE.TorusGeometry(2.36, 0.011, 10, 96);
    const ringSecondaryMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x7b808f : 0x6b675e,
      metalness: 0.88,
      roughness: 0.24,
      envMapIntensity: 1.5,
    });
    const ringSecondary = new THREE.Mesh(ringSecondaryGeo, ringSecondaryMat);
    ringSecondary.rotation.set(Math.PI / 4.2, -Math.PI / 3.6, Math.PI / 7);
    ringsGroup.add(ringSecondary);

    // ─── 4. Fine Emerald-Anodized Orbital Calibration Ring ───
    const ringAccentGeo = new THREE.TorusGeometry(1.82, 0.0095, 10, 96);
    const ringAccentMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x5ee09b : 0x059669,
      emissive: isDark ? 0x5ee09b : 0x059669,
      emissiveIntensity: isDark ? 0.58 : 0.25,
      metalness: 0.75,
      roughness: 0.16,
    });
    const ringAccent = new THREE.Mesh(ringAccentGeo, ringAccentMat);
    ringAccent.rotation.set(-Math.PI / 2.8, Math.PI / 4.5, Math.PI / 9);
    ringsGroup.add(ringAccent);

    // ─── 5. Instanced Vernier Calibration Marks (1 Draw Call) ───
    const TICK_COUNT = 60;
    const tickGeo = new THREE.BoxGeometry(0.011, 0.068, 0.011);
    const tickMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0xb8bcc8 : 0x4f4c45,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ticksMesh = new THREE.InstancedMesh(tickGeo, tickMat, TICK_COUNT);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < TICK_COUNT; i++) {
      const angle = (i / TICK_COUNT) * Math.PI * 2;
      const radius = 2.06;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle + Math.PI / 2);
      const isMajor = i % 10 === 0;
      dummy.scale.set(isMajor ? 1.5 : 0.9, isMajor ? 1.7 : 0.74, 1);
      dummy.updateMatrix();
      ticksMesh.setMatrixAt(i, dummy.matrix);
    }
    ticksMesh.instanceMatrix.needsUpdate = true;
    ringPrimary.add(ticksMesh);

    // ─── 6. Instanced Metallic Orbiting Micro-Beads (1 Draw Call) ───
    const BEAD_COUNT = isMobile ? 16 : 28;
    const beadGeo = new THREE.OctahedronGeometry(0.032, 0);
    const beadMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x5ee09b : 0x059669,
      emissive: isDark ? 0x10b981 : 0x047857,
      emissiveIntensity: isDark ? 0.3 : 0.1,
      metalness: 0.88,
      roughness: 0.14,
      envMapIntensity: 1.7,
    });
    const beadsMesh = new THREE.InstancedMesh(beadGeo, beadMat, BEAD_COUNT);
    const beadParams: Array<{
      radius: number;
      speed: number;
      phase: number;
      tiltX: number;
      tiltZ: number;
      scale: number;
    }> = [];

    for (let i = 0; i < BEAD_COUNT; i++) {
      const t = i / BEAD_COUNT;
      beadParams.push({
        radius: 1.86 + (i % 4) * 0.19,
        speed: (0.11 + (i % 3) * 0.035) * (i % 2 === 0 ? 1 : -1),
        phase: t * Math.PI * 2 * 2,
        tiltX: (Math.sin(i * 2.1) * Math.PI) / 2.5,
        tiltZ: (Math.cos(i * 1.7) * Math.PI) / 2.5,
        scale: 0.65 + (i % 3) * 0.28,
      });
    }
    sculptureGroup.add(beadsMesh);

    // ─── 7. Grounded Studio Contact Shadow Plane ───
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: isDark ? 0.68 : 0.28,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.08;
    scene.add(shadowPlane);

    // ─── 8. Three-Point Architectural Studio Lighting ───
    const keyLight = new THREE.DirectionalLight(isDark ? 0xffffff : 0xfffaf2, isDark ? 3.4 : 3.0);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(isDark ? 0x5ee09b : 0x059669, isDark ? 3.2 : 1.9);
    rimLight.position.set(-6, -2.5, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(isDark ? 0x5ee09b : 0x10b981, isDark ? 2.4 : 1.2, 11);
    fillLight.position.set(2.4, -1.6, 3.4);
    scene.add(fillLight);

    materialsRef.current = {
      coreMat,
      innerPrismMat,
      ringPrimaryMat,
      ringSecondaryMat,
      ringAccentMat,
      tickMat,
      beadMat,
      shadowMat,
      keyLight,
      rimLight,
      fillLight,
    };

    // ─── Interaction Physics (Spring Inertia) ───
    let pointerX = 0;
    let pointerY = 0;
    let targetRotX = 0.22;
    let targetRotY = -0.35;
    let currentRotX = 0.22;
    let currentRotY = -0.35;

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        velX = dx * 0.0055;
        velY = dy * 0.0055;
        targetRotY += velX;
        targetRotX += velY;
      } else {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = -(e.clientY / window.innerHeight) * 2 + 1;
        pointerX = nx * 0.24;
        pointerY = ny * 0.18;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      velX = 0;
      velY = 0;
      setHasInteracted(true);
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      const mobileNow = width < 768;
      camera.aspect = width / height;
      camera.position.z = mobileNow ? 8.5 : 7.45;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisible = true;
    let isTabVisible = !document.hidden;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const clock = new THREE.Clock();
    const beadDummy = new THREE.Object3D();
    let frameId = 0;

    const updateBeads = (elapsed: number) => {
      for (let i = 0; i < BEAD_COUNT; i++) {
        const p = beadParams[i];
        const a = p.phase + elapsed * p.speed;
        const x = Math.cos(a) * p.radius;
        const y = Math.sin(a) * p.radius * Math.cos(p.tiltX);
        const z = Math.sin(a) * p.radius * Math.sin(p.tiltX) + Math.cos(a) * Math.sin(p.tiltZ) * 0.4;
        beadDummy.position.set(x, y, z);
        beadDummy.rotation.set(a, a * 0.7, 0);
        beadDummy.scale.setScalar(p.scale);
        beadDummy.updateMatrix();
        beadsMesh.setMatrixAt(i, beadDummy.matrix);
      }
      beadsMesh.instanceMatrix.needsUpdate = true;
    };

    // Paint initial studio frame and notify parent wrapper
    updateBeads(0);
    renderer.render(scene, camera);
    onReadyRef.current?.();

    if (!prefersReducedMotion) {
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        if (!isVisible || !isTabVisible) return;

        const elapsed = clock.getElapsedTime();
        const scrollProgress = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
        const hoverFloat = Math.sin(elapsed * 0.9) * 0.055;

        sculptureGroup.position.y = 0.14 + hoverFloat + scrollProgress * 0.42;
        sculptureGroup.scale.setScalar(1 - scrollProgress * 0.12);
        shadowPlane.scale.setScalar(1 - hoverFloat * 0.4 - scrollProgress * 0.25);

        if (!isDragging) {
          targetRotY += velX;
          targetRotX += velY;
          velX *= 0.94;
          velY *= 0.94;
          targetRotY += 0.0022;
        }

        currentRotX += (targetRotX + pointerY + scrollProgress * 0.3 - currentRotX) * 0.06;
        currentRotY += (targetRotY + pointerX + scrollProgress * 0.45 - currentRotY) * 0.06;

        sculptureGroup.rotation.x = currentRotX;
        sculptureGroup.rotation.y = currentRotY;

        coreMesh.rotation.z = elapsed * 0.11;
        innerPrism.rotation.y = -elapsed * 0.34;
        innerPrism.rotation.x = elapsed * 0.18;
        ringPrimary.rotation.z += 0.0024;
        ringSecondary.rotation.z -= 0.0018;
        ringAccent.rotation.z -= 0.0038;

        updateBeads(elapsed);
        renderer.render(scene, camera);
      };

      frameId = requestAnimationFrame(animate);
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);

      coreGeo.dispose();
      coreMat.dispose();
      innerPrismGeo.dispose();
      innerPrismMat.dispose();
      ringPrimaryGeo.dispose();
      ringPrimaryMat.dispose();
      ringSecondaryGeo.dispose();
      ringSecondaryMat.dispose();
      ringAccentGeo.dispose();
      ringAccentMat.dispose();
      tickGeo.dispose();
      tickMat.dispose();
      beadGeo.dispose();
      beadMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats) return;
    const isDark = theme === 'dark';

    mats.coreMat.color.setHex(isDark ? 0x7a8594 : 0x202624);
    mats.coreMat.emissive.setHex(isDark ? 0x092419 : 0x03140d);
    mats.coreMat.envMapIntensity = isDark ? 2.25 : 1.7;
    mats.innerPrismMat.color.setHex(isDark ? 0x5ee09b : 0x059669);
    mats.innerPrismMat.emissive.setHex(isDark ? 0x10b981 : 0x047857);
    mats.innerPrismMat.emissiveIntensity = isDark ? 0.55 : 0.28;
    mats.ringPrimaryMat.color.setHex(isDark ? 0xe4e6ee : 0x262622);
    mats.ringSecondaryMat.color.setHex(isDark ? 0x7b808f : 0x6b675e);
    mats.ringAccentMat.color.setHex(isDark ? 0x5ee09b : 0x059669);
    mats.ringAccentMat.emissive.setHex(isDark ? 0x5ee09b : 0x059669);
    mats.ringAccentMat.emissiveIntensity = isDark ? 0.58 : 0.25;
    mats.tickMat.color.setHex(isDark ? 0xb8bcc8 : 0x4f4c45);
    mats.beadMat.color.setHex(isDark ? 0x5ee09b : 0x059669);
    mats.shadowMat.opacity = isDark ? 0.68 : 0.28;
    mats.keyLight.color.setHex(isDark ? 0xffffff : 0xfffaf2);
    mats.keyLight.intensity = isDark ? 3.4 : 3.0;
    mats.rimLight.color.setHex(isDark ? 0x5ee09b : 0x059669);
    mats.rimLight.intensity = isDark ? 3.2 : 1.9;
    mats.fillLight.color.setHex(isDark ? 0x5ee09b : 0x10b981);
    mats.fillLight.intensity = isDark ? 2.4 : 1.2;
  }, [theme]);

  if (!hasWebGL) return null;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center select-none"
      style={{ touchAction: 'pan-y' }}
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D architectural sculpture"
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {!hasInteracted && (
        <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-3 py-1.5 rounded-lg bg-surface/85 backdrop-blur-md border border-border text-xs font-medium text-text-secondary shadow-[var(--shadow-sm)]">
          Drag to rotate 3D core
        </div>
      )}
    </div>
  );
}
