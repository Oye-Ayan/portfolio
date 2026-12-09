'use client';

import ScrollReveal from '../effects/ScrollReveal';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  label?: string;
  align?: 'left' | 'center';
}

export default function SectionTitle({
  title,
  subtitle,
  label,
  align = 'left',
}: SectionTitleProps) {
  return (
    <ScrollReveal
      direction="up"
      once={true}
      className={`mb-12 md:mb-14 ${align === 'center' ? 'text-center' : ''}`}
    >
      {label && (
        <span className="inline-block text-xs font-medium text-accent mb-2.5">
          {label}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-display font-semibold tracking-[-0.03em] text-text-primary leading-[1.06] mb-3.5 text-balance">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-text-secondary text-[15px] sm:text-base lg:text-[1.0625rem] leading-[1.65] text-pretty ${
            align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
