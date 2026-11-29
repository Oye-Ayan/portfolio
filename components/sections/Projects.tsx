'use client';

import ScrollReveal from '../effects/ScrollReveal';
import TextReveal from '../effects/TextReveal';
import HorizontalScrollCarousel from '../effects/HorizontalScrollCarousel';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiArrowUpRight, FiMaximize2 } from 'react-icons/fi';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import type { ProjectShowcaseData } from '../ui/ProjectShowcase';
import TiltCard from '../effects/TiltCard';
import Image from 'next/image';

const ProjectShowcase = dynamic(() => import('../ui/ProjectShowcase'), { ssr: false });

const articuliCareImages = [
  "/fyp_interface/IMG-20250508-WA0011.webp", "/fyp_interface/IMG-20250508-WA0012.webp",
  "/fyp_interface/IMG-20250508-WA0013.webp", "/fyp_interface/IMG-20250508-WA0015.webp",
  "/fyp_interface/IMG-20250508-WA0016.webp", "/fyp_interface/IMG-20250508-WA0019.webp",
  "/fyp_interface/IMG-20250519-WA0003.webp", "/fyp_interface/IMG-20250519-WA0004.webp",
  "/fyp_interface/IMG-20250519-WA0005.webp", "/fyp_interface/IMG-20250519-WA0006.webp",
  "/fyp_interface/IMG-20250519-WA0007.webp", "/fyp_interface/IMG-20250519-WA0008.webp",
  "/fyp_interface/IMG-20250519-WA0009.webp", "/fyp_interface/IMG-20250519-WA0010.webp",
  "/fyp_interface/IMG-20250519-WA0011.webp", "/fyp_interface/IMG-20250519-WA0012.webp",
  "/fyp_interface/IMG-20250519-WA0013.webp", "/fyp_interface/IMG-20250519-WA0014.webp",
  "/fyp_interface/IMG-20250519-WA0015.webp", "/fyp_interface/IMG-20250519-WA0016.webp",
  "/fyp_interface/IMG-20250519-WA0017.webp", "/fyp_interface/IMG-20250519-WA0018.webp",
  "/fyp_interface/IMG-20250519-WA0019.webp", "/fyp_interface/IMG-20250519-WA0020.webp",
  "/fyp_interface/IMG-20250519-WA0021.webp"
];

const loanApprovalImages = [
  "/loan_approval_interface/main.webp",
  "/loan_approval_interface/validation.webp",
  "/loan_approval_interface/approve.webp",
  "/loan_approval_interface/reject.webp"
];

const apparelStoreImages = [
  "/ayan_apparel_interface/register.webp",
  "/ayan_apparel_interface/login.webp",
  "/ayan_apparel_interface/homepage.webp",
  "/ayan_apparel_interface/shop.webp",
  "/ayan_apparel_interface/cart1.webp",
  "/ayan_apparel_interface/cart.webp",
  "/ayan_apparel_interface/checkout.webp",
  "/ayan_apparel_interface/order_confirmation.webp",
  "/ayan_apparel_interface/user_account.webp",
  "/ayan_apparel_interface/user_orders.webp",
  "/ayan_apparel_interface/user_payment.webp",
  "/ayan_apparel_interface/wishlist.webp",
  "/ayan_apparel_interface/aboutus.webp",
  "/ayan_apparel_interface/blog.webp",
  "/ayan_apparel_interface/contactus.webp",
  "/ayan_apparel_interface/delete_account.webp"
];

const chatMateImages = [
  "/chatMate_interface/ChatMatelayout.webp",
  "/chatMate_interface/preview_chatmate.webp"
];

const dipStoreImages = [
  "/dipstore_interface/dipstoresplash.webp",
  "/dipstore_interface/dipstorelogin.webp",
  "/dipstore_interface/shop.webp",
  "/dipstore_interface/account.webp"
];

const bmsImages = [
  "/bms_interface/bank_register.webp",
  "/bms_interface/bank_login.webp",
  "/bms_interface/bank_mainpage.webp",
  "/bms_interface/success_transfer.webp",
  "/bms_interface/withdraw_success.webp",
  "/bms_interface/acc_notfound.webp"
];

const ntsImages = [
  "/nts_interface/login_nts.webp",
  "/nts_interface/register_nts.webp",
  "/nts_interface/user_dashboard_nts.webp",
  "/nts_interface/mock_test_dashboard_nts.webp",
  "/nts_interface/mock_test_nts.webp",
  "/nts_interface/user_test_viloation_nts.webp",
  "/nts_interface/user_violation_attempt.webp",
  "/nts_interface/user_test_summary_nts.webp"
];

