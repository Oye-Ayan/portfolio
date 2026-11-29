'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  stagger?: number;
}

export default function TextReveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'h2',
  stagger = 0.04,
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const words = children.split(' ');

  if (reduce) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag className={className}>
      <style>{`
        @keyframes textRevealFallback {
          to { opacity: 1; transform: none; filter: none; }
        }
      `}</style>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{
            duration: 0.45,
            delay: delay + i * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
          style={{
            marginRight: i < words.length - 1 ? '0.3em' : 0,
            animation: 'textRevealFallback 0.5s ease-out 1s forwards',
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
