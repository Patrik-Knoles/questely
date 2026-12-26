import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { getCaseStudyBySlug } from "@/lib/api";
import { ArrowLeftIcon } from "@/components/animate-ui/icons/arrow-left";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study | Questely" };
  return pageMeta(`/work/${slug}`, { title: `${study.title} | Questely`, description: study.description });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) notFound();

  const marketLabel = study.market === "local" ? "Local (₦)" : "International ($)";

  return (
    <PageShell>
      <section className="bg-white pt-6 pb-20">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <AnimateIcon animateOnHover>
            <Link href="/work" className="inline-flex items-center gap-1 text-xs font-semibold text-jade hover:underline">
              <ArrowLeftIcon size={13} /> All work
            </Link>
          </AnimateIcon>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-jade">
            <span className="dot-blink h-1.5 w-1.5 rounded-full bg-jade" />
            {study.tag}
          </span>
          <h1 className="mt-2 max-w-2xl text-[clamp(1.75rem,7vw,3rem)] leading-[1.05] text-forest-black">
            {study.title}
          </h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <div className="grid gap-10 sm:grid-cols-[1fr_1.4fr]">
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-border py-2">
                <span className="text-charcoal/50">market</span>
                <span className="text-forest">{marketLabel}</span>
              </div>
              {study.client_name && (
                <div className="flex justify-between border-b border-border py-2">
                  <span className="text-charcoal/50">client</span>
                  <span className="text-forest">{study.client_name}</span>
                </div>
              )}
              {study.stack && (
                <div className="flex justify-between border-b border-border py-2">
                  <span className="text-charcoal/50">stack</span>
                  <span className="text-forest">{study.stack}</span>
                </div>
              )}
              {study.timeline && (
                <div className="flex justify-between border-b border-border py-2">
                  <span className="text-charcoal/50">timeline</span>
                  <span className="text-forest">{study.timeline}</span>
                </div>
              )}
            </dl>

            <div>
              <p className="text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/80">{study.description}</p>
              {study.quote && (
                <p className="mt-6 font-display text-xl font-medium text-forest">
                  &ldquo;{study.quote}&rdquo;
                </p>
              )}
              <a
                href="#book"
                className="mt-8 inline-block rounded-full bg-jade px-[clamp(0.875rem,4vw,1.5rem)] py-[clamp(0.5rem,2.5vw,0.75rem)] text-[clamp(0.8125rem,3.4vw,1rem)] font-bold whitespace-nowrap text-white"
              >
                Start a project like this
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
