/**
 * Exact-geometry architectural shimmer skeletons for below-the-fold dynamic sections.
 * Guarantees zero layout shift (CLS = 0) and immediate visual continuity on slow networks.
 */

function SkeletonHeader() {
  return (
    <div className="mb-12 md:mb-14 space-y-3" aria-hidden="true">
      <div className="h-10 sm:h-11 w-56 sm:w-72 rounded-xl skeleton-shimmer" />
      <div className="h-5 w-full max-w-md rounded-lg skeleton-shimmer" />
    </div>
  );
}

export function SkillsSkeleton() {
  return (
    <section className="py-24 md:py-32 px-6 sm:px-8" aria-busy="true" aria-label="Loading technical stack">
      <div className="max-w-7xl mx-auto">
        <SkeletonHeader />
        <div className="border-t border-border">
          {[4, 6, 5, 4].map((count, rowIdx) => (
            <div
              key={rowIdx}
              className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-5 md:gap-10 py-8 border-b border-border items-start"
            >
              <div className="h-5 w-32 rounded-md skeleton-shimmer" />
              <div className="flex flex-wrap gap-3">
                {Array.from({ length: count }).map((_, i) => (
                  <div key={i} className="h-10 w-28 rounded-xl skeleton-shimmer" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSkeleton() {
  return (
    <section className="py-24 md:py-32 px-6 sm:px-8" aria-busy="true" aria-label="Loading projects">
      <div className="max-w-7xl mx-auto">
        <SkeletonHeader />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {[0, 1].map((i) => (
            <div key={i} className="rounded-2xl border border-border bg-surface overflow-hidden">
              <div className="aspect-[16/10] w-full skeleton-shimmer" />
              <div className="p-7 space-y-4">
                <div className="h-4 w-40 rounded-md skeleton-shimmer" />
                <div className="h-7 w-3/4 rounded-lg skeleton-shimmer" />
                <div className="h-24 w-full rounded-lg skeleton-shimmer" />
                <div className="flex gap-2 pt-2">
                  <div className="h-6 w-16 rounded-md skeleton-shimmer" />
                  <div className="h-6 w-20 rounded-md skeleton-shimmer" />
                  <div className="h-6 w-16 rounded-md skeleton-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSkeleton() {
  return (
    <section className="py-24 md:py-32 px-6 sm:px-8" aria-busy="true" aria-label="Loading experience">
      <div className="max-w-7xl mx-auto">
        <SkeletonHeader />
        <div className="space-y-8">
          {[0, 1].map((i) => (
            <div key={i} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-4 space-y-2.5 lg:flex lg:flex-col lg:items-end">
                <div className="h-8 w-36 rounded-lg skeleton-shimmer" />
                <div className="h-5 w-44 rounded-md skeleton-shimmer" />
                <div className="h-4 w-24 rounded-md skeleton-shimmer" />
              </div>
              <div className="lg:col-span-8 rounded-2xl border border-border bg-surface p-7 space-y-4">
                <div className="h-7 w-64 rounded-lg skeleton-shimmer" />
                <div className="h-4 w-full rounded-md skeleton-shimmer" />
                <div className="h-4 w-11/12 rounded-md skeleton-shimmer" />
                <div className="h-4 w-4/5 rounded-md skeleton-shimmer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationSkeleton() {
  return (
    <section className="py-24 md:py-32 px-6 sm:px-8" aria-busy="true" aria-label="Loading education">
      <div className="max-w-7xl mx-auto">
        <SkeletonHeader />
        <div className="rounded-2xl border border-border bg-surface p-7 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="w-12 h-12 rounded-xl skeleton-shimmer" />
            <div className="h-8 w-4/5 rounded-lg skeleton-shimmer" />
            <div className="h-5 w-2/3 rounded-md skeleton-shimmer" />
            <div className="flex gap-3">
              <div className="h-8 w-28 rounded-lg skeleton-shimmer" />
              <div className="h-8 w-24 rounded-lg skeleton-shimmer" />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <div className="h-28 w-full rounded-xl skeleton-shimmer" />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-7 w-28 rounded-md skeleton-shimmer" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CertificationsSkeleton() {
  return (
    <section className="py-24 md:py-32 px-6 sm:px-8" aria-busy="true" aria-label="Loading certifications">
      <div className="max-w-7xl mx-auto">
        <SkeletonHeader />
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 h-[380px] md:h-[460px]">
          <div className="md:col-span-3 rounded-2xl skeleton-shimmer" />
          <div className="hidden md:block md:col-span-1 rounded-2xl skeleton-shimmer" />
          <div className="hidden md:block md:col-span-1 rounded-2xl skeleton-shimmer" />
          <div className="hidden md:block md:col-span-1 rounded-2xl skeleton-shimmer" />
        </div>
      </div>
    </section>
  );
}

export function ContactSkeleton() {
  return (
    <section className="py-24 md:py-32 px-6 sm:px-8" aria-busy="true" aria-label="Loading contact">
      <div className="max-w-7xl mx-auto">
        <SkeletonHeader />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-border bg-surface p-7 space-y-4">
            <div className="h-7 w-48 rounded-lg skeleton-shimmer" />
            <div className="h-12 w-full rounded-lg skeleton-shimmer" />
            <div className="h-16 w-full rounded-xl skeleton-shimmer" />
            <div className="h-16 w-full rounded-xl skeleton-shimmer" />
            <div className="h-16 w-full rounded-xl skeleton-shimmer" />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-7 space-y-3">
              <div className="h-6 w-36 rounded-lg skeleton-shimmer" />
              <div className="h-16 w-full rounded-xl skeleton-shimmer" />
              <div className="h-16 w-full rounded-xl skeleton-shimmer" />
            </div>
            <div className="rounded-2xl border border-border bg-surface p-7 h-32 skeleton-shimmer" />
          </div>
        </div>
      </div>
    </section>
  );
}
