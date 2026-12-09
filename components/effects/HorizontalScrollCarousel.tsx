'use client';

import {
  useRef,
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  ReactNode,
  Children,
} from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface HorizontalScrollCarouselProps {
  children: ReactNode;
  className?: string;
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Isolated desktop pinned carousel so Framer Motion's `useScroll({ target })` always
 * binds to a mounted DOM node on first commit (fixing ref hydration mismatch).
 * Supports vertical scroll wheel, horizontal trackpad swipe (deltaX), and arrow buttons.
 */
function PinnedDesktopCarousel({
  children,
  className = '',
}: HorizontalScrollCarouselProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [distance, setDistance] = useState(0);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.35,
  });

  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      if (containerRef.current && trackRef.current) {
        const containerW = containerRef.current.offsetWidth;
        const trackW = trackRef.current.scrollWidth;
        setDistance(Math.max(trackW - containerW, 0));
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [children]);

  // Translate horizontal trackpad/wheel gestures (deltaX) into vertical progress along the pinned track
  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        window.scrollBy({ top: e.deltaX * 1.15, behavior: 'auto' });
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const x = useTransform(smoothProgress, [0, 1], [0, -distance]);
  const progressScale = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  const stepPinned = (direction: -1 | 1) => {
    const section = targetRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
    const itemsCount = Math.max(Children.count(children) - 1, 1);
    const stepPx = scrollable / itemsCount;
    const nextY = Math.min(
      sectionTop + scrollable,
      Math.max(sectionTop, window.scrollY + direction * stepPx)
    );
    window.scrollTo({ top: nextY, behavior: 'smooth' });
  };

  const scrollHeight = distance > 0 ? `calc(100vh + ${Math.round(distance * 1.1)}px)` : '180vh';

  return (
    <div ref={targetRef} className={`relative ${className}`} style={{ height: scrollHeight }}>
      <div
        ref={stickyRef}
        className="sticky top-0 flex flex-col justify-center min-h-[100dvh] overflow-hidden pt-16 pb-10"
      >
        {/* Progress Rail & Prev/Next Controls */}
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="flex-1 h-[2px] bg-border rounded-full overflow-hidden">
              <motion.div
                style={{ scaleX: progressScale }}
                className="h-full bg-accent origin-left"
              />
            </div>
            <span className="text-xs font-medium text-text-tertiary whitespace-nowrap">
              Scroll or swipe horizontally
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepPinned(-1)}
              aria-label="Previous project"
              className="w-10 h-10 rounded-[10px] border border-border bg-surface/90 flex items-center justify-center text-text-primary hover:border-text-tertiary/60 hover:bg-surface-hover transition-colors duration-150 cursor-pointer"
            >
              <FiChevronLeft className="text-lg" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepPinned(1)}
              aria-label="Next project"
              className="w-10 h-10 rounded-[10px] border border-border bg-surface/90 flex items-center justify-center text-text-primary hover:border-text-tertiary/60 hover:bg-surface-hover transition-colors duration-150 cursor-pointer"
            >
              <FiChevronRight className="text-lg" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Gliding Track */}
        <div ref={containerRef} className="w-full max-w-7xl mx-auto px-6 sm:px-8">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex gap-7 w-max items-stretch will-change-transform pr-12"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/**
 * Native horizontal scroll-snap carousel for mobile/tablet (< 1024px) and reduced-motion users.
 */
function TouchHorizontalCarousel({
  children,
  className = '',
  prefersReduced,
}: HorizontalScrollCarouselProps & { prefersReduced: boolean }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(el.scrollWidth - el.clientWidth, 1);
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${Math.max(0.12, ratio)})`;
    }
  }, []);

  useEffect(() => {
    updateScroll();
    const el = scrollerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(updateScroll);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateScroll, children]);

  const step = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const stepPx = Math.min(el.clientWidth * 0.82, 520);
    el.scrollBy({
      left: direction * stepPx,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <div className={`relative ${className}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex-1 max-w-xs h-[2px] bg-border rounded-full overflow-hidden">
            <div
              ref={progressRef}
              className="h-full bg-accent origin-left transition-transform duration-150 ease-out"
              style={{ transform: 'scaleX(0.14)' }}
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={!canPrev}
              aria-label="Previous project"
              className="w-10 h-10 rounded-[10px] border border-border bg-surface flex items-center justify-center text-text-primary hover:border-text-tertiary/60 hover:bg-surface-hover disabled:opacity-35 disabled:pointer-events-none transition-colors duration-150 cursor-pointer"
            >
              <FiChevronLeft className="text-lg" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={!canNext}
              aria-label="Next project"
              className="w-10 h-10 rounded-[10px] border border-border bg-surface flex items-center justify-center text-text-primary hover:border-text-tertiary/60 hover:bg-surface-hover disabled:opacity-35 disabled:pointer-events-none transition-colors duration-150 cursor-pointer"
            >
              <FiChevronRight className="text-lg" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={updateScroll}
        className="overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-pl-6 sm:scroll-pl-8 pb-6"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex gap-6 w-max items-stretch pr-6 sm:pr-8">
            {Children.map(children, (child, idx) => (
              <div key={idx} className="snap-start flex">
                {child}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HorizontalScrollCarousel({
  children,
  className = '',
}: HorizontalScrollCarouselProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (isDesktop && !prefersReduced) {
    return <PinnedDesktopCarousel className={className}>{children}</PinnedDesktopCarousel>;
  }

  return (
    <TouchHorizontalCarousel className={className} prefersReduced={prefersReduced}>
      {children}
    </TouchHorizontalCarousel>
  );
}
