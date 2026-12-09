import dynamic from 'next/dynamic';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import JsonLd from '@/components/seo/JsonLd';
import FloatingNav from '@/components/ui/FloatingNav';
import ScrollToTop from '@/components/ui/ScrollToTop';
import DeferredDecorativeEffects from '@/components/effects/DeferredDecorativeEffects';
import {
  SkillsSkeleton,
  ProjectsSkeleton,
  ExperienceSkeleton,
  EducationSkeleton,
  CertificationsSkeleton,
  ContactSkeleton,
} from '@/components/ui/SectionSkeletons';

// Code-split below-the-fold sections with exact-geometry architectural skeletons
// so low-bandwidth visitors get instant Hero + About paint and zero layout shift.
const Skills = dynamic(() => import('@/components/sections/Skills'), {
  loading: () => <SkillsSkeleton />,
});

const Projects = dynamic(() => import('@/components/sections/Projects'), {
  loading: () => <ProjectsSkeleton />,
});

const Experience = dynamic(() => import('@/components/sections/Experience'), {
  loading: () => <ExperienceSkeleton />,
});

const Education = dynamic(() => import('@/components/sections/Education'), {
  loading: () => <EducationSkeleton />,
});

const Certifications = dynamic(() => import('@/components/sections/Certifications'), {
  loading: () => <CertificationsSkeleton />,
});

const Contact = dynamic(() => import('@/components/sections/Contact'), {
  loading: () => <ContactSkeleton />,
});

export default function Home() {
  return (
    <>
      <JsonLd />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-accent focus:text-white dark:focus:text-dark focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />
      <FloatingNav />
      <DeferredDecorativeEffects />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative w-full max-w-full overflow-x-clip outline-none"
        role="main"
        aria-label="Muhammad Ayan Khan Backend Software Engineer Portfolio"
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <ScrollToTop />
    </>
  );
}
