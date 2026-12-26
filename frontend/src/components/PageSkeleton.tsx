/** Shared skeleton shape for /local and /international loading.tsx — mirrors
 * the real page structure (hero, section, card grid) so it doesn't jump on load. */
export default function PageSkeleton() {
  return (
    <div className="mx-auto max-w-[1120px] px-6 py-16 sm:px-7 sm:py-20">
      <div className="skeleton h-3 w-40" />
      <div className="skeleton mt-4 h-12 w-3/4" />
      <div className="skeleton mt-3 h-4 w-full max-w-xl" />
      <div className="skeleton mt-2 h-4 w-2/3 max-w-xl" />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-border p-6">
            <div className="skeleton h-6 w-6 rounded-full" />
            <div className="skeleton mt-3 h-4 w-24" />
            <div className="skeleton mt-3 h-6 w-20" />
            <div className="skeleton mt-3 h-3 w-full" />
            <div className="skeleton mt-2 h-3 w-4/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
