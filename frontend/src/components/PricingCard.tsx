"use client";

import { useState, type ReactNode } from "react";
import { IconCheck } from "@/components/icons";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

export interface PricingCardProps {
  icon: ReactNode;
  name: string;
  tagline: string;
  price: string;
  features: string[];
  timeline: string;
  featured?: boolean;
}

/** Splits "From $500" into a small prefix + big amount, and "$2,000/month"
 * into a big amount + small suffix, so "From" and "/month" render at the
 * same small size on either side of the big number. */
function splitPrice(price: string) {
  let rest = price;
  let prefix: string | null = null;
  if (rest.startsWith("From ")) {
    prefix = "From";
    rest = rest.slice(5);
  }
  const suffixMatch = rest.match(/(\/\w+)$/);
  const suffix = suffixMatch ? suffixMatch[1] : null;
  const amount = suffix ? rest.slice(0, -suffix.length) : rest;
  return { prefix, amount, suffix };
}

/** Centered price-first card — name label, big price, billing cadence,
 * feature checklist, divider, CTA, description caption below the button.
 * Hovering anywhere on the card (not just the icon itself) triggers the
 * icon's animation. */
export default function PricingCard({
  icon,
  name,
  tagline,
  price,
  features,
  timeline,
  featured = false,
}: PricingCardProps) {
  const [hovered, setHovered] = useState(false);
  const { prefix, amount, suffix } = splitPrice(price);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-white p-6 text-center ${
        featured ? "border-2 border-jade" : "border-border"
      }`}
    >
      {featured && (
        <span className="absolute top-0 right-0 rounded-tr-2xl rounded-bl-xl bg-jade px-3 py-1 text-[10px] font-bold tracking-wide text-white uppercase">
          Popular
        </span>
      )}
      <AnimateIcon animate={hovered}>
        <div className="flex justify-center text-jade">{icon}</div>
      </AnimateIcon>
      <p className="mt-3 text-sm font-semibold text-charcoal/60">{name}</p>
      <div className="mt-3 flex items-baseline justify-center gap-1 text-jade">
        {prefix && <span className="text-sm font-semibold">{prefix}</span>}
        <span className="text-[clamp(1.75rem,8vw,2.25rem)] font-bold whitespace-nowrap">{amount}</span>
        {suffix && <span className="text-sm font-semibold">{suffix}</span>}
      </div>
      <p className="mt-1 text-xs text-charcoal/50">{timeline}</p>

      <div className="mt-5 h-px bg-border" />

      <ul className="mt-5 flex-1 space-y-2.5 text-left text-sm text-charcoal/80">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <AnimateIcon animate={hovered}>
              <IconCheck className="mt-0.5 shrink-0 text-jade" />
            </AnimateIcon>
            <span className="min-w-0 break-words">{f}</span>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-xs text-charcoal/50">{tagline}</p>
      <a
        href="#book"
        className="mx-auto mt-4 inline-flex w-[90%] items-center justify-center gap-1.5 rounded-lg bg-jade px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
      >
        Get started <ArrowRightIcon size={16} />
      </a>
    </div>
  );
}
