'use client';

import { Brain, Database, Smartphone, Code2, Lightbulb, Award } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../effects/ScrollReveal';
import ExpandingCards, { type ExpandingCardItem } from '../ui/expanding-cards';

// Technical certificates listed first; issue dates are shown directly on each certificate image.
const certifications: ExpandingCardItem[] = [
  {
    id: 'ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    description:
      'Covers core machine learning concepts, neural networks, computer vision basics, and responsible AI practices.',
    imgSrc: '/certifications/ibm_cred.webp',
    icon: Brain,
  },
  {
    id: 'big-data',
    title: 'Big Data 101',
    // TODO: add issuer name if you want it shown outside the certificate image
    description:
      'Introductory coursework on distributed data storage, Hadoop fundamentals, and batch data processing concepts.',
    imgSrc: '/certifications/bigdata101_preview-1.webp',
    icon: Database,
  },
  {
    id: 'ml-python',
    title: 'Machine Learning & Python',
    // TODO: add issuer name if you want it shown outside the certificate image
    description:
      'Hands-on Python coursework covering data preprocessing, supervised model training, and evaluation.',
    imgSrc: '/certifications/Ml&Python.webp',
    icon: Code2,
  },
  {
    id: 'flutter-internship',
    title: 'POF Internship in Flutter',
    issuer: 'Pakistan Ordnance Factories (POF)',
    date: 'Summer 2024',
    description:
      'Completion certificate for the 6-week summer internship building an internal Flutter and Firebase prototype.',
    imgSrc: '/certifications/pof_certificate.webp',
    icon: Smartphone,
  },
  {
    id: 'emotional-intelligence',
    title: 'Emotional Intelligence',
    issuer: 'Deloitte',
    description:
      'Deloitte WorldClass module covering team communication, empathy, and workplace collaboration.',
    imgSrc: '/certifications/deloitte.webp',
    icon: Lightbulb,
  },
  {
    id: 'effective-leadership',
    title: 'Effective Leadership',
    issuer: 'Deloitte',
    date: 'September 2026',
    description:
      'Deloitte WorldClass module covering team leadership, decision-making, and structured problem-solving.',
    imgSrc: '/certifications/effective_leadership_deloitte.webp',
    icon: Award,
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 md:py-32 px-6 sm:px-8"
      aria-label="Certifications and credentials"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Certifications & Credentials"
          subtitle="Technical certifications and completion certificates, click any card to inspect the full certificate"
        />

        <ScrollReveal delay={0.06} direction="up" once={true}>
          <ExpandingCards
            items={certifications}
            defaultOpenIndex={0}
            className="h-[360px] sm:h-[420px] md:h-[460px] lg:h-[500px]"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
