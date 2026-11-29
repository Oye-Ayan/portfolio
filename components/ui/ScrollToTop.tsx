'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

export default function ScrollToTop() {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsVisible(latest > 400);
  });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 group"
        >
          {/* Tooltip on Hover */}
          <div
            role="tooltip"
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md
                       bg-surface border border-border shadow-[var(--shadow-sm)]
                       text-xs font-medium text-text-primary whitespace-nowrap
                       opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
          >
            Back to top
          </div>

          {/* Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-11 h-11 rounded-xl
                       bg-surface/95 backdrop-blur-md border border-border
                       text-text-secondary hover:text-text-primary hover:bg-surface-hover
                       shadow-[var(--shadow-sm)]
                       flex items-center justify-center
                       active:scale-95 transition-[background-color,border-color,color,transform] duration-150 cursor-pointer"
          >
            <FiArrowUp className="text-lg" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
