'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Hero3DSceneCanvas = dynamic(() => import('./Hero3DScene'), {
  ssr: false,
});

/**
 * Zero-JS static architectural 3D artwork rendered immediately on byte 1.
 * Serves as the permanent lightweight visual on mobile (< 768px), reduced-motion,
 * and slow networks, and cross-fades cleanly into the live WebGL sculpture on desktop.
 */
function Hero3DStaticFallback({
  hidden,
  showInitializing,
}: {
  hidden: boolean;
  showInitializing: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500 ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[420px] lg:h-[420px] flex items-center justify-center">
        <svg viewBox="0 0 420 420" fill="none" className="relative z-10 w-full h-full">
          <defs>
            <radialGradient id="studioCore" cx="34%" cy="28%" r="70%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.48" />
              <stop offset="46%" stopColor="currentColor" stopOpacity="0.18" />
              <stop offset="84%" stopColor="var(--color-accent)" stopOpacity="0.26" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.06" />
            </radialGradient>
            <linearGradient id="studioMeridian" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.88" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="0.34" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.48" />
            </linearGradient>
            <radialGradient id="studioPedestal" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.36" />
              <stop offset="65%" stopColor="#000000" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="210" cy="364" rx="114" ry="16" fill="url(#studioPedestal)" />

          <ellipse
            cx="210"
            cy="198"
            rx="170"
            ry="58"
            transform="rotate(-24 210 198)"
            stroke="url(#studioMeridian)"
            strokeWidth="1.6"
            className="text-text-primary"
          />

          <ellipse
            cx="210"
            cy="198"
            rx="146"
            ry="48"
            transform="rotate(30 210 198)"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.15"
            className="text-text-primary"
          />

          <circle
            cx="210"
            cy="198"
            r="90"
            fill="url(#studioCore)"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.2"
            className="text-text-primary"
          />

          <polygon
            points="210,146 254,198 210,250 166,198"
            fill="var(--color-accent)"
            fillOpacity="0.2"
            stroke="var(--color-accent)"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
        </svg>

        {showInitializing && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 rounded-lg bg-surface/90 border border-border text-xs font-medium text-text-secondary backdrop-blur-md">
            <span className="w-10 h-1.5 rounded-full skeleton-shimmer inline-block" />
            <span>Loading 3D</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Hero3DSceneDynamic() {
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    // Keep mobile viewports, reduced-motion users, and slow connections on the
    // zero-JS static architectural fallback so Three.js is never downloaded unnecessarily.
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const isSlowConnection =
      Boolean(conn?.saveData) ||
      conn?.effectiveType === '2g' ||
      conn?.effectiveType === 'slow-2g';

    if (!isDesktop || prefersReducedMotion || isSlowConnection) {
      return;
    }

    // Probe WebGL renderer before downloading the Three.js chunk (skip software rasterizers only)
    try {
      const probeCanvas = document.createElement('canvas');
      const gl =
        (probeCanvas.getContext('webgl2') as WebGLRenderingContext | null) ||
        (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
      if (!gl) return;
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        const rendererStr = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
        if (/swiftshader|llvmpipe|software|mesa offscreen/i.test(rendererStr)) {
          return;
        }
      }
    } catch {
      return;
    }

    let cancelled = false;
    const mount = () => {
      if (!cancelled) setShouldMount3D(true);
    };

    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(mount, { timeout: 600 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timerId = globalThis.setTimeout(mount, 250);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timerId);
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <Hero3DStaticFallback
        hidden={canvasReady}
        showInitializing={shouldMount3D && !canvasReady}
      />

      {shouldMount3D && (
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Hero3DSceneCanvas onReady={() => setCanvasReady(true)} />
        </div>
      )}
    </div>
  );
}
