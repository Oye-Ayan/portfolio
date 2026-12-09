'use client';

import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import Button from '../ui/Button';
import ThemeToggle from '../ui/ThemeToggle';
import { lockScroll, unlockScroll } from '@/lib/scrollLock';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const MENU_ID = 'mobile-navigation';
const SCROLL_LOCK_OWNER = 'mobile-menu';
const HEADER_OFFSET = 80;

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function scrollToId(targetId: string) {
  const element = document.getElementById(targetId);
  if (!element) return;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);

  // Zero-scroll-listener sticky bar detection using IntersectionObserver on top sentinel
  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(entry.intersectionRatio < 0.92);
      },
      { threshold: [0.92] }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!mobileMenuOpen) return;
    lockScroll(SCROLL_LOCK_OWNER);
    return () => unlockScroll(SCROLL_LOCK_OWNER);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleBreakpoint);
    firstLinkRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleBreakpoint);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            setActiveSection(sectionId);

            if (typeof window !== 'undefined') {
              const targetHash = sectionId === 'home' ? '' : `#${sectionId}`;
              if (window.location.hash !== targetHash) {
                const newUrl =
                  sectionId === 'home'
                    ? window.location.pathname + window.location.search
                    : `${window.location.pathname}${window.location.search}#${sectionId}`;
                window.history.replaceState(null, '', newUrl);
              }
            }
          }
        });
      },
      { rootMargin: '-20% 0px -78% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navigateTo = (href: string) => {
    unlockScroll(SCROLL_LOCK_OWNER);
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    scrollToId(targetId);

    if (typeof window !== 'undefined') {
      const newUrl =
        targetId === 'home'
          ? window.location.pathname + window.location.search
          : `${window.location.pathname}${window.location.search}#${targetId}`;
      window.history.replaceState(null, '', newUrl);
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow,padding] duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'bg-bg/85 backdrop-blur-xl border-b border-border shadow-[var(--shadow-nav)] py-3.5'
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="relative group">
            <span className="text-lg font-display font-medium tracking-tight text-text-primary">
              Ayan<span className="text-accent">.</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-sm transition-colors duration-150 ${
                    isActive
                      ? 'text-text-primary font-medium'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle className="xl:hidden" />

            <div className="hidden lg:block">
              <Button
                variant="primary"
                className="py-2 px-5 text-sm"
                onClick={() => navigateTo('#contact')}
              >
                Get in Touch
              </Button>
            </div>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="lg:hidden flex items-center justify-center w-11 h-11 -mr-2 rounded-xl text-text-primary hover:text-accent transition-colors touch-manipulation"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls={MENU_ID}
            >
              {mobileMenuOpen ? (
                <FaTimes className="text-xl" aria-hidden="true" />
              ) : (
                <FaBars className="text-xl" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          id={MENU_ID}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu();
          }}
          className="fixed inset-0 z-40 lg:hidden bg-bg/95 backdrop-blur-xl overflow-y-auto overscroll-contain flex flex-col items-center justify-center px-6 pt-24 pb-10"
        >
          <nav className="flex flex-col items-center gap-6 sm:gap-7" aria-label="Mobile">
            {navLinks.map((link, i) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-4 py-1 text-2xl font-display font-semibold tracking-tight transition-colors touch-manipulation ${
                    isActive ? 'text-accent' : 'text-text-primary hover:text-accent'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <Button variant="primary" className="mt-4" onClick={() => navigateTo('#contact')}>
              Get in Touch
            </Button>
          </nav>
        </div>
      )}
    </>
  );
}
