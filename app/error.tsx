'use client';

import { useEffect } from 'react';
import { FiRefreshCw } from 'react-icons/fi';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    const isChunkError =
      error.name === 'ChunkLoadError' ||
      error.message?.includes('Loading chunk') ||
      error.message?.includes('reading \'call\'') ||
      error.message?.includes('Failed to fetch dynamically imported module');

    if (isChunkError && typeof window !== 'undefined') {
      const lastReload = sessionStorage.getItem('chunk_reload');
      const now = Date.now();
      if (!lastReload || now - parseInt(lastReload, 10) > 10000) {
        sessionStorage.setItem('chunk_reload', now.toString());
        window.location.reload();
        return;
      }
    }

    console.error('Application Error Boundary caught error:', error);
  }, [error]);

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-bg px-6 py-20 text-text-primary">
      <div className="max-w-md w-full p-8 rounded-2xl bg-surface border border-border shadow-[var(--shadow-card)] text-center">
        <div className="w-12 h-12 mx-auto mb-5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-border flex items-center justify-center text-accent">
          <FiRefreshCw className="text-xl" />
        </div>

        <h2 className="text-2xl font-display font-medium mb-2.5 tracking-tight">
          Page Load Interrupted
        </h2>

        <p className="text-sm text-text-secondary leading-relaxed mb-7">
          A temporary connection or script initialization issue occurred. Reload to continue browsing.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') window.location.reload();
              else reset();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#11110f] text-white dark:bg-[#f4f4f6] dark:text-[#0a0a0c] font-medium text-sm transition-colors duration-150 cursor-pointer"
          >
            <FiRefreshCw className="text-sm" />
            Reload Page
          </button>

          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-surface border border-border text-text-primary font-medium text-sm hover:border-border-hover transition-colors duration-150 cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    </div>
  );
}
