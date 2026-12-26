import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { headers } from "next/headers";
import PageShell from "@/components/PageShell";
import PricingTables from "@/components/PricingTables";
import { resolveClientIP, marketFromIP } from "@/lib/geo";

export const dynamic = "force-dynamic"; // geo-detection needs the real request headers

export const metadata: Metadata = pageMeta("/pricing", {
  title: "Pricing | Questely",
  description: "Fixed-scope project packages, monthly retainers, and the Partner Plan, priced for local and international clients.",
});

export default async function PricingPage() {
  const headersList = await headers();
  const ip = await resolveClientIP(headersList);
  const market = marketFromIP(ip);

  return (
    <PageShell>
      <section className="bg-white pt-6 pb-20">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-jade">
            <span className="dot-blink h-1.5 w-1.5 rounded-full bg-jade" />
            Pricing
          </span>
          <h1 className="mt-4 max-w-2xl text-[clamp(1.75rem,7vw,3rem)] leading-[1.05] text-forest-black">
            One rate card. No surprises.
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
            Fixed-scope projects, monthly retainers, or one partner for everything,
            priced transparently for where you are.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <PricingTables initialMarket={market} />
        </div>
      </section>
    </PageShell>
  );
}
