'use client';

import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ScrollReveal from '../effects/ScrollReveal';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';

export default function Contact() {
  const contactInfo = [
    {
      icon: <FaEnvelope className="text-xl" />,
      label: "Email",
      value: "ayan.dev@yahoo.com",
      href: "mailto:ayan.dev@yahoo.com"
    },
    {
      icon: <FaPhone className="text-xl" />,
      label: "Phone",
      value: "0314-5313125",
      href: "tel:+923145313125"
    },
    {
      icon: <FaMapMarkerAlt className="text-xl" />,
      label: "Location",
      value: "Wah Cantt, Punjab, Pakistan",
      href: null
    }
  ];

  const socials = [
    {
      icon: <FaGithub className="text-xl" />,
      label: "GitHub",
      href: "https://github.com/Oye-Ayan"
    },
    {
      icon: <FaLinkedin className="text-xl" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammadayankhan/"
    }
  ];

  return (
    <section id="contact" className="py-24 md:py-32 px-6 sm:px-8 relative overflow-hidden" aria-label="Contact Muhammad Ayan Khan — Get in touch">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          label="Get in Touch"
          title="Let's Work Together"
          subtitle="Open to full-time software engineering roles, mobile projects, and technical collaborations"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          <ScrollReveal direction="left" once={false}>
            <Card tilt={true} className="h-full group">
              <div className="preserve-3d">
                <h3 className="text-xl md:text-2xl font-display font-semibold mb-4 text-text-primary [transform:translateZ(20px)]">
                  Reach Out Directly
                </h3>
                <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-8 [transform:translateZ(14px)]">
                  I&apos;m currently available for software engineering roles in <span className="text-text-primary font-semibold">Flutter Development</span>, <span className="text-text-primary font-semibold">Java Backend Engineering</span>, and <span className="text-accent font-semibold">Applied AI Mobile Systems</span>.
                </p>

                <div className="space-y-3 [transform:translateZ(18px)]">
                  {contactInfo.map((item, index) => (
                    <div key={index} className="flex items-center gap-3.5 p-3.5 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-border hover:border-text-tertiary/40 transition-colors duration-150">
                      <div className="w-5 h-5 flex items-center justify-center text-text-tertiary shrink-0">{item.icon}</div>
                      <div>
                        <p className="text-text-tertiary text-xs">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="text-text-primary hover:text-accent transition-colors duration-150 text-sm font-medium">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-text-primary text-sm font-medium">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal direction="right" once={false} delay={0.08}>
            <div className="space-y-6 flex flex-col justify-between h-full">
              <Card tilt={true} className="group">
                <div className="preserve-3d">
                  <h3 className="text-xl font-display font-semibold mb-4 text-text-primary [transform:translateZ(20px)]">
                    Connect on Social
                  </h3>
                  <div className="space-y-3 [transform:translateZ(16px)]">
                    {socials.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3.5 p-3.5 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-border hover:border-text-tertiary/40 hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors duration-150 text-text-primary font-medium text-sm group/social"
                      >
                        <div className="w-5 h-5 flex items-center justify-center text-text-tertiary group-hover/social:text-text-primary transition-colors duration-150">{social.icon}</div>
                        <span>{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </Card>

              <Card tilt={true} className="text-center p-6 md:p-8 group">
                <div className="preserve-3d">
                  <h3 className="text-lg font-display font-semibold mb-1.5 text-text-primary [transform:translateZ(20px)]">
                    Resume
                  </h3>
                  <p className="text-text-secondary text-xs mb-5 [transform:translateZ(14px)]">
                    Download a full summary of my engineering experience and projects
                  </p>
                  <div className="inline-block [transform:translateZ(22px)]">
                    <Button href="/resume.pdf" variant="primary">
                      <FaDownload className="text-sm" />
                      Download Resume
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </ScrollReveal>
        </div>

        {/* EDITORIAL WATERMARK NAME */}
        <ScrollReveal once={false} delay={0.15} className="py-12 overflow-hidden">
          <div className="text-center font-display font-medium text-[11vw] leading-none tracking-[-0.03em] text-black/[0.04] dark:text-white/[0.04] select-none pointer-events-none whitespace-nowrap">
            Ayan Khan
          </div>
        </ScrollReveal>

        {/* SITE FOOTER */}
        <footer className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-text-tertiary" role="contentinfo">
          <p>© 2025 Muhammad Ayan Khan. All rights reserved.</p>
          <p className="text-text-secondary">Think. Build. Repeat.</p>
          <p>Designed & Built by Ayan</p>
        </footer>
      </div>
    </section>
  );
}
