'use client';

import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import ScrollReveal from '../effects/ScrollReveal';

export default function Experience() {
  const experiences = [
    {
      role: 'Junior Java Developer',
      company: 'eConceptions',
      location: 'Pakistan',
      period: 'Jul 2025 - Present',
      description: [
        'Develop and maintain backend services for a telecom subscription platform handling billing, subscription lifecycle workflows, SMS notifications, and payment integrations',
        'Contribute to migrating legacy Groovy and Grails services to Spring Boot and Java 21 while maintaining SOAP and REST API integrations',
        'Collaborate with frontend and mobile engineers to keep backend API contracts and service workflows aligned',
      ],
    },
    {
      role: 'Flutter Development Intern',
      company: 'Pakistan Ordnance Factories (POF)',
      location: 'Wah Cantt',
      period: 'Summer 2024',
      description: [
        'Led a 3-person intern team to build an internal Flutter prototype application',
        'Integrated a Firebase backend with responsive screens and delivered the working prototype in 6 weeks',
        'Coordinated team code reviews and structured weekly sprint task breakdowns',
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 md:py-32 px-6 sm:px-8"
      aria-label="Work experience: Junior Java Developer at eConceptions"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Work Experience"
          subtitle="Backend engineering in Java, Spring Boot, and Groovy/Grails alongside Flutter mobile development"
        />

        {/* Asymmetric 12-Col Architectural Timeline */}
        <div className="relative space-y-8 md:space-y-10">
          <div
            className="hidden lg:block absolute left-[33.333%] top-4 bottom-4 w-px bg-border -translate-x-1/2"
            aria-hidden="true"
          />

          {experiences.map((exp, index) => (
            <ScrollReveal key={exp.company} delay={index * 0.08} once={true} direction="up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
                <div className="lg:col-span-4 lg:text-right lg:pr-8 pt-1">
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-surface/90 border border-border text-xs font-body font-medium tabular-nums text-text-primary shadow-[var(--shadow-sm)]">
                    {exp.period}
                  </span>
                  <p className="text-accent font-display font-semibold text-lg mt-3">
                    {exp.company}
                  </p>
                  <p className="text-text-tertiary text-sm mt-0.5">{exp.location}</p>
                </div>

                <div className="lg:col-span-8 relative">
                  <span
                    className="hidden lg:block absolute -left-[2.55rem] top-7 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-bg"
                    aria-hidden="true"
                  />

                  <Card tilt={true} className="group">
                    <div className="preserve-3d">
                      <h3 className="text-xl md:text-2xl font-display font-semibold text-text-primary tracking-tight mb-5 [transform:translateZ(18px)]">
                        {exp.role}
                      </h3>

                      <ul className="space-y-3 [transform:translateZ(12px)]">
                        {exp.description.map((item, i) => (
                          <li
                            key={i}
                            className="text-text-secondary text-sm md:text-base leading-relaxed flex items-start gap-3"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-accent/80 mt-2.5 flex-shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
