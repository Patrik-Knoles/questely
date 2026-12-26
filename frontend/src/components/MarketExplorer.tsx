"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import type { CaseStudy, Market, Testimonial } from "@/lib/types";
import { PACKAGES } from "@/lib/pricing";
import PackageCarousel from "./PackageCarousel";
import RetainerSection from "./RetainerSection";
import CaseLedger from "./CaseLedger";
import TestimonialGrid from "./TestimonialGrid";
import SectionIndex from "./SectionIndex";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

export default function MarketExplorer({
  localCases,
  intlCases,
  localTestimonials,
  intlTestimonials,
}: {
  localCases: CaseStudy[];
  intlCases: CaseStudy[];
  localTestimonials: Testimonial[];
  intlTestimonials: Testimonial[];
}) {
  const [market, setMarket] = useState<Market>("local");
  const [monthly, setMonthly] = useState(false);
  const switchRef = useRef<HTMLButtonElement>(null);
  const cases = market === "local" ? localCases : intlCases;
  const testimonials = market === "local" ? localTestimonials : intlTestimonials;

  const toggleMonthly = () => {
    const next = !monthly;
    // Fire before setState — confetti draws on its own canvas via rAF, and
    // reading state.updater-style would delay it behind the re-render.
    if (next && switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect();
      confetti({
        particleCount: 60,
        spread: 65,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ["#128561", "#04342C", "#DAF9F2"],
      });
    }
    setMonthly(next);
  };

  return (
    <div>
      <div className="inline-flex rounded-full border border-border bg-white p-1 text-xs font-semibold">
        <button
          onClick={() => setMarket("local")}
          className={`rounded-full px-4 py-2 ${market === "local" ? "bg-jade text-white" : "text-charcoal/60"}`}
        >
          Local (₦)
        </button>
        <button
          onClick={() => setMarket("international")}
          className={`rounded-full px-4 py-2 ${market === "international" ? "bg-jade text-white" : "text-charcoal/60"}`}
        >
          International ($)
        </button>
      </div>

      <div id="packages" className="mt-8 scroll-mt-24">
        <div className="flex items-center justify-between gap-[clamp(0.5rem,3vw,1rem)]">
          <div className="flex-1">
            <SectionIndex>{monthly ? "Monthly Retainers" : "One-Time Projects"}</SectionIndex>
          </div>
          <button
            ref={switchRef}
            type="button"
            role="switch"
            aria-checked={monthly}
            onClick={toggleMonthly}
            className="flex shrink-0 items-center gap-[clamp(0.5rem,2vw,0.75rem)]"
          >
            <span className="text-[clamp(0.8125rem,3.6vw,1rem)] font-semibold whitespace-nowrap text-forest-black">
              Monthly<span className="hidden sm:inline"> Billing</span>
            </span>
            <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${monthly ? "bg-jade" : "bg-border"}`}>
              <span
                className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  monthly ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </span>
          </button>
        </div>

        {monthly ? (
          <>
            <p className="text-charcoal/70">
              &ldquo;We don&rsquo;t disappear after launch&rdquo;: ongoing support once you&rsquo;re live.
            </p>
            <div className="mt-6">
              <RetainerSection market={market} />
            </div>
          </>
        ) : (
          <>
            <p className="text-charcoal/70">
              Fixed-scope. 50% upfront to start, balance on delivery (Build: per milestone).
            </p>
            <div className="mt-6">
              <PackageCarousel packages={PACKAGES[market]} featuredName="Launch Package" />
            </div>
          </>
        )}

        <div className="mt-5 flex flex-row items-center justify-between gap-3 rounded-2xl border border-border bg-white p-[clamp(0.75rem,4vw,1.5rem)]">
          <p className="min-w-0 text-[clamp(0.7rem,2.8vw,1rem)] font-semibold whitespace-nowrap text-forest-black">Not finding what you need?</p>
          <AnimateIcon animateOnHover>
            <Link
              href="/about#contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-jade px-[clamp(0.5rem,3vw,1.25rem)] py-[clamp(0.4rem,2vw,0.625rem)] text-[clamp(0.6rem,2.2vw,0.875rem)] font-bold whitespace-nowrap text-white transition hover:opacity-90"
            >
              Book a call with us <ArrowRightIcon size={16} />
            </Link>
          </AnimateIcon>
        </div>
      </div>

      <div id="work" className="mt-14 scroll-mt-24">
        <SectionIndex>What We&rsquo;ve Already Built</SectionIndex>
        <CaseLedger cases={cases} />
      </div>

      <div className="mt-14">
        <SectionIndex>What Clients Say</SectionIndex>
        <TestimonialGrid testimonials={testimonials} />
      </div>
    </div>
  );
}
