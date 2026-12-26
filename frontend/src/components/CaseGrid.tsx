"use client";

import { useState } from "react";
import Link from "next/link";
import type { CaseStudy, CaseStudyCategory } from "@/lib/types";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

const FILTERS: { label: string; value: CaseStudyCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Software", value: "software" },
  { label: "Operations", value: "operations" },
  { label: "Branding", value: "branding" },
];

export default function CaseGrid({ cases }: { cases: CaseStudy[] }) {
  const [filter, setFilter] = useState<CaseStudyCategory | "all">("all");
  const visible = filter === "all" ? cases : cases.filter((c) => c.category === filter);

  return (
    <div>
      <div className="inline-flex flex-wrap gap-1 rounded-full border border-border bg-white p-1 text-xs font-semibold">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-full px-4 py-2 ${
              filter === f.value ? "bg-jade text-white" : "text-charcoal/60"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 text-sm text-charcoal/60">No case studies in this category yet.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => (
            <AnimateIcon key={c.id} animateOnHover>
              <Link
                href={`/work/${c.slug}`}
                className="block rounded-lg border border-border p-6 transition-colors hover:border-jade"
              >
                <div className="text-[11px] font-semibold tracking-wide text-jade">{c.tag}</div>
                <h2 className="mt-2 text-base font-bold text-forest">{c.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm text-charcoal/70">{c.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-jade">
                  Read case study <ArrowRightIcon size={14} />
                </span>
              </Link>
            </AnimateIcon>
          ))}
        </div>
      )}
    </div>
  );
}
