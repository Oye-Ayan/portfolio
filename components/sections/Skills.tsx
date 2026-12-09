'use client';

import TextReveal from '../effects/TextReveal';
import ScrollReveal from '../effects/ScrollReveal';
import {
  SiFlutter,
  SiDart,
  SiFirebase,
  SiSupabase,
  SiPython,
  SiMysql,
  SiGit,
  SiAndroidstudio,
  SiFigma,
  SiPostman,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiSpringboot,
  SiApachegroovy,
} from 'react-icons/si';
import { FaJava, FaExchangeAlt, FaWaveSquare, FaCubes } from 'react-icons/fa';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Backend',
      skills: [
        { name: 'Java (Java 21)', icon: <FaJava /> },
        { name: 'Spring Boot', icon: <SiSpringboot /> },
        { name: 'Groovy', icon: <SiApachegroovy /> },
        { name: 'Grails', icon: <FaCubes /> },
        { name: 'SOAP / REST APIs', icon: <FaExchangeAlt /> },
        { name: 'MySQL', icon: <SiMysql /> },
      ],
    },
    {
      title: 'Mobile',
      skills: [
        { name: 'Flutter', icon: <SiFlutter /> },
        { name: 'Dart', icon: <SiDart /> },
        { name: 'Firebase', icon: <SiFirebase /> },
        { name: 'Supabase', icon: <SiSupabase /> },
      ],
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: <SiReact /> },
        { name: 'Next.js', icon: <SiNextdotjs /> },
        { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
      ],
    },
    {
      title: 'ML',
      skills: [
        { name: 'Python', icon: <SiPython /> },
        { name: 'MFCC / SVM', icon: <FaWaveSquare /> },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', icon: <SiGit /> },
        { name: 'Postman', icon: <SiPostman /> },
        { name: 'Android Studio', icon: <SiAndroidstudio /> },
        { name: 'Figma', icon: <SiFigma /> },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 md:py-32 px-6 sm:px-8"
      aria-label="Technical skills: Java, Spring Boot, Groovy, Grails, SOAP, REST, Flutter, React, Python"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 md:mb-16">
          <TextReveal
            as="h2"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-[-0.025em] text-text-primary leading-[1.06] mb-4"
          >
            Technical Stack
          </TextReveal>
          <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-xl">
            Core backend, mobile, frontend, machine learning, and engineering tools used across production and project work
          </p>
        </div>

        <div className="border-t border-border">
          {skillCategories.map((category, catIndex) => (
            <ScrollReveal key={category.title} delay={catIndex * 0.04} once={true}>
              <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-5 md:gap-10 py-8 border-b border-border items-start">
                <h3 className="text-sm font-semibold text-text-tertiary pt-2">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-surface/85 border border-border shadow-[var(--shadow-sm)] hover:border-accent/45 hover:-translate-y-0.5 transition-[border-color,transform,background-color] duration-200 group cursor-default"
                    >
                      <span
                        className="w-[18px] h-[18px] flex items-center justify-center text-base text-text-tertiary group-hover:text-accent transition-colors duration-200"
                        aria-hidden="true"
                      >
                        {skill.icon}
                      </span>
                      <span className="text-text-primary text-sm font-medium">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
