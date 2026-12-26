import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import SectionIndex from "@/components/SectionIndex";
import CaseGrid from "@/components/CaseGrid";
import LogoScatter from "@/components/LogoScatter";
import WorkPortfolio from "@/components/WorkPortfolio";
import { Cta69 } from "@/components/ui/cta69";
import { getAllCaseStudies } from "@/lib/api";

export const metadata: Metadata = pageMeta("/work", {
  title: "Work | Questely",
  description: "Real projects across software, operations, and branding, not a portfolio of mockups.",
});

export default async function WorkPage() {
  const cases = await getAllCaseStudies();

  return (
    <PageShell>
      <section className="bg-white pt-6 pb-0">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <div className="grid items-center gap-10 sm:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-jade">
                <span className="dot-blink h-1.5 w-1.5 rounded-full bg-jade" />
                What We&rsquo;ve Already Built
              </span>
              <h1 className="mt-4 max-w-2xl text-[clamp(1.75rem,7vw,3rem)] leading-[1.05] text-forest-black">
                Proof, not promises.
              </h1>
              <p className="mt-5 max-w-xl text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
                Real case studies across software, operations, and branding, for local and
                international clients alike.
              </p>
            </div>
            <LogoScatter />
          </div>
        </div>
      </section>

      <WorkPortfolio />

      {/* Case studies from the CMS: only shown once some are published. */}
      {cases.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
            <SectionIndex>Case Studies</SectionIndex>
            <CaseGrid cases={cases} />
          </div>
        </section>
      )}

      <Cta69
        className="pt-6 md:pt-8"
        badge={{ label: "What’s next" }}
        heading={
          <>
            Your project could be <em className="text-jade not-italic">next</em>.
          </>
        }
        button={{ label: "Start a project", href: "#book" }}
        labels={{
          marqueePhrase: "Proof, not promises",
          note: "Software, operations or branding: tell us what you’re building and we’ll show you how we’d ship it.",
          footnote: "One studio, from the first sketch to the live launch.",
        }}
      />
    </PageShell>
  );
}
