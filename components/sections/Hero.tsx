'use client';

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useRef, useEffect } from 'react';
import Button from '../ui/Button';
import Hero3DScene from '../3d/Hero3DSceneDynamic';

function RevealWord({ word, index, total }: { word: string; index: number; total: number }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <span className="inline-block opacity-100">
        {word}{index < total - 1 ? '\u00A0' : ''}
      </span>
    );
  }

  return (
    <motion.span
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: 0.1 + index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="inline-block"
      style={{
        animation: 'heroRevealFallback 0.5s ease-out 0.6s forwards',
      }}
    >
      {word}{index < total - 1 ? '\u00A0' : ''}
    </motion.span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Respect user's data-saver and reduced-motion preferences
    if (typeof navigator !== 'undefined' && (navigator as any).connection?.saveData) {
      return;
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const loadVideo = () => {
      video.defaultMuted = true;
      video.muted = true;
      video.preload = 'metadata';
      video.play().catch(() => {});
    };

    let idleId: number | null = null;
    let timerId: NodeJS.Timeout | null = null;

    if ('requestIdleCallback' in window) {
      idleId = requestIdleCallback(loadVideo, { timeout: 2000 });
    } else {
      timerId = setTimeout(loadVideo, 1200);
    }

    return () => {
      if (idleId !== null && 'cancelIdleCallback' in window) cancelIdleCallback(idleId);
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.8], [0.35, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const name = 'Muhammad Ayan Khan';
  const nameWords = name.split(' ');

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      aria-label="Hero — Muhammad Ayan Khan, Software Engineer and Flutter Developer"
    >
      {/* Video Background */}
      <motion.div
        className="video-bg-container pointer-events-none"
        style={{ scale: videoScale, opacity: videoOpacity }}
      >
        <video
          ref={videoRef}
          className="video-bg"
          loop
          muted
          playsInline
          preload="none"
        >
          <source src="/portfolio_vid.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Dark overlay gradient */}
      <div className="video-overlay pointer-events-none" />

      {/* Interactive 3D WebGL Centerpiece (Desktop & Mobile) */}
      <Hero3DScene />

      {/* Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 text-center pointer-events-none"
      >
        <style>{`
          @keyframes heroRevealFallback {
            to { opacity: 1; transform: none; filter: none; }
          }
        `}</style>

        {/* Role label */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5"
          style={{ animation: 'heroRevealFallback 0.5s ease-out 0.4s forwards' }}
        >
          <span className="text-xs sm:text-sm font-medium tracking-[0.01em] text-accent">
            Software Engineer & Flutter Developer
          </span>
        </motion.div>

        {/* Name - large editorial display */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-display font-semibold text-text-primary tracking-[-0.03em] leading-[1.04] mb-6 max-w-5xl mx-auto">
          {nameWords.map((word, i) => (
            <RevealWord key={i} word={word} index={i} total={nameWords.length} />
          ))}
        </h1>

        {/* Short tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-text-secondary text-base sm:text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ animation: 'heroRevealFallback 0.5s ease-out 0.6s forwards' }}
        >
          Building production cross-platform mobile apps in Flutter, Java backend microservices, and on-device ML systems
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-3 pointer-events-auto"
          style={{ animation: 'heroRevealFallback 0.5s ease-out 0.7s forwards' }}
        >
          <Button href="https://github.com/Oye-Ayan" variant="primary" aria-label="View Muhammad Ayan Khan's GitHub profile">
            <FaGithub className="text-base" />
            GitHub
          </Button>
          <Button href="https://www.linkedin.com/in/muhammadayankhan/" variant="outline" aria-label="View Muhammad Ayan Khan's LinkedIn profile">
            <FaLinkedin className="text-base" />
            LinkedIn
          </Button>
          <Button href="#contact" variant="outline">
            Get in Touch
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

