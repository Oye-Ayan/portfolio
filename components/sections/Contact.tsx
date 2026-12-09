'use client';

import { useState, useCallback } from 'react';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ScrollReveal from '../effects/ScrollReveal';
import {
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaCheck,
  FaCopy,
} from 'react-icons/fa';

const EMAIL = 'ayan.dev@yahoo.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  }, []);

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-base" />,
      label: 'Email',
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      copyable: true,
    },
    {
      icon: <FaGlobe className="text-base" />,
      label: 'Remote Availability & Timezone',
      value: 'Open to remote roles (PKT, UTC+5)',
      href: null,
      copyable: false,
    },
    {
      icon: <FaMapMarkerAlt className="text-base" />,
      label: 'Location',
      value: 'Wah Cantt, Punjab, Pakistan',
      href: null,
      copyable: false,
    },
  ];

  const socials = [
    {
      icon: <FaGithub className="text-lg" />,
      label: 'GitHub',
      handle: '@Oye-Ayan',
      href: 'https://github.com/Oye-Ayan',
    },
    {
      icon: <FaLinkedin className="text-lg" />,
      label: 'LinkedIn',
      handle: 'in/muhammadayankhan',
      href: 'https://www.linkedin.com/in/muhammadayankhan/',
    },
  ];

  return (
    <section
      id="contact"
      className="pt-24 md:pt-32 pb-12 px-6 sm:px-8 relative overflow-hidden"
      aria-label="Contact Muhammad Ayan Khan"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          label="Get in Touch"
          title="Let's Work Together"
          subtitle="Available for full-time backend engineering roles and technical collaborations"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          {/* Left Direct Channels Card (7 cols) */}
          <ScrollReveal className="lg:col-span-7" direction="up" once={true}>
            <Card tilt={true} className="h-full group">
              <div className="preserve-3d">
                <h3 className="text-xl md:text-2xl font-display font-semibold mb-3 text-text-primary [transform:translateZ(20px)]">
                  Reach Out Directly
                </h3>
                <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-8 max-w-[54ch] [transform:translateZ(14px)]">
                  Interested in engineering teams working with{' '}
                  <span className="text-text-primary font-semibold">Java & Spring Boot</span>,{' '}
                  <span className="text-text-primary font-semibold">Groovy/Grails & SOAP/REST APIs</span>, and{' '}
                  <span className="text-accent font-semibold">Flutter</span>.
                </p>

                <div className="space-y-3 [transform:translateZ(18px)]">
                  {contactInfo.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 p-4 rounded-xl bg-black/[0.025] dark:bg-white/[0.03] border border-border hover:border-text-tertiary/40 transition-colors duration-150"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-text-secondary shrink-0"
                          aria-hidden="true"
                        >
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-text-tertiary text-xs">{item.label}</p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-text-primary hover:text-accent transition-colors duration-150 text-sm font-medium truncate block"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-text-primary text-sm font-medium truncate">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>

                      {item.copyable && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface text-xs font-medium text-text-secondary hover:text-text-primary hover:border-accent/45 transition-colors duration-150 shrink-0 cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <FaCheck className="text-accent text-xs" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <FaCopy className="text-xs" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </ScrollReveal>

          {/* Right Socials + Resume Stack (5 cols) */}
          <ScrollReveal className="lg:col-span-5" direction="up" once={true} delay={0.06}>
            <div className="flex flex-col justify-between gap-6 h-full">
              <Card tilt={true} className="group">
                <div className="preserve-3d">
                  <h3 className="text-xl font-display font-semibold mb-4 text-text-primary [transform:translateZ(20px)]">
                    Connect Online
                  </h3>
                  <div className="space-y-3 [transform:translateZ(16px)]">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3.5 p-4 rounded-xl bg-black/[0.025] dark:bg-white/[0.03] border border-border hover:border-accent/45 hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors duration-150 group/social"
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-text-secondary group-hover/social:text-accent transition-colors duration-150"
                            aria-hidden="true"
                          >
                            {social.icon}
                          </div>
                          <div>
                            <p className="text-text-primary font-medium text-sm">{social.label}</p>
                            <p className="text-text-tertiary text-xs">{social.handle}</p>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </Card>

              <Card tilt={true} className="group">
                <div className="preserve-3d flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div>
                    <h3 className="text-lg font-display font-semibold mb-1 text-text-primary [transform:translateZ(20px)]">
                      Resume
                    </h3>
                    <p className="text-text-secondary text-xs leading-relaxed max-w-[28ch] [transform:translateZ(14px)]">
                      Full engineering history, projects, and academic record in PDF format
                    </p>
                  </div>
                  <div className="[transform:translateZ(22px)] shrink-0">
                    <Button href="/resume.pdf" variant="primary" className="h-11">
                      <FaDownload className="text-sm" aria-hidden="true" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal once={true} delay={0.1} className="py-10 overflow-hidden">
          <div className="text-center font-display font-semibold text-[11.5vw] leading-none tracking-[-0.04em] text-black/[0.045] dark:text-white/[0.045] select-none pointer-events-none whitespace-nowrap">
            Ayan Khan
          </div>
        </ScrollReveal>

        <footer
          className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-text-tertiary"
          role="contentinfo"
        >
          <p>© 2026 Muhammad Ayan Khan. All rights reserved.</p>
          <p className="text-text-secondary">Think. Build. Ship.</p>
          <p>Designed & Built by Ayan</p>
        </footer>
      </div>
    </section>
  );
}
