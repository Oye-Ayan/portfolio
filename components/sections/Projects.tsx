'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiArrowUpRight, FiMaximize2, FiMail } from 'react-icons/fi';
import ScrollReveal from '../effects/ScrollReveal';
import TextReveal from '../effects/TextReveal';
import HorizontalScrollCarousel from '../effects/HorizontalScrollCarousel';
import TiltCard from '../effects/TiltCard';
import type { ProjectShowcaseData } from '../ui/ProjectShowcase';

const ProjectShowcase = dynamic(() => import('../ui/ProjectShowcase'), { ssr: false });

const CONTACT_EMAIL = 'ayan.dev@yahoo.com';

const articuliCareImages = [
  '/fyp_interface/IMG-20250508-WA0011.webp', '/fyp_interface/IMG-20250508-WA0012.webp',
  '/fyp_interface/IMG-20250508-WA0013.webp', '/fyp_interface/IMG-20250508-WA0015.webp',
  '/fyp_interface/IMG-20250508-WA0016.webp', '/fyp_interface/IMG-20250508-WA0019.webp',
  '/fyp_interface/IMG-20250519-WA0003.webp', '/fyp_interface/IMG-20250519-WA0004.webp',
  '/fyp_interface/IMG-20250519-WA0005.webp', '/fyp_interface/IMG-20250519-WA0006.webp',
  '/fyp_interface/IMG-20250519-WA0007.webp', '/fyp_interface/IMG-20250519-WA0008.webp',
  '/fyp_interface/IMG-20250519-WA0009.webp', '/fyp_interface/IMG-20250519-WA0010.webp',
  '/fyp_interface/IMG-20250519-WA0011.webp', '/fyp_interface/IMG-20250519-WA0012.webp',
  '/fyp_interface/IMG-20250519-WA0013.webp', '/fyp_interface/IMG-20250519-WA0014.webp',
  '/fyp_interface/IMG-20250519-WA0015.webp', '/fyp_interface/IMG-20250519-WA0016.webp',
  '/fyp_interface/IMG-20250519-WA0017.webp', '/fyp_interface/IMG-20250519-WA0018.webp',
  '/fyp_interface/IMG-20250519-WA0019.webp', '/fyp_interface/IMG-20250519-WA0020.webp',
  '/fyp_interface/IMG-20250519-WA0021.webp',
];

const loanApprovalImages = [
  '/loan_approval_interface/main.webp',
  '/loan_approval_interface/validation.webp',
  '/loan_approval_interface/approve.webp',
  '/loan_approval_interface/reject.webp',
];

const apparelStoreImages = [
  '/ayan_apparel_interface/register.webp',
  '/ayan_apparel_interface/login.webp',
  '/ayan_apparel_interface/homepage.webp',
  '/ayan_apparel_interface/shop.webp',
  '/ayan_apparel_interface/cart1.webp',
  '/ayan_apparel_interface/cart.webp',
  '/ayan_apparel_interface/checkout.webp',
  '/ayan_apparel_interface/order_confirmation.webp',
  '/ayan_apparel_interface/user_account.webp',
  '/ayan_apparel_interface/user_orders.webp',
  '/ayan_apparel_interface/user_payment.webp',
  '/ayan_apparel_interface/wishlist.webp',
  '/ayan_apparel_interface/aboutus.webp',
  '/ayan_apparel_interface/blog.webp',
  '/ayan_apparel_interface/contactus.webp',
  '/ayan_apparel_interface/delete_account.webp',
];

const chatMateImages = [
  '/chatMate_interface/ChatMatelayout.webp',
  '/chatMate_interface/preview_chatmate.webp',
];

const dipStoreImages = [
  '/dipstore_interface/dipstoresplash.webp',
  '/dipstore_interface/dipstorelogin.webp',
  '/dipstore_interface/shop.webp',
  '/dipstore_interface/account.webp',
];

const bmsImages = [
  '/bms_interface/bank_register.webp',
  '/bms_interface/bank_login.webp',
  '/bms_interface/bank_mainpage.webp',
  '/bms_interface/success_transfer.webp',
  '/bms_interface/withdraw_success.webp',
  '/bms_interface/acc_notfound.webp',
];

const ntsImages = [
  '/nts_interface/login_nts.webp',
  '/nts_interface/register_nts.webp',
  '/nts_interface/user_dashboard_nts.webp',
  '/nts_interface/mock_test_dashboard_nts.webp',
  '/nts_interface/mock_test_nts.webp',
  '/nts_interface/user_test_viloation_nts.webp',
  '/nts_interface/user_violation_attempt.webp',
  '/nts_interface/user_test_summary_nts.webp',
];

interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  role: string;
  platform: string;
  tags: string[];
  badge?: string;
  enterprise?: boolean;
  image: string;
  demo?: string;
  demoLabel?: string;
  isMailto?: boolean;
  github?: string;
  caseStudyImages: string[];
  isMobileLayout: boolean;
  caseStudy?: {
    problem: string;
    role: string;
    challenge: string;
    result: string;
  };
}

const projects: ProjectItem[] = [
  {
    title: 'NTS Online Testing & Assessment Portal',
    subtitle: 'Enterprise Assessment Platform, eConceptions',
    description:
      'Online testing and assessment portal built with Spring Boot REST APIs, React, and Vite, covering timed exam sessions, browser integrity checks, mock tests, and automated scoring.',
    role: 'Backend & Full-Stack Engineer (eConceptions)',
    platform: 'Web Application',
    tags: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'React'],
    badge: 'Lead Case Study',
    enterprise: true,
    image: '/projects/nts.webp',
    demo: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('NTS Demo Access Request')}`,
    demoLabel: 'Request Access',
    isMailto: true,
    caseStudyImages: ntsImages,
    isMobileLayout: false,
    caseStudy: {
      problem: 'High contention during concurrent timed candidate exams.',
      role: 'Spring Boot APIs, database indexing, batch submission processing, and test flows.',
      challenge: 'Maintaining session integrity and instant scoring under heavy load.',
      result: 'Scaled throughput from ~1,000 to ~15,000 concurrent candidates per session.',
    },
  },
  {
    title: 'ArticuliCare',
    subtitle: 'Final Year Project, COMSATS University',
    description:
      'Speech articulation screening application pairing a Flutter mobile client with a Python backend using MFCC audio feature extraction and an SVM classifier, backed by Firebase and Supabase.',
    role: 'Lead Developer & ML Integrator',
    platform: 'Mobile + Python ML Backend',
    tags: ['Flutter', 'Dart', 'Python', 'MFCC / SVM', 'Firebase', 'Supabase'],
    badge: 'Lead Case Study',
    image: '/projects/articulicare_main.webp',
    demo: 'https://youtu.be/BXg7ROtlc-M?si=Ruo2QvH0yKmTkV1t',
    demoLabel: 'Watch Demo',
    github: 'https://github.com/Oye-Ayan/Articu',
    caseStudyImages: articuliCareImages,
    isMobileLayout: true,
    caseStudy: {
      problem: 'Early articulation screening is often limited to in-person specialist visits.',
      role: 'Flutter app, Firebase auth, Supabase storage, and Python MFCC + SVM integration.',
      challenge: 'Consistent audio capture and clear screening feedback from the classifier.',
      result: 'Delivered an end-to-end mobile screening workflow for BS final year evaluation.',
    },
  },
  {
    title: 'Loan Approval Prediction',
    subtitle: 'Machine Learning Web App',
    description:
      'Streamlit application built with Python to evaluate loan approval likelihood from structured applicant financial inputs.',
    role: 'Developer',
    platform: 'Web Application',
    tags: ['Python', 'Streamlit', 'Scikit-Learn'],
    badge: 'Other Project',
    image: '/projects/loan-prediction.webp',
    github: 'https://github.com/Oye-Ayan/Loan-Approval-',
    caseStudyImages: loanApprovalImages,
    isMobileLayout: false,
  },
  {
    title: 'Apparel Store E-commerce',
    subtitle: 'Full-Stack Academic Project',
    description:
      'Full-stack Laravel e-commerce platform featuring product catalog, shopping cart, checkout flow, wishlist, and order management.',
    role: 'Full-Stack Developer',
    platform: 'Web Application',
    tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    badge: 'Other Project',
    image: '/projects/ecommerce.webp',
    github: 'https://github.com/Oye-Ayan/ayan-apparel-Ecommerce',
    caseStudyImages: apparelStoreImages,
    isMobileLayout: false,
  },
  {
    title: 'Bank Management System',
    subtitle: 'Java Desktop Application',
    description:
      'Desktop banking software built with Java Swing and MySQL supporting authenticated login, transfers, withdrawals, and account lookup.',
    role: 'Java Developer',
    platform: 'Desktop Application',
    tags: ['Java', 'Swing', 'MySQL'],
    badge: 'Other Project',
    image: '/projects/banking_app.webp',
    github: 'https://github.com/Oye-Ayan/Bank-Management-System',
    caseStudyImages: bmsImages,
    isMobileLayout: false,
  },
  {
    title: 'Dip Store UI',
    subtitle: 'Mobile UI/UX Design',
    description:
      'Figma interface concept for a mobile e-commerce application focused on clean layout hierarchy and checkout clarity.',
    role: 'UI/UX Designer',
    platform: 'Figma Prototype',
    tags: ['Figma', 'UI/UX', 'HCI'],
    badge: 'Other Project',
    image: '/projects/DipStore.webp',
    demo: 'https://www.figma.com/design/LSSVf2YNsTLvAya7Cyerel/Dipstore?node-id=0-1&t=e4bICOSXtuUkNRtX-1',
    demoLabel: 'View Figma',
    caseStudyImages: dipStoreImages,
    isMobileLayout: true,
  },
  {
    title: 'ChatMate AI',
    subtitle: 'Conversational Bot Prototype',
    description:
      'Custom conversational assistant built on Botpress with structured dialog flows, intent routing, and fallback handling.',
    role: 'Developer',
    platform: 'Web Widget',
    tags: ['Botpress', 'NLP'],
    badge: 'Other Project',
    image: '/projects/chatMate.webp',
    caseStudyImages: chatMateImages,
    isMobileLayout: false,
  },
];

/**
 * Clean, single-surface image trigger without double background boxes.
 * Shimmer shows strictly while downloading and unmounts immediately onLoad.
 */
function ProjectBanner({
  src,
  alt,
  onInspect,
}: {
  src: string;
  alt: string;
  onInspect: () => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={onInspect}
      aria-label={`Inspect screenshots for ${alt}`}
      className="relative block w-full aspect-[16/10] border-b border-border overflow-hidden group/img cursor-pointer text-left shrink-0 bg-bg-alt/60 dark:bg-black/30"
    >
      {!loaded && (
        <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />
      )}

      <div className="absolute inset-0 p-5 flex items-center justify-center">
        <div className="relative w-full h-full">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 320px, (max-width: 1024px) 420px, 460px"
            onLoad={() => setLoaded(true)}
            className={`object-contain transition-[opacity,transform] duration-500 ease-out group-hover/img:scale-[1.03] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
            quality={85}
          />
        </div>
      </div>

      <div className="absolute inset-0 bg-black/45 dark:bg-black/55 opacity-0 group-hover/img:opacity-100 group-focus-visible/img:opacity-100 transition-opacity duration-200 flex items-center justify-center z-20 backdrop-blur-[2px]">
        <span className="flex items-center gap-2 font-medium text-xs sm:text-sm bg-surface/95 text-text-primary border border-border px-3.5 py-2 rounded-lg shadow-[var(--shadow-sm)]">
          <FiMaximize2 className="text-sm text-accent" aria-hidden="true" />
          Inspect Screenshots
        </span>
      </div>
    </button>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectShowcaseData | null>(null);

  const openCaseStudy = (project: ProjectItem) => {
    setActiveProject({
      title: project.title,
      subtitle: project.subtitle,
      description: project.caseStudy
        ? `${project.description} Result: ${project.caseStudy.result}`
        : project.description,
      role: project.role,
      platform: project.platform,
      tags: project.tags,
      demo: project.demo,
      demoLabel: project.demoLabel,
      github: project.github,
      images: project.caseStudyImages,
      isMobileLayout: project.isMobileLayout,
      enterprise: project.enterprise,
    });
  };

  return (
    <>
      <ProjectShowcase
        isOpen={!!activeProject}
        onClose={() => setActiveProject(null)}
        project={activeProject}
      />

      <section
        id="projects"
        className="pt-24 md:pt-32 pb-16"
        aria-label="Featured projects and case studies by Muhammad Ayan Khan"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-6 md:mb-8">
          <TextReveal
            as="h2"
            className="text-xs font-medium tracking-[0.01em] text-accent mb-3"
          >
            Selected Work
          </TextReveal>
          <TextReveal
            as="h3"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-text-primary tracking-[-0.025em] leading-[1.06] mb-4"
          >
            Projects & Case Studies
          </TextReveal>
          <ScrollReveal once={true} delay={0.08}>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-2xl">
              Lead backend and mobile case studies first, followed by earlier web, desktop, and design work
            </p>
          </ScrollReveal>
        </div>

        {/* Uniform Single-Surface Cards inside Dual Horizontal + Vertical Scroll Carousel */}
        <HorizontalScrollCarousel>
          {projects.map((project) => (
            <TiltCard
              key={project.title}
              tiltStrength={3.5}
              className="w-[320px] sm:w-[420px] lg:w-[460px] flex-shrink-0"
            >
              <article className="w-full h-full flex flex-col glass-3d rounded-2xl overflow-hidden preserve-3d">
                <ProjectBanner
                  src={project.image}
                  alt={project.title}
                  onInspect={() => openCaseStudy(project)}
                />

                <div className="p-6 flex flex-col flex-1 preserve-3d">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <p
                      className={`text-xs font-medium truncate ${
                        project.caseStudy ? 'text-accent' : 'text-text-tertiary'
                      }`}
                    >
                      {project.subtitle}
                    </p>
                    {project.badge && (
                      <span className="text-[11px] font-medium text-text-secondary bg-black/[0.04] dark:bg-white/[0.06] border border-border px-2 py-0.5 rounded-md shrink-0">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <h4 className="text-xl font-display font-semibold text-text-primary mb-3 tracking-tight [transform:translateZ(14px)]">
                    {project.title}
                  </h4>

                  {project.caseStudy ? (
                    <dl className="space-y-2 text-xs sm:text-[13px] mb-5 flex-1 [transform:translateZ(10px)]">
                      <div>
                        <dt className="inline font-semibold text-text-primary">Problem: </dt>
                        <dd className="inline text-text-secondary">{project.caseStudy.problem}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-text-primary">Role: </dt>
                        <dd className="inline text-text-secondary">{project.caseStudy.role}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-text-primary">Challenge: </dt>
                        <dd className="inline text-text-secondary">{project.caseStudy.challenge}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-text-primary">Result: </dt>
                        <dd className="inline text-text-primary font-medium">{project.caseStudy.result}</dd>
                      </div>
                    </dl>
                  ) : (
                    <p className="text-sm text-text-secondary leading-relaxed mb-5 flex-1">
                      {project.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 text-xs font-medium text-text-secondary bg-black/[0.03] dark:bg-white/[0.04] border border-border rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Sibling Interactive Controls (Zero Nested Links) */}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
                    <div className="flex flex-wrap items-center gap-4">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target={project.isMailto ? undefined : '_blank'}
                          rel={project.isMailto ? undefined : 'noopener noreferrer'}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-text-primary transition-colors duration-150"
                        >
                          {project.isMailto ? (
                            <FiMail className="text-base" aria-hidden="true" />
                          ) : (
                            <FiExternalLink className="text-base" aria-hidden="true" />
                          )}
                          {project.demoLabel}
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-accent transition-colors duration-150"
                        >
                          <FaGithub className="text-base" aria-hidden="true" />
                          {project.caseStudy ? 'Source Code' : 'GitHub'}
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openCaseStudy(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors duration-150 cursor-pointer"
                    >
                      Screens ({project.caseStudyImages.length})
                      <FiArrowUpRight className="text-sm" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}

          {/* Uniform Final GitHub Archive Card */}
          <TiltCard
            tiltStrength={3.5}
            className="w-[320px] sm:w-[420px] lg:w-[460px] flex-shrink-0"
          >
            <a
              href="https://github.com/Oye-Ayan"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-full flex flex-col items-center justify-center text-center gap-5 glass-3d rounded-2xl p-8 group preserve-3d"
            >
              <span className="w-14 h-14 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-border flex items-center justify-center group-hover:border-accent/45 transition-colors duration-200 [transform:translateZ(20px)]">
                <FaGithub className="text-2xl text-text-secondary group-hover:text-text-primary transition-colors duration-200" />
              </span>
              <div className="[transform:translateZ(14px)]">
                <h4 className="text-xl font-display font-semibold text-text-primary tracking-tight mb-2">
                  More on GitHub
                </h4>
                <p className="text-text-secondary text-sm leading-relaxed font-body max-w-[26ch]">
                  Explore additional repositories, experiments, and code
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent group-hover:text-text-primary transition-colors duration-150 [transform:translateZ(16px)]">
                View Profile <FiArrowUpRight className="text-base" aria-hidden="true" />
              </span>
            </a>
          </TiltCard>
        </HorizontalScrollCarousel>
      </section>
    </>
  );
}
