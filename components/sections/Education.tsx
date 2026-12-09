'use client';

import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import ScrollReveal from '../effects/ScrollReveal';
import { FaGraduationCap, FaStar } from 'react-icons/fa';

export default function Education() {
  const courses = [
    'Software Engineering',
    'Database Systems',
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Mobile App Development',
    'Web Development',
    'AI Fundamentals',
    'Human-Computer Interaction',
  ];

  return (
    <section
      id="education"
      className="py-24 md:py-32 px-6 sm:px-8"
      aria-label="Education: BS Software Engineering from COMSATS University"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Education"
          subtitle="Academic foundation in software engineering, database systems, and applied machine learning"
        />

        <ScrollReveal once={true}>
          <Card tilt={true} className="group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start preserve-3d">
              {/* Left Credential Column (5 cols) */}
              <div className="lg:col-span-5 space-y-5 lg:border-r lg:border-border lg:pr-10">
                <div
                  className="w-12 h-12 bg-black/[0.03] dark:bg-white/[0.04] border border-border rounded-xl flex items-center justify-center text-text-secondary group-hover:text-accent text-xl transition-colors duration-200 [transform:translateZ(24px)]"
                  aria-hidden="true"
                >
                  <FaGraduationCap />
                </div>

                <div className="[transform:translateZ(18px)]">
                  <h3 className="text-2xl md:text-3xl font-display font-semibold text-text-primary leading-tight tracking-tight mb-2">
                    Bachelor of Science in Software Engineering
                  </h3>
                  <p className="text-accent text-base font-medium">
                    COMSATS University Islamabad, Wah Campus
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1 [transform:translateZ(16px)]">
                  <span className="px-3.5 py-1.5 rounded-lg bg-black/[0.03] dark:bg-white/[0.04] border border-border text-xs font-body font-medium tabular-nums text-text-primary">
                    2021 - 2025
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-black/[0.03] dark:bg-white/[0.04] border border-border text-xs font-body font-semibold tabular-nums text-text-primary">
                    <FaStar className="text-accent text-xs" aria-hidden="true" />
                    CGPA 3.52
                  </span>
                </div>

                <div className="pt-4 border-t border-border [transform:translateZ(14px)]">
                  <p className="text-xs font-medium text-text-tertiary mb-1">Languages</p>
                  <p className="text-sm font-medium text-text-primary">
                    English (Professional working proficiency), Urdu (Native)
                  </p>
                </div>
              </div>

              {/* Right Research & Coursework Column (7 cols) */}
              <div className="lg:col-span-7 space-y-8">
                <div className="p-5 rounded-xl bg-black/[0.025] dark:bg-white/[0.03] border border-border [transform:translateZ(18px)]">
                  <p className="text-xs font-medium text-accent mb-1.5">Final Year Project</p>
                  <h4 className="text-lg font-display font-semibold text-text-primary mb-2">
                    ArticuliCare
                  </h4>
                  <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                    Flutter mobile application for speech articulation screening using MFCC audio features with an SVM classifier, Firebase authentication, and Supabase storage.
                  </p>
                </div>

                <div className="[transform:translateZ(16px)]">
                  <h4 className="text-sm font-semibold text-text-primary mb-3.5">
                    Core Coursework
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {courses.map((course) => (
                      <span key={course} className="tag text-xs">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  );
}
