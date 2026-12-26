"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import FlickeringGrid from "@/components/FlickeringGrid";

const COLUMNS = [
  {
    heading: "Services",
    links: [
      { label: "Software Development", href: "/services/software-development" },
      { label: "Business Operations", href: "/services/business-operations" },
      { label: "Branding", href: "/services/branding" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { label: "About Questely", href: "/about" },
      { label: "How We Work", href: "/about#how-we-work" },
      { label: "Work", href: "/work" },
      { label: "Contact", href: "/about#contact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "FAQ", href: "/faq" },
    ],
  },
];

function FooterContent() {
  return (
    <div className="border-t border-white/10 bg-onyx">
      <div className="mx-auto max-w-[1120px] px-6 py-14 sm:px-7">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" className="inline-block transition-opacity hover:opacity-75">
              <Image src="/questely-logo-inverted.png" alt="Questely" width={168} height={30} />
            </Link>
            <p className="mt-3 max-w-[280px] text-sm text-white/60">
              Software, brand, and operations, one studio, one team.
            </p>
            <SocialLinks className="mt-4" />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <div className="text-xs font-semibold tracking-wide text-white">
                  {col.heading}
                </div>
                <ul className="mt-3 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-white/80 transition-colors hover:text-frost active:text-frost"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid block: top fades from solid to transparent so it blends
          out of the plain section above instead of cutting hard into it;
          the words are traced by the grid's own squares, not overlaid. */}
      <div className="relative mt-6 h-48 md:h-64">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-transparent from-40% to-onyx" />
        <div className="absolute inset-0 mx-6">
          <FlickeringGrid
            text="Build With Questely"
            fontSize={90}
            fontWeight={800}
            squareSize={2}
            gridGap={3}
            color="#ffffff"
            maxOpacity={0.14}
            flickerChance={0.1}
          />
        </div>
      </div>
    </div>
  );
}

/** Pinned to the viewport bottom the whole page long, but every section
 * above it (`bg-white`/`bg-onyx` etc.) paints in front of it — that's what
 * `-z-10` on a fixed element does per CSS stacking order — so it's
 * invisible until the page has nothing left above to cover it. The spacer
 * below reserves exactly that much extra scroll room and is
 * pointer-events-none/backgroundless, so once the real footer is showing
 * through it, clicks pass straight through the spacer to it instead of
 * dead-ending on an invisible box (the bug in the earlier attempt at this). */
export default function Footer() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      setHeight(entries[0].contentRect.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <div style={{ height }} aria-hidden="true" className="pointer-events-none" />
      <footer className="fixed inset-x-0 bottom-0 -z-10">
        <div ref={contentRef}>
          <FooterContent />
        </div>
      </footer>
    </>
  );
}
