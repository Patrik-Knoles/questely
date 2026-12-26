"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { SquareArrowOutUpRightIcon } from "@/components/animate-ui/icons/square-arrow-out-up-right";
import { ArrowLeftIcon } from "@/components/animate-ui/icons/arrow-left";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";
import { WORKS } from "@/lib/works";

export default function WorksShowcase() {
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
    const step = card ? card.offsetWidth + 24 : 1;
    setActive(Math.round(track.scrollLeft / step));
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-bold tracking-wide text-jade">Customers</p>
            <h2 className="mt-2 text-[clamp(0.95rem,5vw,2.5rem)] leading-tight whitespace-nowrap text-forest-black">
              Real work, not mockups
            </h2>
          </div>
          <AnimateIcon animateOnHover>
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest-black px-[clamp(0.75rem,3.5vw,1.25rem)] py-[clamp(0.4rem,2vw,0.625rem)] font-display text-[clamp(0.75rem,3.2vw,0.875rem)] font-bold whitespace-nowrap text-white transition hover:bg-jade"
            >
              View all <ArrowRightIcon size={15} />
            </Link>
          </AnimateIcon>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto"
        >
          {WORKS.map((w) => {
            const card = (
              <Link
                href={w.url ?? "/work"}
                {...(w.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                style={{ ["--brand-color" as string]: w.color }}
                className="group relative block aspect-square w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#faf9f7] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:bg-[var(--brand-color)] hover:shadow-[0_20px_45px_-24px_rgba(4,52,44,0.35)]"
              >
                {w.ghostLogo && (
                  <Image
                    src={w.ghostLogo}
                    alt=""
                    width={400}
                    height={400}
                    sizes="208px"
                    className="pointer-events-none absolute -right-10 -bottom-10 h-52 w-52 rotate-[-8deg] object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-20"
                  />
                )}
                {w.bgImage && (
                  <>
                    <Image
                      src={w.bgImage}
                      alt=""
                      width={800}
                      height={800}
                      sizes="300px"
                      className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-black/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </>
                )}
                <div className="relative flex h-full items-center justify-center pb-10">
                  <span className="font-body text-lg font-normal text-charcoal transition-colors duration-300 group-hover:text-white">
                    {w.name}
                  </span>
                </div>
                <span className="absolute bottom-6 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-white text-forest-black shadow-sm transition-all duration-300 group-hover:translate-x-[-50%] group-hover:translate-y-[-2px] group-hover:bg-jade group-hover:text-white">
                  <SquareArrowOutUpRightIcon size={15} />
                </span>
              </Link>
            );
            return (
              <AnimateIcon key={w.name} animateOnHover>
                {card}
              </AnimateIcon>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {WORKS.map((w, i) => (
              <button
                key={w.name}
                type="button"
                aria-label={`Go to ${w.name}`}
                onClick={() => scrollToIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-6 bg-jade" : "w-1.5 bg-border"
                }`}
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
                onClick={() => scrollToIndex(Math.min(WORKS.length - 1, active + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-forest-black transition hover:border-jade hover:text-jade"
              >
                <ArrowRightIcon size={16} />
              </button>
            </AnimateIcon>
          </div>
        </div>
      </div>
    </section>
  );
}