const projects = [
  {
    title: "NTS (Online Testing & Assessment Portal)",
    subtitle: "Enterprise Client Solution • eConceptions",
    description: "Enterprise-grade online testing and assessment portal built with React, Vite, and Spring Boot REST APIs. Engineered candidate-facing test execution workflows, timed assessment sessions, real-time browser integrity monitors, interactive mock tests, and automated instant scoring.",
    role: "Software Engineer (eConceptions)",
    platform: "Web Application (Enterprise)",
    tags: ["React", "Vite", "Spring Boot", "REST APIs", "Enterprise"],
    enterprise: true,
    image: "/projects/nts.webp",
    demo: "https://demonts.ecnstg.com/login",
    demoLabel: "Request Demo Access",
    caseStudyImages: ntsImages,
    isMobileLayout: false,
  },
  {
    title: "ArticuliCare",
    subtitle: "Final Year Project",
    description: "AI-powered Flutter mobile app for detecting articulation disorders using Firebase, TFLite, and Supabase. Features real-time speech analysis, personalized therapy recommendations, and progress tracking.",
    role: "Lead Developer / ML Integrator",
    platform: "Cross-Platform Mobile",
    tags: ["Flutter", "Firebase", "TFLite", "Supabase", "AI/ML"],
    featured: true,
    image: "/projects/articulicare_main.webp",
    demo: "https://youtu.be/BXg7ROtlc-M?si=Ruo2QvH0yKmTkV1t",
    github: "https://github.com/Oye-Ayan/Articu",
    caseStudyImages: articuliCareImages,
    isMobileLayout: true,
  },
  {
    title: "Loan Approval Prediction",
    subtitle: "Machine Learning Application",
    description: "Machine learning application using Streamlit and Google Colab for predicting loan approval likelihood based on applicant data.",
    role: "Machine Learning Engineer",
    platform: "Web Application",
    tags: ["Python", "Streamlit", "ML", "Colab"],
    image: "/projects/loan-prediction.webp",
    github: "https://github.com/Oye-Ayan/Loan-Approval-",
    caseStudyImages: loanApprovalImages,
    isMobileLayout: false,
  },
  {
    title: "Apparel Store E-commerce",
    subtitle: "Full-Stack Web Application",
    description: "Full-stack Laravel-based e-commerce platform with an admin panel, shopping cart, checkout module, and payment integration. Built using modern MVC architecture.",
    role: "Full-Stack Developer",
    platform: "Web Application",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    image: "/projects/ecommerce.webp",
    github: "https://github.com/Oye-Ayan/ayan-apparel-Ecommerce",
    caseStudyImages: apparelStoreImages,
    isMobileLayout: false,
  },
  {
    title: "ChatMate AI",
    subtitle: "Conversational AI Agent",
    description: "Intelligent chatbot rapidly architected and deployed utilizing a powerful no-code platform (Botpress). Designed for natural language interaction, highly customized conversation flows, and real-time user analytics.",
    role: "AI Integrator",
    platform: "Web Widget",
    tags: ["Botpress", "No-Code", "NLP", "AI"],
    image: "/projects/chatMate.webp",
    caseStudyImages: chatMateImages,
    isMobileLayout: false,
  },
  {
    title: "Dip Store UI",
    subtitle: "High-Fidelity App Design",
    description: "High-fidelity UI/UX design using Figma focused on accessibility, responsive layouts, and seamless user flows for an e-commerce platform.",
    role: "UI/UX Designer",
    platform: "Mobile App Design",
    tags: ["Figma", "UI/UX", "HCI", "Design"],
    image: "/projects/DipStore.webp",
    demo: "https://www.figma.com/design/LSSVf2YNsTLvAya7Cyerel/Dipstore?node-id=0-1&t=e4bICOSXtuUkNRtX-1",
    caseStudyImages: dipStoreImages,
    isMobileLayout: true,
  },
  {
    title: "Bank Management System",
    subtitle: "Java Desktop Application",
    description: "Robust desktop banking application built with Java Swing and MySQL. Features secure user authentication, real-time transaction processing, and comprehensive account management modules.",
    role: "Java Developer",
    platform: "Desktop Application",
    tags: ["Java", "NetBeans", "Swing", "MySQL"],
    image: "/projects/banking_app.webp",
    github: "https://github.com/Oye-Ayan/Bank-Management-System",
    caseStudyImages: bmsImages,
    isMobileLayout: false,
  }
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectShowcaseData | null>(null);

  const openCaseStudy = (project: any) => {
    setActiveProject({
      title: project.title,
      subtitle: project.subtitle,
      description: project.description,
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
      <ProjectShowcase isOpen={!!activeProject} onClose={() => setActiveProject(null)} project={activeProject} />

      <section id="projects" className="py-24 md:py-32 bg-dark" aria-label="Featured projects by Muhammad Ayan Khan">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-12 md:mb-16">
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
          <ScrollReveal once={false} delay={0.1}>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-xl">
              Mobile apps, machine learning systems, and full-stack platforms built for real-world deployment
            </p>
          </ScrollReveal>
        </div>

        <HorizontalScrollCarousel>
          {projects.map((project, i) => {
            const hasCaseStudy = !!project.caseStudyImages;

            return (
              <TiltCard
                key={i}
                tiltStrength={4.5}
                className="w-[320px] sm:w-[440px] md:w-[560px] flex-shrink-0"
              >
                <div
                  onClick={hasCaseStudy ? () => openCaseStudy(project) : undefined}
                  className={`w-full h-full flex flex-col glass-3d rounded-2xl overflow-hidden group preserve-3d ${hasCaseStudy ? 'cursor-pointer' : ''}`}
                >
                  <div className="relative aspect-[16/10] bg-black/5 dark:bg-black/40 border-b border-border overflow-hidden [transform:translateZ(12px)]">
                    <div className="absolute inset-0 p-6 flex items-center justify-center">
                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 640px) 320px, (max-width: 768px) 440px, 560px"
                          className="object-contain group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                          loading="lazy"
                          quality={85}
                        />
                      </div>
                    </div>

                    {/* Interactive Overlay for Case Study */}
                    {hasCaseStudy && (
                      <div className="absolute inset-0 bg-black/50 dark:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center z-20 backdrop-blur-sm">
                        <span className="flex items-center gap-2 font-medium text-sm bg-surface/95 text-text-primary border border-border px-4 py-2 rounded-lg shadow-[var(--shadow-sm)] [transform:translateZ(24px)]">
                          <FiMaximize2 className="text-base text-accent" /> View Case Study
                        </span>
                      </div>
                    )}

                    {project.enterprise && (
                      <div className="absolute top-4 left-4 z-30 [transform:translateZ(26px)]">
                        <span className="px-2.5 py-1 text-xs font-medium text-text-primary bg-surface/95 border border-border rounded-md backdrop-blur-sm">
                          Enterprise
                        </span>
                      </div>
                    )}

                    {project.featured && (
                      <div className="absolute top-4 right-4 z-30 [transform:translateZ(26px)]">
                        <span className="px-2.5 py-1 text-xs font-medium text-accent bg-surface/95 border border-border rounded-md backdrop-blur-sm">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-1 preserve-3d">
                    <h4 className="text-xl md:text-2xl font-display font-semibold text-text-primary mb-1.5 tracking-tight [transform:translateZ(18px)]">
                      {project.title}
                    </h4>
                    {project.subtitle && (
                      <p className="text-accent text-sm font-medium mb-3 [transform:translateZ(14px)]">
                        {project.subtitle}
                      </p>
                    )}
                    <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-1 font-body [transform:translateZ(10px)]">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6 [transform:translateZ(16px)]">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2.5 py-1 text-xs font-medium text-text-secondary bg-black/[0.03] dark:bg-white/[0.04] border border-border rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.demo && (
                      <div className="mt-auto flex items-center justify-between pt-4 border-t border-border [transform:translateZ(14px)]">
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-2 text-sm font-medium text-accent hover:text-text-primary transition-colors duration-150"
                        >
                          <FiExternalLink className="text-base" /> {project.demoLabel || 'Live Demo'}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </TiltCard>
            );
          })}

          <TiltCard
            tiltStrength={4.5}
            className="w-[320px] sm:w-[400px] md:w-[480px] flex-shrink-0"
          >
            <a
              href="https://github.com/Oye-Ayan"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-full flex flex-col items-center justify-center text-center gap-5 glass-3d rounded-2xl p-8 group preserve-3d"
            >
              <span className="w-14 h-14 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-border flex items-center justify-center group-hover:border-accent/40 transition-colors duration-200 [transform:translateZ(24px)]">
                <FaGithub className="text-2xl text-text-secondary group-hover:text-text-primary transition-colors duration-200" />
              </span>
              <div className="[transform:translateZ(18px)]">
                <h4 className="text-xl font-display font-semibold text-text-primary tracking-tight mb-2">
                  More on GitHub
                </h4>
                <p className="text-text-secondary text-sm leading-relaxed font-body">
                  Explore additional repositories, experiments, and open-source code
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent group-hover:text-text-primary transition-colors duration-150 [transform:translateZ(20px)]">
                View Profile <FiArrowUpRight className="text-base" />
              </span>
            </a>
          </TiltCard>
        </HorizontalScrollCarousel>
      </section>
    </>
  );
}