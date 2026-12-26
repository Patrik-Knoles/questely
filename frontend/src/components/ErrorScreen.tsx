"use client";

import type { ReactNode } from "react";
import { ArrowLeft, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

const pill =
  "group inline-flex items-center justify-center gap-2 rounded-full px-[clamp(1rem,4vw,1.5rem)] py-[clamp(0.55rem,2.5vw,0.75rem)] text-[clamp(0.875rem,3.4vw,1rem)] font-semibold whitespace-nowrap transition";
const primary = cn(pill, "bg-jade text-white hover:bg-forest");
const secondary = cn(pill, "border border-border bg-white text-forest-black hover:border-jade hover:text-jade");

/** Error page layout after the 21st.dev not-found snippet (Reference.html):
 * the status code as a giant ghost behind a centred title, a short line and
 * two pill actions. Search was dropped: the site has no search to send it to.
 * Plain <a> for "home" so recovering from a crash always does a full reload. */
export default function ErrorScreen({
  code,
  title,
  description,
  retry,
}: {
  code: string;
  title: ReactNode;
  description: string;
  /** Error pages pass the boundary's retry; without it the second action is "Go back". */
  retry?: () => void;
}) {
  const goBack = () => (history.length > 1 ? history.back() : location.assign("/"));

  return (
    <section className="relative flex min-h-[70svh] items-center justify-center overflow-hidden bg-white px-6 py-16">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-[family-name:var(--font-display)] text-[clamp(8rem,34vw,24rem)] leading-none font-extrabold tracking-tighter text-forest-black/[0.04] select-none"
      >
        {code}
      </span>

      <div className="relative z-[1] mx-auto max-w-xl text-center">
        <span className="text-sm font-bold tracking-wide text-jade">Error {code}</span>
        <h1 className="mt-4 text-balance text-[clamp(2rem,8vw,3.75rem)] leading-[1.05] text-forest-black">{title}</h1>
        <p className="mt-5 text-pretty text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">{description}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {retry ? (
            <button type="button" onClick={retry} className={primary}>
              <RotateCw className="size-4 transition-transform group-hover:rotate-90" aria-hidden="true" />
              Try again
            </button>
          ) : (
            <button type="button" onClick={goBack} className={cn(secondary, "order-2 sm:order-none")}>
              <ArrowLeft className="size-4 opacity-60 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              Go back
            </button>
          )}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full reload on purpose: after a crash the client router may be broken */}
          <a href="/" className={retry ? secondary : primary}>
            Take me home
          </a>
        </div>
      </div>
    </section>
  );
}
