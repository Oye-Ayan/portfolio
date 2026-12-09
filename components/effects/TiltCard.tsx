'use client';

import { useRef, useCallback, useEffect, ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  tiltStrength?: number;
  glareEnabled?: boolean;
}

/**
 * Zero-dependency 60/120fps 3D spatial tilt card with damped spring interpolation,
 * cursor-tracked rim spotlight, and specular reflection. Runs completely outside
 * React state with zero external animation library overhead.
 */
export default function TiltCard({
  children,
  className = '',
  contentClassName = '',
  tiltStrength = 4,
  glareEnabled = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const stateRef = useRef({
    targetRx: 0,
    targetRy: 0,
    currRx: 0,
    currRy: 0,
    spotX: 50,
    spotY: 50,
    targetOp: 0,
    currOp: 0,
    rafId: 0,
  });

  const step = useCallback(() => {
    const s = stateRef.current;
    const card = cardRef.current;
    if (!card) {
      s.rafId = 0;
      return;
    }

    s.currRx += (s.targetRx - s.currRx) * 0.14;
    s.currRy += (s.targetRy - s.currRy) * 0.14;
    s.currOp += (s.targetOp - s.currOp) * 0.16;

    card.style.transform = `perspective(1200px) rotateX(${s.currRx.toFixed(3)}deg) rotateY(${s.currRy.toFixed(3)}deg)`;

    if (glareEnabled && rimRef.current && glareRef.current) {
      rimRef.current.style.opacity = (s.currOp * 0.42).toFixed(3);
      rimRef.current.style.background = `radial-gradient(260px circle at ${s.spotX.toFixed(1)}% ${s.spotY.toFixed(1)}%, var(--color-accent) 0%, transparent 72%)`;
      glareRef.current.style.opacity = s.currOp.toFixed(3);
      glareRef.current.style.background = `radial-gradient(circle 360px at ${s.spotX.toFixed(1)}% ${s.spotY.toFixed(1)}%, rgba(255, 255, 255, 0.12) 0%, var(--color-accent-glow) 34%, transparent 70%)`;
    }

    const settled =
      Math.abs(s.targetRx - s.currRx) < 0.01 &&
      Math.abs(s.targetRy - s.currRy) < 0.01 &&
      Math.abs(s.targetOp - s.currOp) < 0.005;

    if (settled) {
      if (s.targetRx === 0 && s.targetRy === 0) {
        card.style.transform = '';
      }
      s.rafId = 0;
    } else {
      s.rafId = requestAnimationFrame(step);
    }
  }, [glareEnabled]);

  const kickLoop = useCallback(() => {
    if (!stateRef.current.rafId) {
      stateRef.current.rafId = requestAnimationFrame(step);
    }
  }, [step]);

  useEffect(() => {
    const state = stateRef.current;
    return () => {
      if (state.rafId) cancelAnimationFrame(state.rafId);
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!rectRef.current && cardRef.current) {
        rectRef.current = cardRef.current.getBoundingClientRect();
      }
      const rect = rectRef.current;
      if (!rect || rect.width === 0 || rect.height === 0) return;

      const nx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));

      const s = stateRef.current;
      s.targetRx = -ny * tiltStrength;
      s.targetRy = nx * tiltStrength;
      s.spotX = ((e.clientX - rect.left) / rect.width) * 100;
      s.spotY = ((e.clientY - rect.top) / rect.height) * 100;
      s.targetOp = 1;
      kickLoop();
    },
    [tiltStrength, kickLoop]
  );

  const handleReset = useCallback(() => {
    rectRef.current = null;
    const s = stateRef.current;
    s.targetRx = 0;
    s.targetRy = 0;
    s.targetOp = 0;
    kickLoop();
  }, [kickLoop]);

  return (
    <div
      ref={cardRef}
      className={`relative preserve-3d ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleReset}
    >
      {glareEnabled && (
        <div
          ref={rimRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] z-0 opacity-0"
          style={{
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
            padding: '1px',
          }}
        />
      )}

      <div className={`relative z-10 w-full h-full preserve-3d ${contentClassName}`}>
        {children}
      </div>

      {glareEnabled && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden z-20 opacity-0"
        />
      )}
    </div>
  );
}
