"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import NavMenu from "./NavMenu";
import MobileMenu from "./MobileMenu";

/** Flat full-width bar at the top of the page, morphs into a floating
 * glass pill once scrolled — reactbits.dev-style navbar transition. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 flex justify-center px-4 transition-[padding] duration-700 ease-out ${
        scrolled ? "pt-4" : "pt-0"
      }`}
    >
      <header
        className={`flex w-full max-w-[1120px] items-center justify-between gap-[clamp(0.75rem,4vw,1.5rem)] px-[clamp(1rem,4vw,1.5rem)] transition-all duration-700 ease-out ${
          scrolled
            ? "rounded-[28px] border-0 bg-white/90 py-3 shadow-lg backdrop-blur-2xl"
            : "rounded-none border-0 bg-white py-4 shadow-none"
        }`}
      >
        <Link href="/" className="flex w-[clamp(104px,31vw,148px)] shrink-0 items-center no-underline">
          <Image
            src="/questely-logo.png"
            alt="Questely"
            width={148}
            height={27}
            priority
            className="h-auto w-full"
          />
        </Link>

        <NavMenu />

        <div className="flex items-center gap-[clamp(0.5rem,3vw,0.75rem)]">
          <a
            href="#book"
            className="hidden rounded-full bg-jade px-[clamp(0.625rem,4vw,1rem)] py-[clamp(0.3rem,2vw,0.5rem)] text-[clamp(0.75rem,3vw,0.875rem)] font-bold whitespace-nowrap text-white hover:opacity-90 sm:inline-block"
          >
            Book a demo
          </a>
          <a
            href="#book"
            className="rounded-full bg-onyx px-[clamp(0.625rem,4vw,1rem)] py-[clamp(0.3rem,2vw,0.5rem)] text-[clamp(0.75rem,3vw,0.875rem)] font-bold whitespace-nowrap text-white hover:opacity-90"
          >
            Start a project
          </a>
          <MobileMenu />
        </div>
      </header>
    </div>
  );
}
