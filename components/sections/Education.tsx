'use client';

import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import ScrollReveal from '../effects/ScrollReveal';
import { FaGraduationCap, FaStar } from 'react-icons/fa';

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32 px-6 sm:px-8" aria-label="Education — BS Software Engineering from COMSATS University">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Education"
          subtitle="Academic foundation in software engineering and computer science"
        />

        <ScrollReveal once={false}>
          <Card tilt={true} className="mb-6 group">
            <div className="flex items-start gap-4 mb-6 preserve-3d">
              <div className="w-11 h-11 bg-black/[0.03] dark:bg-white/[0.04] border border-border rounded-xl flex items-center justify-center text-text-secondary group-hover:text-accent text-xl shrink-0 transition-colors duration-200 [transform:translateZ(24px)]">
                <FaGraduationCap />
              </div>
              <div className="flex-1 [transform:translateZ(18px)]">
                <h3 className="text-xl md:text-2xl font-display font-semibold text-text-primary mb-1 tracking-tight">
                  Bachelor of Science in Software Engineering
                </h3>
                <p className="text-accent text-base font-medium mb-2">
                  COMSATS University Islamabad, Wah Campus
                </p>
                <div className="flex flex-wrap gap-4 text-text-secondary text-xs font-body font-medium tabular-nums">
                  <span>2021 – 2025</span>
                  <span className="flex items-center gap-1.5 text-text-primary font-semibold">
                    <FaStar className="text-accent text-xs" />
                    CGPA: 3.52
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-5 border-t border-border preserve-3d">
              <div className="[transform:translateZ(14px)]">
                <h4 className="text-sm font-semibold text-text-primary mb-1">Final Year Project</h4>
                <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                  <span className="text-accent font-medium">ArticuliCare</span> – AI-powered Flutter app for articulation disorder detection using Supabase & TFLite
                </p>
              </div>

              <div className="[transform:translateZ(16px)]">
                <h4 className="text-sm font-semibold text-text-primary mb-3">Key Courses</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Mobile App Development",
                    "Software Engineering",
                    "Database Systems",
                    "AI Fundamentals",
                    "Human-Computer Interaction",
                    "Web Development",
                    "Data Structures & Algorithms",
                    "Object-Oriented Programming"
                  ].map((course, index) => (
                    <span key={index} className="tag text-xs">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </ScrollReveal>

        <ScrollReveal delay={0.1} once={false} className="text-center">
          <div className="inline-block px-4 py-2 rounded-lg bg-surface border border-border text-xs text-text-tertiary">
            <span className="text-text-primary font-medium">Languages:</span> English (Fluent), Urdu (Native)
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
