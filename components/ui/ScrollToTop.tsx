'use client';

import { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Observe the hero section instead of attaching a scroll listener
    const hero = document.getElementById('home');
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <div
      className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 group transition-[opacity,transform] duration-200 ease-out ${
        isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <div
        role="tooltip"
        className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-surface border border-border shadow-[var(--shadow-sm)] text-xs font-medium text-text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
      >
        Back to top
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        tabIndex={isVisible ? 0 : -1}
        className="w-11 h-11 rounded-xl bg-surface/95 backdrop-blur-md border border-border text-text-secondary hover:text-text-primary hover:bg-surface-hover shadow-[var(--shadow-sm)] flex items-center justify-center active:scale-95 transition-[background-color,border-color,color,transform] duration-150 cursor-pointer"
      >
        <FiArrowUp className="text-lg" />
      </button>
    </div>
  );
}
