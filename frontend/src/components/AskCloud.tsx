"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/** Real requests Questely actually gets, spanning all three pillars —
 * not a generic placeholder list. */
const CHIPS: { text: string; top: string; dur: number; delay: number; hideMd?: boolean; behind?: boolean }[] = [
  { text: "Build us a booking system", top: "8%", dur: 34, delay: -3 },
  { text: "Can you manage my inbox?", top: "15%", dur: 46, delay: -28 },
  { text: "Design our logo and brand kit", top: "24%", dur: 38, delay: -14, hideMd: true },
  { text: "Automate our invoicing", top: "32%", dur: 52, delay: -38, behind: true },
  { text: "We need 40 hours of admin support", top: "46%", dur: 36, delay: -8 },
  { text: "Refresh our whole brand", top: "55%", dur: 44, delay: -31, hideMd: true },
  { text: "Rebuild our website", top: "63%", dur: 40, delay: -19, hideMd: true },
  { text: "Set up a client portal", top: "70%", dur: 50, delay: -11, behind: true },
  { text: "How much for a mobile app?", top: "78%", dur: 37, delay: -25, hideMd: true },
  { text: "Keep our site maintained", top: "86%", dur: 48, delay: -6, hideMd: true },
  { text: "Migrate us off spreadsheets", top: "93%", dur: 42, delay: -33 },
];

const PHRASES = [
  "software and support partner",
  "second pair of hands",
  "build-and-run team",
  "unfair advantage",
  "brand, build and ops team",
];

/** Opening section of the About page — "what people actually ask us for",
 * framed as a self-introduction rather than a homepage sales hook. */
export default function AskCloud() {
  const [phrase, setPhrase] = useState<{ current: number; prev: number | null }>({ current: 0, prev: null });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => {
      setPhrase((s) => ({ current: (s.current + 1) % PHRASES.length, prev: s.current }));
      const clearPrev = setTimeout(() => {
        setPhrase((s) => ({ ...s, prev: null }));
      }, 620);
      return () => clearTimeout(clearPrev);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative isolate grid min-h-[92vh] place-items-center overflow-hidden bg-white px-6 py-20">
      <div aria-hidden="true" className="ask-veil pointer-events-none absolute top-1/2 left-1/2 z-[1] h-[min(700px,86vh)] w-[min(1320px,100vw)] -translate-x-1/2 -translate-y-1/2" />

      {CHIPS.map((c) => (
        <span
          key={c.text}
          className={`ask-chip absolute left-full z-[-1] rounded-xl border border-forest/[0.06] bg-white/94 px-5 py-3 text-sm whitespace-nowrap text-forest shadow-[0_0_0_6px_rgba(255,255,255,0.45),0_12px_28px_-16px_rgba(4,52,44,0.4)] backdrop-blur-[6px] ${
            c.behind ? "opacity-20" : ""
          } ${c.hideMd ? "hidden md:block" : ""}`}
          style={{ top: c.top, ["--ask-chip-dur" as string]: `${c.dur}s`, animationDelay: `${c.delay}s` }}
        >
          {c.text}
        </span>
      ))}

      <div className="relative z-[2] w-full max-w-[860px] text-center">
        <div className="mx-auto mb-11 flex h-[98px] w-[98px] items-center justify-center rounded-[26px] bg-forest-black shadow-[0_18px_40px_-18px_rgba(4,52,44,0.6)]">
          <Image src="/questely-icon.png" alt="" width={56} height={56} />
        </div>

        <h2 className="font-display text-[clamp(1.25rem,6vw,4.375rem)] leading-[1.06] tracking-[-0.035em] text-forest-black">
          <span className="block">We&rsquo;re Questely, your</span>
          <span className="relative flex min-h-[2.24em] items-center justify-center overflow-hidden">
            {phrase.prev !== null && (
              <span
                key={`prev-${phrase.prev}`}
                className="ask-phrase-out absolute inset-0 flex items-center justify-center"
              >
                {PHRASES[phrase.prev]}
              </span>
            )}
            <span
              key={`cur-${phrase.current}`}
              className={phrase.prev !== null ? "ask-phrase-in" : ""}
            >
              {PHRASES[phrase.current]}
            </span>
          </span>
        </h2>

        <Link
          href="/about#contact"
          className="mt-11 inline-flex items-center rounded-full bg-forest-black px-11 py-[19px] font-display text-[17px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-jade"
        >
          Start a conversation
        </Link>
      </div>
    </section>
  );
}
