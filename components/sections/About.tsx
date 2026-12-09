'use client';

import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import ScrollReveal from '../effects/ScrollReveal';
import { FaServer, FaMobile, FaBrain } from 'react-icons/fa';

export default function About() {
  const disciplines = [
    {
      icon: <FaServer className="text-base" />,
      title: 'Backend Engineering',
      description:
        'Java, Spring Boot, Groovy, and Grails services with SOAP and REST integrations, billing workflows, and legacy service migrations.',
      stack: ['Java 21', 'Spring Boot', 'Groovy', 'Grails', 'SOAP / REST'],
    },
    {
      icon: <FaMobile className="text-base" />,
      title: 'Mobile Development',
      description:
        'Cross-platform Flutter applications connected to Firebase, Supabase, and backend REST APIs.',
      stack: ['Flutter', 'Dart', 'Firebase', 'Supabase'],
    },
    {
      icon: <FaBrain className="text-base" />,
      title: 'Applied Machine Learning',
      description:
        'Python audio processing using MFCC feature extraction with an SVM classifier for speech articulation screening.',
      stack: ['Python', 'MFCC', 'SVM'],
    },
  ];

  const facts = [
    { label: 'Current Role', value: 'Junior Java Developer, eConceptions' },
    { label: 'Education', value: 'BS Software Engineering, COMSATS' },
    { label: 'Location', value: 'Wah Cantt, Pakistan' },
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-32 px-6 sm:px-8"
      aria-label="About Muhammad Ayan Khan"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle title="About Me" />

        {/* Uniform Single-Surface Architectural Split (7 / 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <ScrollReveal className="lg:col-span-7 flex" direction="up" once={true}>
            <Card
              className="w-full h-full !p-7 sm:!p-8 group"
              contentClassName="flex flex-col justify-between gap-10"
              tilt={true}
            >
              <div className="space-y-5 preserve-3d">
                <h3 className="text-text-primary text-2xl sm:text-[1.65rem] font-display font-medium leading-[1.32] tracking-[-0.02em] text-balance [transform:translateZ(16px)]">
                  Software engineer building Java, Spring Boot, and Groovy/Grails services, alongside Flutter mobile applications.
                </h3>

                <div className="space-y-4 text-text-secondary text-[15px] sm:text-base leading-[1.7] max-w-[58ch] [transform:translateZ(10px)]">
                  <p>
                    At <span className="text-text-primary font-semibold">eConceptions</span>, I work as a Junior Java Developer on backend services for a telecom subscription platform covering billing, subscription lifecycle, SMS notifications, and payment integrations, alongside migrating legacy Groovy and Grails services to Spring Boot and Java 21.
                  </p>
                  <p>
                    I also contributed to the <span className="text-text-primary font-semibold">NTS</span> online assessment portal and build cross-platform mobile apps in Flutter. My final year project, <span className="text-accent font-semibold">ArticuliCare</span>, pairs a Flutter app with a Python speech screening backend built around MFCC audio features and an SVM classifier.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-border preserve-3d">
                {facts.map((fact) => (
                  <div key={fact.label} className="[transform:translateZ(12px)]">
                    <p className="text-xs font-medium text-text-tertiary mb-1">{fact.label}</p>
                    <p className="text-sm font-medium text-text-primary leading-snug">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </ScrollReveal>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {disciplines.map((item, index) => (
              <ScrollReveal
                key={item.title}
                className="flex-1 flex"
                delay={0.04 + index * 0.04}
                direction="up"
                once={true}
              >
                <Card
                  className="w-full h-full !p-6 group"
                  contentClassName="flex flex-col justify-between gap-4"
                  tilt={true}
                >
                  <div className="flex items-start gap-4 preserve-3d">
                    <div
                      className="w-10 h-10 rounded-[10px] bg-black/[0.03] dark:bg-white/[0.04] border border-border flex items-center justify-center text-text-secondary group-hover:text-accent group-hover:border-accent/40 shrink-0 transition-colors duration-200 [transform:translateZ(18px)]"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0 [transform:translateZ(12px)]">
                      <h3 className="text-base font-display font-semibold text-text-primary tracking-tight mb-1">
                        {item.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-[1.6]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pl-14 [transform:translateZ(10px)]">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-xs font-medium text-text-secondary bg-black/[0.03] dark:bg-white/[0.04] border border-border"
                      >
                        {tech}
                      </span>
                    ))}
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
