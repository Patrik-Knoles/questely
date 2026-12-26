"use client";

import { useState } from "react";

const SERVICES = [
  {
    name: "Custom Software",
    desc: "Web and mobile applications, engineered end to end: discovery through deployment.",
  },
  {
    name: "Brand Identity",
    desc: "Naming, logo, guidelines, and collateral, built to hold up past the first pitch deck.",
  },
  {
    name: "Operations & VA Support",
    desc: "Inbox, scheduling, admin, and ongoing retainer support once you're live.",
  },
];

/** Sycamore's "Our Companies" list pattern — one line expanded, rest collapsed. */
export default function ServiceExpand() {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid gap-10 sm:grid-cols-[1fr_1fr] sm:items-center">
      <div className="space-y-3">
        {SERVICES.map((s, i) => (
          <button
            key={s.name}
            onClick={() => setOpen(i)}
            className={`block w-full rounded-lg border p-5 text-left transition-colors ${
              open === i
                ? "border-forest-black bg-forest-black text-mint"
                : "border-border bg-white text-forest hover:border-jade"
            }`}
          >
            <div className="font-bold">{s.name}</div>
            {open === i && (
              <p className={`mt-2 text-sm ${open === i ? "text-mint/80" : "text-charcoal/70"}`}>
                {s.desc}
              </p>
            )}
          </button>
        ))}
      </div>

      <div className="rounded-lg bg-onyx p-8 text-code-text">
        <div className="text-xs font-semibold uppercase tracking-wide text-code-accent">
          {SERVICES[open].name}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-code-text/80">{SERVICES[open].desc}</p>
        <p className="mt-4 text-sm font-semibold text-code-text">
          Delivered by one studio, not three vendors.
        </p>
      </div>
    </div>
  );
}