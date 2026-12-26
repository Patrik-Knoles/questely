"use client";

import { useState, useRef } from "react";
import confetti from "canvas-confetti";
import type { Market } from "@/lib/types";
import { PACKAGES } from "@/lib/pricing";
import PackageCarousel from "./PackageCarousel";
import RetainerSection from "./RetainerSection";
import SectionIndex from "./SectionIndex";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

/** Market is resolved server-side from IP (see lib/geo.ts) — no client
 * toggle, no override. IP geolocation can't see through a VPN; that's a
 * ceiling of the approach, not a bug. */
export default function PricingTables({ initialMarket: market }: { initialMarket: Market }) {
  const [monthly, setMonthly] = useState(false);
  const switchRef = useRef<HTMLButtonElement>(null);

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
      <div id="pricing" className="scroll-mt-24">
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
      </div>

      <div className="mt-14 flex flex-row items-center justify-between gap-3 rounded-2xl border border-border bg-white p-[clamp(0.75rem,4vw,1.5rem)]">
        <p className="min-w-0 text-[clamp(0.7rem,2.8vw,1rem)] font-semibold whitespace-nowrap text-forest-black">Not finding what you need?</p>
        <AnimateIcon animateOnHover>
          <a
            href="#book"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-jade px-[clamp(0.5rem,3vw,1.25rem)] py-[clamp(0.4rem,2vw,0.625rem)] text-[clamp(0.6rem,2.2vw,0.875rem)] font-bold whitespace-nowrap text-white transition hover:opacity-90"
          >
            Book a call with us <ArrowRightIcon size={16} />
          </a>
        </AnimateIcon>
      </div>
    </div>
  );
}
