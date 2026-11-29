'use client';

import { Brain, Database, Smartphone, Code2, Lightbulb, Award } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../effects/ScrollReveal';
import ExpandingCards, { type ExpandingCardItem } from '../ui/expanding-cards';

// ─── Certification Data ──────────────────────────────────────────────────────
const certifications: ExpandingCardItem[] = [
  {
    id: 'ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    description:
      'Validated knowledge in core Artificial Intelligence concepts, machine learning algorithms, deep learning architectures, computer vision, and ethical AI deployment.',
    imgSrc: '/certifications/ibm_cred.webp',
    icon: Brain,
  },
  {
    id: 'big-data',
    title: 'Big Data 101',
    description:
      'Foundational mastery in Big Data architecture, distributed storage, Hadoop ecosystem, MapReduce processing framework, and data analytics pipelines.',
    imgSrc: '/certifications/bigdata101_preview-1.webp',
    icon: Database,
  },
  {
    id: 'flutter-internship',
    title: 'POF Internship in Flutter',
    description:
      'Official recognition for leading cross-platform Flutter application development, Firebase integration, and Agile sprint execution.',
    imgSrc: '/certifications/pof_certificate.webp',
    icon: Smartphone,
    date: 'Summer 2024',
  },
  {
    id: 'ml-python',
    title: 'Machine Learning & Python',
    description:
      'Applied Machine Learning and Python project demonstrating end-to-end data analysis, model training, and evaluation pipelines.',
    imgSrc: '/certifications/Ml&Python.webp',
    icon: Code2,
  },
  {
    id: 'emotional-intelligence',
    title: 'Emotional Intelligence',
    description:
      'Developed essential soft skills in emotional intelligence, self-awareness, empathy, and effective communication through Deloitte\'s WorldClass initiative.',
    imgSrc: '/certifications/deloitte.webp',
    icon: Lightbulb,
  },
  {
    id: 'effective-leadership',
    title: 'Effective Leadership',
    description:
      'Completed the Deloitte WorldClass Module on Effective Leadership, focusing on strategic leadership principles, impactful problem-solving, and driving sustainable societal outcomes.',
    imgSrc: '/certifications/effective_leadership_deloitte.webp',
    icon: Award,
    date: 'September 2026',
  },
];

// ─── Section Component ───────────────────────────────────────────────────────

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 md:py-32 px-6 sm:px-8"
      aria-label="Professional certifications and credentials"
    >
      <div className="max-w-5xl mx-auto">
        {/* ── Header (portfolio-standard SectionTitle) ── */}
        <SectionTitle
          title="Certifications & Credentials"
          subtitle="Verified technical certifications across artificial intelligence, big data, and mobile engineering"
        />

        {/* ── Expanding Cards Accordion ── */}
        <ScrollReveal delay={0.1} direction="up">
          <ExpandingCards
            items={certifications}
            defaultOpenIndex={0}
            className="h-[350px] sm:h-[400px] md:h-[450px] lg:h-[480px]"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
