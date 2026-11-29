'use client';

import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import ScrollReveal from '../effects/ScrollReveal';
import { FaCode, FaMobile, FaLightbulb, FaRocket } from 'react-icons/fa';

export default function About() {
  const highlights = [
    {
      icon: <FaMobile className="text-lg" />,
      title: "Mobile Development",
      description: "Cross-platform apps built with Flutter, Firebase, and Supabase"
    },
    {
      icon: <FaCode className="text-lg" />,
      title: "Backend Engineering",
      description: "Microservices and REST APIs with Java, Spring Boot, and Laravel"
    },
    {
      icon: <FaLightbulb className="text-lg" />,
      title: "Applied ML",
      description: "On-device TensorFlow Lite inference for clinical speech analysis"
    },
    {
      icon: <FaRocket className="text-lg" />,
      title: "Modular Architecture",
      description: "Maintainable, well-tested systems built for production workloads"
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 px-6 sm:px-8" aria-label="About Muhammad Ayan Khan — Software Engineer overview">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          title="About Me"
          subtitle="Software engineer building mobile and backend systems across Flutter and Java"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* Left - Bio text */}
          <ScrollReveal className="lg:col-span-3" direction="up" once={false}>
            <div className="space-y-6 text-text-secondary text-lg md:text-xl leading-relaxed font-body">
              <p>
                I&apos;m a <span className="text-text-primary font-semibold">Software Engineer</span> and{' '}
                <span className="text-text-primary font-semibold">Flutter Developer</span> focused on building dependable cross-platform mobile and web applications.
              </p>
              <p>
                At <span className="text-text-primary font-semibold">eConceptions</span>, I work as a Junior Java Developer on backend microservices and REST/SOAP API integrations. My final year project, <span className="text-accent font-semibold">ArticuliCare</span>, uses on-device TensorFlow Lite models for speech articulation disorder detection.
              </p>
            </div>
          </ScrollReveal>

          {/* Right - 3D Highlight cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.05} direction="up" once={false}>
                <Card className="h-full group" tilt={true}>
                  <div className="flex items-start gap-4 preserve-3d">
                    <div className="w-11 h-11 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-border flex items-center justify-center text-text-secondary group-hover:text-accent shrink-0 transition-colors duration-200 [transform:translateZ(24px)]">
                      {item.icon}
                    </div>
                    <div className="[transform:translateZ(16px)]">
                      <h3 className="text-base font-display font-semibold text-text-primary mb-1">
                        {item.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
