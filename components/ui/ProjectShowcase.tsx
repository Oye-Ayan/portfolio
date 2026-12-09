'use client';

import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { FaTimes, FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import { lockScroll, unlockScroll } from '@/lib/scrollLock';

export interface ProjectShowcaseData {
  title: string;
  subtitle?: string;
  period?: string;
  description: string;
  role: string;
  platform: string;
  tags: string[];
  demo?: string;
  demoLabel?: string;
  github?: string;
  images: string[];
  isMobileLayout?: boolean;
  enterprise?: boolean;
}

interface ProjectShowcaseProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectShowcaseData | null;
}

function PhoneScreenshot({ src, index }: { src: string; index: number }) {
  const optimizedSrc = src.replace(/\.(jpe?g|png)$/, '.webp');
  const avifSrc = src.replace(/\.(jpe?g|png|webp)$/, '.avif');

  return (
    <div className="relative rounded-[2.25rem] border-[6px] border-[#1a1a20] bg-black shadow-2xl overflow-hidden aspect-[9/19.5] w-full max-w-[300px] mx-auto ring-1 ring-white/10">
      <div className="absolute top-0 inset-x-0 h-5 flex justify-center z-20 pointer-events-none">
        <div className="w-1/3 h-3.5 bg-[#1a1a20] rounded-b-xl" />
      </div>

      <picture>
        <source srcSet={avifSrc} type="image/avif" />
        <source srcSet={optimizedSrc} type="image/webp" />
        <img
          src={optimizedSrc}
          alt={`Mobile interface screen ${index + 1}`}
          className="w-full h-full object-cover"
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </picture>
    </div>
  );
}

function DesktopScreenshot({ src, index }: { src: string; index: number }) {
  const optimizedSrc = src.replace(/\.(jpe?g|png)$/, '.webp');
  const avifSrc = src.replace(/\.(jpe?g|png|webp)$/, '.avif');

  return (
    <div className="relative rounded-xl border border-border bg-surface shadow-[var(--shadow-card)] overflow-hidden w-full max-w-4xl mx-auto">
      <div className="w-full h-8 bg-surface border-b border-border flex items-center px-4 gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-black/15 dark:bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-black/15 dark:bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-black/15 dark:bg-white/15" />
      </div>

      <picture>
        <source srcSet={avifSrc} type="image/avif" />
        <source srcSet={optimizedSrc} type="image/webp" />
        <img
          src={optimizedSrc}
          alt={`Desktop interface screen ${index + 1}`}
          className="w-full h-auto object-cover"
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </picture>
    </div>
  );
}

export default function ProjectShowcase({ isOpen, onClose, project }: ProjectShowcaseProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => unlockScroll('project-showcase');
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    lockScroll('project-showcase');
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      unlockScroll('project-showcase');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !project || !mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Case Study`}
      className="fixed inset-0 z-[100] bg-bg overflow-hidden animate-[heroGlide_0.28s_cubic-bezier(0.22,1,0.36,1)_both]"
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed top-5 right-5 lg:right-8 z-50 w-11 h-11 flex items-center justify-center rounded-[10px] bg-surface/95 border border-border text-text-primary hover:border-text-tertiary/60 hover:bg-surface-hover transition-colors duration-150 backdrop-blur-md shadow-[var(--shadow-sm)] cursor-pointer"
        aria-label="Close Case Study"
      >
        <FaTimes className="text-lg" />
      </button>

      <div className="w-full h-full overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row overscroll-contain">
        {/* Left Column: Project Details */}
        <div className="w-full lg:w-[42%] xl:w-[38%] h-auto lg:h-full pt-20 pb-12 px-6 sm:px-8 lg:p-14 xl:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border bg-bg z-20 shrink-0">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="px-2.5 py-1 text-xs font-medium text-accent bg-surface border border-border rounded-md">
                {project.subtitle || 'Project Showcase'}
              </span>
              {project.period && (
                <span className="text-text-secondary text-xs font-medium">{project.period}</span>
              )}
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-medium text-text-primary tracking-[-0.03em] leading-[1.08] mb-5">
              {project.title}
            </h2>

            <p className="text-text-secondary text-[15px] sm:text-base leading-[1.68] mb-8 max-w-[52ch]">
              {project.description}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-9 pt-6 border-t border-border">
              <div>
                <p className="text-text-tertiary text-xs font-medium mb-1">Role</p>
                <p className="text-text-primary text-sm font-medium">{project.role}</p>
              </div>
              <div>
                <p className="text-text-tertiary text-xs font-medium mb-1">Platform</p>
                <p className="text-text-primary text-sm font-medium">{project.platform}</p>
              </div>
              <div className="col-span-2">
                <p className="text-text-tertiary text-xs font-medium mb-2.5">Technologies</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium text-text-secondary bg-surface border border-border rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target={project.demo.startsWith('mailto:') ? undefined : '_blank'}
                  rel={project.demo.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#11110f] text-white hover:bg-[#232320] dark:bg-[#f4f4f6] dark:text-[#0a0a0c] dark:hover:bg-white font-medium text-sm transition-colors duration-150"
                >
                  <FiExternalLink className="text-base" /> {project.demoLabel || 'Watch Demo'}
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-surface border border-border text-text-primary hover:border-text-tertiary/60 hover:bg-surface-hover font-medium text-sm transition-colors duration-150"
                >
                  <FaGithub className="text-base" /> Source Code
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Scrollable Screenshot Gallery */}
        <div className="w-full lg:w-[58%] xl:w-[62%] h-auto lg:h-full lg:overflow-y-auto custom-scrollbar bg-bg-alt/60 p-6 sm:p-8 lg:p-14 relative shrink-0">
          <div
            className={`max-w-4xl mx-auto pb-16 ${
              project.isMobileLayout
                ? 'grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10'
                : 'flex flex-col gap-10'
            }`}
          >
            {project.images.map((src, idx) => (
              <div key={src} className={project.isMobileLayout && idx % 2 === 1 ? 'md:mt-14' : ''}>
                {project.isMobileLayout ? (
                  <PhoneScreenshot src={src} index={idx} />
                ) : (
                  <DesktopScreenshot src={src} index={idx} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
