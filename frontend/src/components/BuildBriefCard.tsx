"use client";

import Link from "next/link";
import { useState } from "react";
import { IconRocket, IconClipboard, IconCheck, IconPalette } from "./icons";
import { TerminalIcon } from "@/components/animate-ui/icons/terminal";
import { ForkliftIcon } from "@/components/animate-ui/icons/forklift";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

const BRIEF = `## PROJECT BRIEF

Copy this, fill it in, and send it to no-reply@questely.com,
we'll come back with scope, timeline and a fixed quote within 48 hours.

## THE BUSINESS
Name:
What you do, in one line:
Who your customers are:
Website / socials (if any):

## WHAT YOU NEED
Tick all that apply:
[ ] Brand identity: naming, logo, colours, guidelines
[ ] Website or web app
[ ] Mobile app
[ ] Automation: repetitive work you want off your plate
[ ] Ongoing support: admin, operations, maintenance

## THE PROBLEM
What isn't working right now:
What it's costing you (hours, naira, customers):
What "solved" looks like:

## PRACTICALS
Ideal launch date:
Budget range:
Who signs off on decisions:
Anything already built we should work with:

## FOR ONGOING WORK ONLY
Tasks you'd hand over first:
Tools your business already runs on:
Hours you'd want covered each week:`;

const BRIEF_LINES = BRIEF.split("\n");

const SERVICES = [
  { label: "Branding", href: "/services/branding", icon: <IconPalette /> },
  { label: "Software", href: "/services/software-development", icon: <TerminalIcon size={20} /> },
  { label: "Support", href: "/services/business-operations", icon: <ForkliftIcon size={20} /> },
];

/** Functional copy-to-clipboard brief template — a real utility, not a
 * fabricated product feature. */
export default function BuildBriefCard() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(BRIEF);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="@container overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <div className="flex items-center justify-between gap-2 p-[clamp(0.75rem,4vw,1.25rem)]">
        <div className="flex min-w-0 items-center gap-[clamp(0.375rem,2vw,0.625rem)] text-[clamp(0.6875rem,3.5vw,0.9375rem)] font-semibold whitespace-nowrap text-forest-black">
          <IconRocket className="text-jade" width={18} height={18} animateOnHover />
          Build with Questely
        </div>
        <AnimateIcon animateOnHover>
          <button
            onClick={copy}
            className="flex shrink-0 items-center gap-1 rounded-lg bg-jade px-[clamp(0.5rem,2.5vw,0.75rem)] py-2 text-[clamp(0.6875rem,3vw,0.75rem)] font-semibold whitespace-nowrap text-white hover:opacity-90"
          >
            {copied ? (
              <>
                <IconCheck width={14} height={14} /> Copied
              </>
            ) : (
              <>
                <IconClipboard width={14} height={14} /> Copy<span className="hidden @md:inline"> brief</span>
              </>
            )}
          </button>
        </AnimateIcon>
      </div>

      <div className="border-t border-border" />

      <div className="relative">
        <div className="brief-scroll max-h-52 overflow-y-auto px-5 py-4">
          <pre className="font-[family-name:var(--font-jetbrains-mono)] text-xs leading-relaxed whitespace-pre-wrap">
            {BRIEF_LINES.map((line, i) => (
              <div
                key={i}
                className={line.startsWith("##") ? "font-bold text-jade" : "text-charcoal/70"}
              >
                {line || " "}
              </div>
            ))}
          </pre>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/70 to-transparent" />
      </div>

      <div className="border-t border-border" />

      <div className="p-5">
        <div className="text-center text-sm text-charcoal">Explore our services</div>
        <div className="mt-3 flex flex-col gap-3 @md:flex-row @md:flex-wrap @md:justify-center">
          {SERVICES.map((s) => (
            <AnimateIcon key={s.label} animateOnHover>
              <Link
                href={s.href}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-black/5 px-4 py-2 text-sm font-semibold text-forest-black hover:bg-black/10 @md:w-auto"
              >
                <span className="text-jade">{s.icon}</span>
                {s.label}
              </Link>
            </AnimateIcon>
          ))}
        </div>
      </div>
    </div>
  );
}
