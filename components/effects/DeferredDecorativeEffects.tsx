/**
 * Pure zero-JS studio atmosphere layers.
 * Renders immediately in SSR HTML with zero hydration cost.
 */
export default function DeferredDecorativeEffects() {
  return (
    <>
      <div className="studio-ambient-bg" aria-hidden="true" />
      <div className="studio-grain-overlay" aria-hidden="true" />
    </>
  );
}
