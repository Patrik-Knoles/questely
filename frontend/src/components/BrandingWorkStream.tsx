"use client";

import Link from "next/link";
import { SqueezeCarousel, type SqueezeSlide } from "@/components/ui/squeeze-carousel";

// Client branding work (BRANDING/CLIENTS/DESIGNS), resized to webp in
// /public/branding/designs.
const WORK: { client: string; title: string; description: string; image: string; alt: string }[] = [
  {
    client: "Felly Foods",
    title: "Felly Foods, Tigernut drink.",
    description: "A front label built to stand out on a crowded supermarket shelf.",
    image: "felly-foods-tigernut",
    alt: "Felly Foods Tigernut drink label on a bottle",
  },
  {
    client: "Payrent",
    title: "Payrent, investment campaign.",
    description: "A dense offer made scannable: headline, returns and contact at a glance.",
    image: "payrent-estate-hub",
    alt: "Payrent real estate investment flyer",
  },
  {
    client: "Zarclays",
    title: "Zarclays, 12 Days to Crypto.",
    description: "A launch graphic for a beginner crypto course, bold enough to stop the scroll.",
    image: "zarclays-crypto",
    alt: "Zarclays 12 Days to Crypto flyer",
  },
  {
    client: "Kemmany",
    title: "Kemmany, Tigernut 50cl label.",
    description: "Full wraparound label with benefits, ingredients and ordering details.",
    image: "kemmany-tigernut-50cl",
    alt: "Kemmany Tigernut 50cl label artwork",
  },
  {
    client: "Arbitos",
    title: "Arbitos, diesel delivery.",
    description: "A clean service ad that puts the fleet and the promise up front.",
    image: "arbitos-diesel",
    alt: "Arbitos quality diesel delivery ad",
  },
];

const SLIDES: SqueezeSlide[] = WORK.map((w) => ({
  id: w.image,
  title: w.title,
  brand: w.client,
  description: w.description,
  image: `/branding/designs/${w.image}.webp`,
  imageAlt: w.alt,
  overlay: <span className="text-sm font-semibold text-white">{w.client}</span>,
}));

/** Branding — Brand Identity & Logo Design: client work in the client-supplied SqueezeCarousel:
 * one design open, the rest squeezed into panels and slats beside it. */
export default function BrandingWorkStream() {
  return (
    <section id="identity" className="scroll-mt-24 bg-white pt-4 pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <div className="max-w-xl">
          <span className="text-sm font-bold tracking-wide text-jade">Brand Identity &amp; Logo Design</span>
          <h2 className="mt-4 text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">
            Labels, packaging, campaigns <em className="text-jade not-italic">and everything in between</em>.
          </h2>
          <p className="mt-5 text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">Every touchpoint of a brand, from the logo to the last flyer, designed for food, real estate, finance and community brands.</p>
        </div>
        <div className="relative mt-8">
          <SqueezeCarousel slides={SLIDES} label="Brand identity and logo design work" />
          {/* Standalone, not part of the slides, so it never fades with them:
              right of the caption row from lg, under it on smaller screens. */}
          <Link
            href="/work"
            className="group mt-5 inline-flex items-center gap-2 rounded-md bg-jade px-4 py-2.5 text-sm font-medium whitespace-nowrap text-white transition-opacity hover:opacity-85 lg:absolute lg:right-0 lg:bottom-0 lg:mt-0"
          >
            View all works
            <svg width="6" height="9" viewBox="0 0 6 9" fill="none" aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
              <path d="M1.2 1 4.7 4.5 1.2 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
