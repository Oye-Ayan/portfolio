'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { type LucideIcon, X, ExternalLink } from 'lucide-react';
import { lockScroll, unlockScroll } from '@/lib/scrollLock';

export interface ExpandingCardItem {
  id: string;
  title: string;
  description: string;
  imgSrc: string;
  icon: LucideIcon;
  issuer?: string;
  date?: string;
  verifyUrl?: string;
}

interface ExpandingCardsProps {
  items: ExpandingCardItem[];
  defaultOpenIndex?: number;
  className?: string;
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return isDesktop;
}

export default function ExpandingCards({
  items,
  defaultOpenIndex = 0,
  className = '',
}: ExpandingCardsProps) {
  const [activeIndex, setActiveIndex] = useState(defaultOpenIndex);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const isDesktop = useIsDesktop();

  const closeLightbox = useCallback(() => {
    setLightboxSrc(null);
    unlockScroll('cert-lightbox');
  }, []);

  useEffect(() => {
    setMounted(true);
    return () => unlockScroll('cert-lightbox');
  }, []);

  useEffect(() => {
    if (!lightboxSrc) return;
    lockScroll('cert-lightbox');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      unlockScroll('cert-lightbox');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxSrc, closeLightbox]);

  const activeItem = lightboxSrc
    ? items.find((item) => item.imgSrc === lightboxSrc) ?? items[activeIndex]
    : null;

  const handleMouseEnter = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleClick = useCallback(
    (index: number) => {
      if (index === activeIndex) {
        setLightboxSrc(items[index].imgSrc);
      } else {
        setActiveIndex(index);
      }
    },
    [activeIndex, items]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleClick(index);
      }
    },
    [handleClick]
  );

  const gridFr = items.map((_, i) => (i === activeIndex ? '5fr' : '1fr')).join(' ');

  const gridStyle: React.CSSProperties = isDesktop
    ? {
        gridTemplateColumns: gridFr,
        transition: 'grid-template-columns 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
      }
    : {
        gridTemplateRows: gridFr,
        transition: 'grid-template-rows 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
      };

  return (
    <>
      <div className={`grid w-full gap-2.5 md:gap-3 ${className}`} style={gridStyle}>
        {items.map((item, index) => (
          <ExpandCard
            key={item.id}
            item={item}
            isActive={index === activeIndex}
            isDesktop={isDesktop}
            onMouseEnter={() => handleMouseEnter(index)}
            onClick={() => handleClick(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        ))}
      </div>

      {mounted &&
        lightboxSrc &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Certificate preview"
            className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 overscroll-contain select-none"
            onClick={closeLightbox}
          >
            <div
              className="relative z-[9999] flex flex-col items-center max-w-4xl w-full max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-between gap-4 mb-3 px-1 text-white/90">
                <div className="flex items-center gap-2.5 min-w-0">
                  {activeItem && <activeItem.icon className="w-5 h-5 text-accent shrink-0" />}
                  <h4 className="text-sm sm:text-base font-medium truncate font-display">
                    {activeItem?.title || 'Certificate Preview'}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors shrink-0 border border-white/10 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/70 flex items-center justify-center max-h-[76vh]">
                <img
                  src={lightboxSrc}
                  alt={activeItem?.title || 'Certificate preview'}
                  className="w-auto h-auto max-w-full max-h-[76vh] object-contain rounded-2xl"
                />
              </div>

              <div className="w-full flex items-center justify-between gap-4 mt-3 px-1 text-xs">
                <p className="text-[11px] text-white/60">
                  Click outside or press{' '}
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-body font-medium text-[10px]">
                    ESC
                  </kbd>{' '}
                  to close
                </p>
                {activeItem?.verifyUrl && (
                  <a
                    href={activeItem.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent hover:underline text-xs font-medium ml-auto"
                  >
                    Verify Credential
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

function ExpandCard({
  item,
  isActive,
  isDesktop,
  onMouseEnter,
  onClick,
  onKeyDown,
}: {
  item: ExpandingCardItem;
  isActive: boolean;
  isDesktop: boolean;
  onMouseEnter: () => void;
  onClick: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}) {
  const IconComponent = item.icon;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      aria-label={`${item.title}${isActive ? ' - click to view certificate' : ''}`}
      className={`group relative overflow-hidden rounded-2xl border transition-[border-color] duration-200 ease-out ${
        isActive ? 'border-accent/45 cursor-zoom-in' : 'border-border hover:border-text-tertiary/40 cursor-pointer'
      }`}
      style={{ minHeight: 0, minWidth: 0 }}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <Image
          src={item.imgSrc}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={`object-cover object-center transition-[filter] duration-500 ease-out ${
            isActive ? 'grayscale-0 brightness-100' : 'grayscale-[85%] brightness-[0.34]'
          }`}
          loading="lazy"
        />
      </div>

      {/* Expanded scrim */}
      <div
        className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
        style={{ opacity: isActive ? 1 : 0 }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />
        {isDesktop && <div className="absolute inset-0 bg-gradient-to-r from-black/45 to-transparent" />}
      </div>

      {/* Collapsed scrim */}
      <div
        className="absolute inset-0 bg-black/45 transition-opacity duration-300 pointer-events-none"
        style={{ opacity: isActive ? 0 : 1 }}
        aria-hidden="true"
      />

      <div className="relative z-10 h-full w-full pointer-events-none">
        {/* Collapsed Title */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
            isActive ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {isDesktop ? (
            <span
              className="text-white/80 text-xs font-medium tracking-[0.02em] font-display select-none group-hover:text-white transition-colors duration-150"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              {item.title}
            </span>
          ) : (
            <div className="flex items-center gap-3 px-5 w-full">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                <IconComponent className="w-4 h-4 text-white/80" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-medium text-white/80 truncate font-display">
                {item.title}
              </h3>
              {item.date && (
                <span className="ml-auto text-xs text-white/50 font-medium shrink-0">
                  {item.date}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Expanded Content */}
        <div
          className={`absolute inset-x-0 bottom-0 p-5 md:p-7 transition-[opacity,transform] duration-300 ease-out ${
            isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <div className="mb-3">
            <IconComponent className="w-6 h-6 md:w-7 md:h-7 text-white/90" strokeWidth={1.5} />
          </div>

          <div className="flex items-baseline gap-3 mb-2 flex-wrap">
            <h3 className="text-lg md:text-2xl font-medium text-white leading-tight tracking-tight font-display">
              {item.title}
            </h3>
            {(item.issuer || item.date) && (
              <span className="text-xs text-white/80 font-medium shrink-0">
                {[item.issuer, item.date].filter(Boolean).join(' / ')}
              </span>
            )}
          </div>

          <p className="text-xs md:text-sm text-white/85 max-w-md leading-relaxed font-body line-clamp-3">
            {item.description}
          </p>

          <div className="mt-4 flex items-center gap-4 flex-wrap pointer-events-auto">
            {item.verifyUrl && (
              <a
                href={item.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 transition-colors text-xs font-medium text-white backdrop-blur-md"
              >
                Verify Credential
                <ExternalLink className="w-3.5 h-3.5 text-accent" strokeWidth={2} />
              </a>
            )}
            <p className="text-xs text-white/65 font-medium flex items-center gap-2 group-hover:text-white transition-colors duration-150">
              <span className="w-3 h-[1px] bg-white/40 group-hover:bg-accent inline-block transition-colors duration-150" />
              <span>Click to view certificate</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
