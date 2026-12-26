"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";
import { cn } from "@/lib/utils";

/* Brand Guidelines & Style Systems (logo, naming, palette, type), built after KokonutUI's Bento Grid
 * (kokonutui.com/docs/components/bento-grid): an asymmetric 3-column bento,
 * frosted neutral cards that lift and tilt slightly toward the cursor,
 * staggered fade-up, and a small live demo in each card (sliding checklist,
 * typing, filling bars, counting numbers). Per DESIGN.md: solid fills (no
 * gradients), 12px card radius, brand palette and type.
 *
 * Reveal: content is server-rendered in its final state, and only hides and
 * animates in if it is off screen when the page hydrates, so the section can
 * never load blank. */

type Seen = "idle" | "hidden" | "shown";

function useSeen(ref: RefObject<HTMLElement | null>): Seen {
  const [seen, setSeen] = useState<Seen>("idle");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen("shown");
          io.disconnect();
        } else setSeen((s) => (s === "idle" ? "hidden" : s));
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

const live = (seen: Seen) => seen !== "hidden";

/** Frosted card that lifts on hover and tilts up to 2deg toward the cursor. */
/** Card after dock.us: white, generously rounded, a large illustration area
 * on top (the live demo) and a plain title + description underneath. */
function Card({ className, seen, index, title, body, children }: { className?: string; seen: Seen; index: number; title: string; body: string; children: ReactNode }) {
  return (
    <div
      style={{ transitionDelay: seen === "shown" ? `${300 + index * 150}ms` : "0ms" }}
      className={cn(
        "flex flex-col rounded-3xl border border-black/[0.05] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-8px_rgba(0,0,0,0.10)] transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none sm:p-8 lg:p-10",
        seen === "hidden" ? "translate-y-5 opacity-0" : "opacity-100",
        className,
      )}
    >
      <div className="flex min-h-[15rem] items-center lg:h-[16rem]">
        <div className="w-full">{children}</div>
      </div>
      <h3 className="mt-8 text-[clamp(1.1875rem,4vw,1.5rem)] leading-tight font-medium tracking-normal text-forest-black">{title}</h3>
      <p className="mt-3 max-w-md text-[clamp(0.9375rem,2.8vw,1.0625rem)] leading-relaxed text-charcoal/75">{body}</p>
    </div>
  );
}

/* --- Logo design: client logos cycling + concept checklist --- */

// Client marks cycled one at a time on the grid (transparent-background
// copies for the logos whose files came on white).
const CLIENT_LOGOS = [
  { src: "/clients/kemmany-logo.png", name: "Kemmany" },
  { src: "/clients/felly-foods-logo.png", name: "Felly Foods" },
  { src: "/clients/zarclays.png", name: "Zarclays" },
  { src: "/clients/pta.png", name: "PTA" },
  { src: "/clients/tabtocool.png", name: "Tabtocool" },
];

/** One logo at a time, after the client-supplied LogoCarousel's appearance
 * animation: rises in from a blur, holds 2s, exits up into a blur.
 * Starts visible (initial={false}) so the first logo is in the server HTML. */
function LogoCycle() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % CLIENT_LOGOS.length), 2000);
    return () => clearInterval(t);
  }, []);
  const logo = CLIENT_LOGOS[i];
  return (
    <MotionConfig reducedMotion="user">
      {/* Crisp: outgoing and incoming overlap (no wait), short ease-out tweens,
          light blur, GPU-hinted; all logos load upfront so none pops in late. */}
      <AnimatePresence initial={false}>
        <motion.div
          key={logo.name}
          className="absolute inset-0 flex items-center justify-center will-change-[transform,opacity,filter]"
          initial={{ y: "8%", opacity: 0, filter: "blur(4px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)", transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ y: "-12%", opacity: 0, filter: "blur(4px)", transition: { duration: 0.22, ease: "easeIn" } }}
        >
          <div className="relative h-[46%] w-[60%]">
            <Image src={logo.src} alt={`${logo.name} logo`} fill sizes="200px" className="object-contain" />
          </div>
        </motion.div>
      </AnimatePresence>
      {/* Preload the rest so each one is decoded before its turn. */}
      <div aria-hidden="true" className="sr-only">
        {CLIENT_LOGOS.map((l) => (
          <span key={l.src} className="relative block size-px">
            {/* Same fill + sizes as the visible logo, so it fetches the same file. */}
            <Image src={l.src} alt="" fill sizes="200px" loading="eager" />
          </span>
        ))}
      </div>
    </MotionConfig>
  );
}
const LOGO_STEPS = ["Three initial concepts", "Revision rounds included", "Full colour, mono & icon versions"];

