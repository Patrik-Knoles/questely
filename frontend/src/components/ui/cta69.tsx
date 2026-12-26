"use client";

import { Slot, Slottable } from "@radix-ui/react-slot";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Questely: stand-ins for the snippet's Badge7 / Button12 (from a
 * cta69-utils package this project doesn't have), in the site's style. */
function Badge7({ label }: { label: string }) {
  return (
    <span className="text-sm font-bold tracking-wide text-jade">{label}</span>
  );
}

function Button12({ label, asChild, children }: { label: string; asChild?: boolean; children?: ReactNode }) {
  const inner = (
    <>
      {label}
      <span className="flex size-9 items-center justify-center rounded-full bg-white text-jade transition-transform group-hover:rotate-45">
        <ArrowUpRight className="size-4" />
      </span>
    </>
  );
  const cls =
    "group inline-flex items-center gap-3 rounded-full bg-jade py-1.5 pr-1.5 pl-6 text-[clamp(0.875rem,3.4vw,1rem)] font-semibold whitespace-nowrap text-white transition hover:bg-forest";
  // asChild: the passed element (e.g. a Link) becomes the button, label inside.
  return asChild ? (
    <Slot className={cls}>
      <Slottable>{children}</Slottable>
      {inner}
    </Slot>
  ) : (
    <button type="button" className={cls}>
      {inner}
    </button>
  );
}

interface Badge {
  label: string;
}

interface ActionButton {
  label: string;
  href: string;
}

interface Cta69Labels {
  /** Repeated phrase scrolling across the backdrop */
  marqueePhrase?: string;
  /** Short supporting line beneath the heading */
  note?: string;
  /** Fine print sitting under the button */
  footnote?: string;
}

interface Cta69Props {
  badge?: Badge;
  heading?: ReactNode;
  button?: ActionButton;
  labels?: Cta69Labels;
  className?: string;
}

export const cta69Demo: Cta69Props = {
  badge: { label: "Last word" },
  heading: "Let's make something worth keeping.",
  button: {
    label: "Start the conversation",
    href: "https://beste.co",
  },
  labels: {
    marqueePhrase: "Worth keeping",
    note: "No decks, no detours: one room, your problem, and a studio that ships.",
    footnote: "Booking two new partners for the autumn cycle.",
  },
};

/**
 * How many times the phrase is written into one half of the marquee.
 *
 * The loop is two identical halves slid by exactly half their width, so it only
 * reads as endless while a single half is wider than the screen. A short phrase
 * written once is not: it reaches the right edge and then drags a hole across
 * the section until the animation restarts. Repeating it is what closes that
 * hole, and eight is enough for a one-word phrase at this size.
 */
const REPEATS = 8;

export function Cta69({
  badge,
  heading,
  button,
  labels = {},
  className,
}: Cta69Props) {
  const marqueePhrase = labels.marqueePhrase;
  // The separator lives inside the phrase rather than in padding between spans:
  // padding is only applied between elements, so it left one wide gap per copy
  // instead of the same small gap between every repeat.
  const marqueeLine = marqueePhrase
    ? `${marqueePhrase} · `.repeat(REPEATS)
    : "";

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-background py-16 md:py-24 w-full",
        className,
      )}
    >
      <style>{`
        @keyframes cta69-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>

      {/* Giant scrolling backdrop */}
      {marqueePhrase && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center overflow-hidden select-none"
        >
          <div className="flex w-max shrink-0 animate-[cta69-marquee_40s_linear_infinite] whitespace-nowrap text-foreground/[0.06]">
            {[0, 1].map((copy) => (
              <span
                key={copy}
                className="text-[16vw] font-bold leading-none tracking-tighter md:text-[11vw]"
              >
                {marqueeLine}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Centered statement */}
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 text-center md:px-6">
        {badge && <Badge7 label={badge.label} />}

        {heading && (
          <h2 className="mt-4 text-balance text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">
            {heading}
          </h2>
        )}

        {labels.note && (
          <p className="mt-5 max-w-xl text-balance text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
            {labels.note}
          </p>
        )}

        {button && (
          <div className="mt-8">
            <Button12 asChild label={button.label}>
              <a href={button.href} />
            </Button12>
          </div>
        )}

        {labels.footnote && (
          <p className="mt-6 text-sm text-charcoal/60">
            {labels.footnote}
          </p>
        )}
      </div>
    </section>
  );
}

export default Cta69;
