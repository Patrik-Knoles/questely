import { PACKAGES } from "@/lib/pricing";

/**
 * Browser-chrome framed preview of Questely's own real pricing page — not a
 * fabricated SaaS product screenshot (Questely is a service studio, not a
 * software product; mocking up a fake app UI would misrepresent what we
 * sell). Honest alternative: a styled peek at real, live site content.
 */
export default function HeroMockup() {
  const packages = PACKAGES.local.slice(0, 3);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
      <div className="flex items-center gap-2 border-b border-border bg-stone px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 rounded-md bg-white px-3 py-1 text-xs text-charcoal/50">
          questely.com/pricing
        </span>
      </div>
      <div className="p-6 sm:p-8">
        <div className="text-sm font-semibold tracking-wide text-jade">
          One-Time Projects
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {packages.map((pkg) => (
            <div key={pkg.name} className="rounded-lg border border-border p-4">
              <div className="text-jade">{pkg.icon}</div>
              <div className="mt-2 text-sm font-bold text-forest">{pkg.name}</div>
              <div className="mt-1 text-base font-bold text-jade">{pkg.price}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
