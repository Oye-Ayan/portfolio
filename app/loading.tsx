/**
 * Instant App Router streaming skeleton for cold starts and low-bandwidth connections.
 */
export default function Loading() {
  return (
    <div
      className="min-h-[100dvh] w-full bg-bg pt-24 pb-16 px-6 sm:px-8"
      aria-busy="true"
      aria-label="Loading portfolio"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[76dvh]">
          <div className="lg:col-span-6 space-y-6">
            <div className="h-4 w-36 rounded-md skeleton-shimmer" />
            <div className="space-y-3">
              <div className="h-14 sm:h-16 w-72 sm:w-96 rounded-xl skeleton-shimmer" />
              <div className="h-14 sm:h-16 w-64 sm:w-80 rounded-xl skeleton-shimmer" />
            </div>
            <div className="space-y-2 max-w-md pt-1">
              <div className="h-5 w-full rounded-md skeleton-shimmer" />
              <div className="h-5 w-4/5 rounded-md skeleton-shimmer" />
            </div>
            <div className="flex gap-3 pt-2">
              <div className="h-12 w-40 rounded-[10px] skeleton-shimmer" />
              <div className="h-12 w-36 rounded-[10px] skeleton-shimmer" />
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] rounded-full skeleton-shimmer opacity-70" />
          </div>
        </div>
      </div>
    </div>
  );
}
