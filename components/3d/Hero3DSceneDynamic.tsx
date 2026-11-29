'use client';

import dynamic from 'next/dynamic';

const Hero3DScene = dynamic(
  () => import('./Hero3DScene'),
  {
    ssr: false,
    loading: () => (
      <div
        className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      />
    ),
  }
);

export default Hero3DScene;
