"use client";

import { useRef, useState } from "react";
import type { Package } from "@/lib/pricing";
import PricingCard from "./PricingCard";
import { ArrowLeftIcon } from "@/components/animate-ui/icons/arrow-left";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

/** Fixed-size cards (not shrunk to fit a column count) in a snap-scroll
 * track — a wide screen naturally shows more of them at once, a narrow one
 * shows fewer with the next one peeking in cut off at the edge, same
 * mechanics as WorksShowcase's project carousel. */
export default function PackageCarousel({
  packages,
  featuredName,
}: {
  packages: Package[];
  featuredName?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function scrollToIndex(i: number) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }

  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    const step = card.offsetWidth + gap;
    setActive(Math.round(track.scrollLeft / step));
  }

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto"
      >
        {packages.map((pkg) => (
          <div key={pkg.name} className="w-[300px] shrink-0 snap-start">
            <PricingCard {...pkg} featured={pkg.name === featuredName} />
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {packages.map((pkg, i) => (
            <button
              key={pkg.name}
              type="button"
              aria-label={`Go to ${pkg.name}`}
              onClick={() => scrollToIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-6 bg-jade" : "w-1.5 bg-border"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <AnimateIcon animateOnHover>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => scrollToIndex(Math.max(0, active - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-forest-black transition hover:border-jade hover:text-jade"
            >
              <ArrowLeftIcon size={16} />
            </button>
          </AnimateIcon>
          <AnimateIcon animateOnHover>
            <button
              type="button"
              aria-label="Next"
              onClick={() => scrollToIndex(Math.min(packages.length - 1, active + 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-forest-black transition hover:border-jade hover:text-jade"
            >
              <ArrowRightIcon size={16} />
            </button>
          </AnimateIcon>
        </div>
      </div>
    </div>
  );
}
