'use client';

import ScrollReveal from './ScrollReveal';

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export default function TextReveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'h2',
}: TextRevealProps) {
  return (
    <ScrollReveal delay={delay} direction="up" once={true}>
      <Tag className={className}>{children}</Tag>
    </ScrollReveal>
  );
}
