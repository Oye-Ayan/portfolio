'use client';

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import Button from '../ui/Button';
import Hero3DScene from '../3d/Hero3DSceneDynamic';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-24 pb-16 lg:pt-24 lg:pb-20 overflow-hidden"
      aria-label="Hero: Muhammad Ayan Khan, Backend Software Engineer"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Architectural Typography (6 cols) */}
          <div className="lg:col-span-6 text-left order-2 lg:order-1">
            <div className="hero-enter flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
              <span className="text-sm font-medium text-accent">
                Software Engineer
              </span>
              <span className="text-text-tertiary text-sm" aria-hidden="true">
                /
              </span>
              <span className="text-sm font-medium text-text-secondary">
                Open to remote roles (PKT, UTC+5)
              </span>
            </div>

            <h1 className="hero-enter hero-enter-delay-1 text-[2.75rem] sm:text-6xl lg:text-[4.25rem] xl:text-[5rem] font-display font-semibold text-text-primary tracking-[-0.035em] leading-[1.03] mb-6">
              <span className="block">Muhammad</span>
              <span className="block">
                Ayan Khan<span className="text-accent">.</span>
              </span>
            </h1>

            <p className="hero-enter hero-enter-delay-2 text-text-secondary text-base sm:text-[1.0625rem] lg:text-[1.125rem] max-w-[48ch] mb-9 leading-[1.7] text-pretty">
              Backend engineer building Java, Spring Boot, and Groovy/Grails services with SOAP and REST integrations, alongside cross-platform Flutter applications.
            </p>

            <div className="hero-enter hero-enter-delay-3 flex flex-wrap items-center gap-3.5">
              <Button href="#projects" variant="primary" className="h-12 px-6 text-[15px]">
                View Projects
                <FiArrowUpRight className="text-base" />
              </Button>
              <Button href="#contact" variant="outline" className="h-12 px-6 text-[15px]">
                Get in Touch
              </Button>

              <div className="hidden sm:block w-px h-6 bg-border mx-1" aria-hidden="true" />

              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/Oye-Ayan"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-12 h-12 rounded-[10px] border border-border bg-surface/85 flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-text-tertiary/60 hover:bg-surface-hover transition-colors duration-150"
                >
                  <FaGithub className="text-lg" />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammadayankhan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-12 h-12 rounded-[10px] border border-border bg-surface/85 flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-text-tertiary/60 hover:bg-surface-hover transition-colors duration-150"
                >
                  <FaLinkedin className="text-lg" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Seamless Unframed Studio 3D Stage (6 cols) */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative h-[320px] sm:h-[400px] lg:h-[560px] xl:h-[620px] w-full">
            <Hero3DScene />
          </div>
        </div>
      </div>
    </section>
  );
}
