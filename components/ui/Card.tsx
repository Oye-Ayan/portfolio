'use client';

import { ReactNode } from 'react';
import TiltCard from '../effects/TiltCard';

interface CardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  hover?: boolean;
  tilt?: boolean;
}

export default function Card({
  children,
  className = '',
  contentClassName = '',
  hover = true,
  tilt = true,
}: CardProps) {
  if (tilt && hover) {
    return (
      <TiltCard
        className={`glass-3d rounded-2xl p-6 sm:p-7 ${className}`}
        contentClassName={contentClassName}
      >
        {children}
      </TiltCard>
    );
  }

  return (
    <div className={`glass-3d rounded-2xl p-6 sm:p-7 ${className}`}>
      <div className={`w-full h-full ${contentClassName}`}>{children}</div>
    </div>
  );
}
