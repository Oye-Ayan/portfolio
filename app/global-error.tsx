'use client';

import { useEffect } from 'react';
import { FiRefreshCw } from 'react-icons/fi';

export default function GlobalError({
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

    console.error('Global layout error caught:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-[100dvh] flex items-center justify-center bg-[#0a0a0c] text-[#f4f4f6] p-6 antialiased font-sans">
        <div className="max-w-md w-full p-8 rounded-2xl bg-[#121216] border border-white/10 text-center">
          <div className="w-12 h-12 mx-auto mb-5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#4fd18b]">
            <FiRefreshCw className="text-xl" />
          </div>

          <h2 className="text-2xl font-medium mb-2.5 tracking-tight">
            Application Load Interrupted
          </h2>

          <p className="text-sm text-zinc-400 leading-relaxed mb-7">
            A temporary connection or build asset mismatch occurred. Click below to reload cleanly.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') window.location.reload();
                else reset();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#f4f4f6] text-[#0a0a0c] font-medium text-sm cursor-pointer"
            >
              <FiRefreshCw className="text-sm" />
              Reload Application
            </button>

            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#17171c] border border-white/10 text-white font-medium text-sm cursor-pointer"
            >
              Retry
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
