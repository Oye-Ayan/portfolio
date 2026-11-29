'use client';

import { useRef, useCallback, ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, useReducedMotion } from 'framer-motion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  tiltStrength?: number;
  glareEnabled?: boolean;
}

export default function TiltCard({
  children,
  className = '',
  tiltStrength = 5,
  glareEnabled = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const prefersReduced = useReducedMotion();

  // Zero-render motion values driven outside React's render loop
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 22, mass: 0.5 };
  const rotateX = useSpring(useTransform(rawY, [-1, 1], [tiltStrength, -tiltStrength]), springConfig);
  const rotateY = useSpring(useTransform(rawX, [-1, 1], [-tiltStrength, tiltStrength]), springConfig);
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 200, damping: 25 });

  const glareBackground = useMotionTemplate`radial-gradient(circle 340px at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.14) 0%, var(--color-accent-glow) 35%, transparent 72%)`;

  const handleMouseEnter = useCallback(() => {
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (prefersReduced) return;
    if (!rectRef.current && cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
    const rect = rectRef.current;
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const normalX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width / 2)));
    const normalY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height / 2)));

    rawX.set(normalX);
    rawY.set(normalY);
    glareX.set(((e.clientX - rect.left) / rect.width) * 100);
    glareY.set(((e.clientY - rect.top) / rect.height) * 100);
    glareOpacity.set(1);
  }, [prefersReduced, rawX, rawY, glareX, glareY, glareOpacity]);

  const handleReset = useCallback(() => {
    rectRef.current = null;
    rawX.set(0);
    rawY.set(0);
    glareOpacity.set(0);
  }, [rawX, rawY, glareOpacity]);

  if (prefersReduced) {
    return (
      <div className={`relative ${className}`}>
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      className={`relative preserve-3d ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleReset}
      style={{
        rotateX,
        rotateY,
        perspective: 1200,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* 3D Child Elements */}
      <div className="relative z-10 w-full h-full preserve-3d">
        {children}
      </div>

      {/* 3D Dynamic Specular Light Glare */}
      {glareEnabled && (
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden z-20"
          style={{
            opacity: smoothGlareOpacity,
            background: glareBackground,
          }}
        />
      )}
    </motion.div>
  );
}
