import Link from "next/link";
import type { ReactNode } from "react";
import SectionIndex from "./SectionIndex";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

export interface PillarSection {
  heading: string;
  items: string[];
}

/** Shared structure for the 3 service pillar pages — real landing pages,
 * not menu stubs (each ranks in search, gets linked from proposals). */
export default function PillarHero({
  eyebrow,
  title,
  description,
  sections,
  icon,
  visual,
  afterHero,
}: {
  eyebrow: string;
  title: string;
  description: string;
  /** Omit both to skip the built-in "What's Included" section — used by
   * pages that build their own services section instead. */
  sections?: PillarSection[];
  icon?: ReactNode;
  /** Optional right-column visual (e.g. a work-sample gallery) — hero
   * stays single-column text when omitted, matching the other two pillar
   * pages. */
  visual?: ReactNode;
  /** Rendered between the hero and the "What's Included" section. */
  afterHero?: ReactNode;
}) {
  const heroText = (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-jade">
        <span className="dot-blink h-1.5 w-1.5 rounded-full bg-jade" />
        {eyebrow}
      </span>
      <h1 className="mt-4 max-w-2xl text-[clamp(1.75rem,7vw,3rem)] leading-[1.05] text-forest-black">{title}</h1>
      <p className="mt-5 max-w-xl text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">{description}</p>
      <div className="mt-7 flex gap-[clamp(0.5rem,2vw,0.75rem)]">
        <Link
          href="/pricing"
          className="rounded-full bg-jade px-[clamp(0.875rem,4vw,1.5rem)] py-[clamp(0.5rem,2.5vw,0.75rem)] text-[clamp(0.75rem,3.4vw,1rem)] font-bold whitespace-nowrap text-white"
        >
          See packages &amp; pricing
        </Link>
        <a
          href="#book"
          className="rounded-full border border-border px-[clamp(0.875rem,4vw,1.5rem)] py-[clamp(0.5rem,2.5vw,0.75rem)] text-[clamp(0.75rem,3.4vw,1rem)] font-bold whitespace-nowrap text-forest-black transition hover:bg-jade hover:text-white"
        >
          Talk to us
        </a>
      </div>
    </div>
  );

  return (
    <>
      <section className="overflow-hidden bg-white pt-6 pb-20">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          {visual ? (
            <div className="grid items-start gap-10 lg:grid-cols-2">
              {heroText}
              <div className="min-w-0 lg:self-stretch">{visual}</div>
            </div>
          ) : (
            heroText
          )}
        </div>
      </section>

      {afterHero}

      {sections && icon ? (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
            <SectionIndex>What&rsquo;s Included</SectionIndex>
            <div className="grid gap-8 sm:grid-cols-[0.9fr_1.1fr] sm:items-start">
              <AnimateIcon animateOnHover>
                <div className="text-jade">{icon}</div>
              </AnimateIcon>
              <div className="space-y-6">
                {sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="text-base font-bold text-forest">{section.heading}</h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-charcoal/75">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
