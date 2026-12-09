'use client';

import { ReactNode, useRef, useCallback } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Architectural monochrome primary CTA + glass outline CTA with zero-dependency magnetic physics.
 * Uses crisp high-contrast ink/off-white primary fills instead of neon-green fills for studio polish.
 */
export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
}: ButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.12;
    el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (wrapRef.current) {
      wrapRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  }, []);

  const baseStyles =
    'px-5 py-2.5 rounded-[10px] font-medium text-sm whitespace-nowrap inline-flex items-center justify-center gap-2 transition-[background-color,border-color,color,transform,box-shadow] duration-150 active:scale-[0.98]';

  const variants = {
    primary:
      'bg-[#11110f] text-white hover:bg-[#232320] dark:bg-[#f4f4f6] dark:text-[#0a0a0c] dark:hover:bg-white shadow-[0_1px_2px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.18)]',
    secondary:
      'bg-surface text-text-primary border border-border hover:border-border-hover hover:bg-surface-hover shadow-[var(--shadow-sm)]',
    outline:
      'bg-surface/80 backdrop-blur-md border border-border text-text-primary hover:border-text-tertiary/60 hover:bg-surface-hover shadow-[var(--shadow-sm)]',
  };

  const Component = href ? 'a' : 'button';

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block transition-transform duration-200 ease-out will-change-transform"
    >
      <Component
        href={href}
        onClick={onClick}
        target={href && href.startsWith('http') ? '_blank' : undefined}
        rel={href && href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {children}
      </Component>
    </div>
  );
}