function LogoDemo({ seen }: { seen: Seen }) {
  return (
    <div className="grid h-full gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
      <div className="relative h-40 overflow-hidden sm:h-full sm:min-h-44">
        <LogoCycle />
      </div>
      <ul className="space-y-2.5">
        {LOGO_STEPS.map((s, i) => (
          <li
            key={s}
            style={{ transitionDelay: seen === "shown" ? `${700 + i * 180}ms` : "0ms" }}
            className={cn(
              "flex items-center gap-2.5 rounded-lg border border-neutral-200/70 bg-white px-3 py-2.5 text-sm text-charcoal/85 transition duration-500 ease-out motion-reduce:transition-none",
              live(seen) ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0",
            )}
          >
            <CheckCircle2 className="size-4 shrink-0 text-jade" />
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --- Naming: a name types itself out, then the availability checks --- */
const NAMES = ["Lumina", "Arbor & Co", "Kora Foods"];

function NamingDemo({ seen }: { seen: Seen }) {
  const [n, setN] = useState(0);
  const [len, setLen] = useState(NAMES[0].length);
  useEffect(() => {
    if (seen !== "shown" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let name = 0;
    let chars = 0;
    let deleting = false;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      const full = NAMES[name].length;
      if (!deleting && chars < full) chars++;
      else if (!deleting) deleting = true;
      else if (chars > 0) chars--;
      else {
        deleting = false;
        name = (name + 1) % NAMES.length;
      }
      setN(name);
      setLen(chars);
      t = setTimeout(step, !deleting && chars === full ? 1800 : deleting ? 45 : 70 + Math.random() * 60);
    };
    t = setTimeout(step, 400);
    return () => clearTimeout(t);
  }, [seen]);

  const slug = NAMES[n].toLowerCase().replace(/[^a-z]/g, "");
  const checks = [`${slug}.com`, `@${slug}`, "CAC name search"];
  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-neutral-200/70 bg-white px-4 py-3">
        <p className="text-[11px] font-medium tracking-wide text-muted-taupe uppercase">Working name</p>
        <p className="mt-1 h-8 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-forest">
          {NAMES[n].slice(0, len)}
          <span className="ml-0.5 inline-block h-6 w-[2px] translate-y-1 animate-pulse bg-jade" />
        </p>
      </div>
      <ul className="space-y-1.5 text-sm">
        {checks.map((c) => (
          <li key={c} className="flex items-center justify-between gap-3 text-charcoal/80">
            <span className="truncate">{c}</span>
            <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-jade">
              <CheckCircle2 className="size-3.5" /> Clear
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --- Palette: a sample client palette (a fictional bakery, deliberately not
       Questely's brand) as bars that fill in --- */
const PALETTE = [
  { name: "Crust", hex: "#C8732A", w: "92%" },
  { name: "Butter", hex: "#F3D27A", w: "78%" },
  { name: "Berry", hex: "#9B2C4F", w: "64%" },
  { name: "Cocoa", hex: "#3B2A20", w: "50%" },
];

function PaletteDemo({ seen }: { seen: Seen }) {
  return (
    <ul className="space-y-3">
      {PALETTE.map((c, i) => (
        <li key={c.hex}>
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-medium text-charcoal">{c.name}</span>
            <span className="text-muted-taupe tabular-nums">{c.hex}</span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-neutral-200/60">
            <div
              style={{ width: live(seen) ? c.w : "0%", backgroundColor: c.hex, transitionDelay: seen === "shown" ? `${600 + i * 120}ms` : "0ms" }}
              className="h-full rounded-full transition-[width] duration-[1500ms] ease-out motion-reduce:transition-none"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/* --- Typography: the same sample bakery brand's type scale (system fonts,
       not Questely's), sizes counting up --- */
const SCALE = [
  { role: "Display", font: "Georgia · Bold", px: 56, sample: "Aa", family: "Georgia, 'Times New Roman', serif", color: "#C8732A", cls: "text-[clamp(2.25rem,9vw,3rem)] font-bold" },
  { role: "Heading", font: "Georgia · Bold Italic", px: 32, sample: "Baked at dawn", family: "Georgia, 'Times New Roman', serif", color: "#3B2A20", cls: "text-[clamp(1.0625rem,4.4vw,1.5rem)] font-bold italic" },
  { role: "Body", font: "Verdana · Regular", px: 16, sample: "Warm loaves, every morning.", family: "Verdana, Geneva, sans-serif", color: "#3B2A20", cls: "text-[clamp(0.75rem,3.2vw,0.9375rem)]" },
];

function Counter({ to, seen }: { to: number; seen: Seen }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (seen !== "shown" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 2000);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span className="tabular-nums">{seen === "hidden" ? 0 : v}</span>;
}

function TypeDemo({ seen }: { seen: Seen }) {
  return (
    <div className="divide-y divide-neutral-200/70 rounded-lg border border-neutral-200/70 bg-white">
      {SCALE.map((s) => (
        <div key={s.role} className="flex flex-col gap-1 px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <span className={cn("min-w-0 truncate leading-tight", s.cls)} style={{ fontFamily: s.family, color: s.color }}>
            {s.sample}
          </span>
          <span className="shrink-0 text-xs text-muted-taupe lg:text-right">
            <span className="block font-medium text-charcoal">
              {s.role} · <Counter to={s.px} seen={seen} />
              px
            </span>
            {s.font}
          </span>
        </div>
      ))}
    </div>
  );
}

// The guidelines deliverables (moved here from the old "What's Included" list).
const GUIDELINES = [
  "A real guidelines document, not just a logo file",
  "Starter collateral: business card, letterhead, signature, flyer",
  "Brand files handed straight to your dev team if you're building software too",
];

export default function BrandIdentitySection() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref);

  return (
    <section id="guidelines" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="text-sm font-bold tracking-wide text-jade">Brand Guidelines &amp; Style Systems</span>
            <h2 className="mt-4 text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">
              Built to <em className="text-jade not-italic">last</em>, not to trend.
            </h2>
            <p className="mt-5 text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">A name, a mark and a system that work on a phone screen, a shop sign and a pitch deck alike.</p>
            <ul className="mt-6 space-y-3">
              {GUIDELINES.map((g) => (
                <li key={g} className="flex items-start gap-3 text-[clamp(0.875rem,2.8vw,1rem)] text-charcoal/80">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-jade" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <AnimateIcon animateOnHover>
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap text-jade hover:opacity-80">
              See branding packages <ArrowRightIcon size={14} />
            </Link>
          </AnimateIcon>
        </div>

        <div ref={ref} className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Card seen={seen} index={0} title="Logo design" body="Concepts first, then refinement: a mark built on a grid, so it holds at every size.">
            <LogoDemo seen={seen} />
          </Card>
          <Card seen={seen} index={1} title="Naming" body="Support finding a name, checked before you fall for it.">
            <NamingDemo seen={seen} />
          </Card>
          <Card seen={seen} index={2} title="Colour palette" body="A small, deliberate set with exact values.">
            <PaletteDemo seen={seen} />
          </Card>
          <Card seen={seen} index={3} title="Typography system" body="A display and body pairing with a fixed scale, so every page reads like it came from one hand.">
            <TypeDemo seen={seen} />
          </Card>
        </div>
      </div>
    </section>
  );
}
