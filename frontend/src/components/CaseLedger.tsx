"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { CaseStudy } from "@/lib/types";

/**
 * DESIGN.md risk #1: deliberately NOT an auto-rotating testimonial carousel
 * (every reference competitor has one, nobody trusts auto-rotating quotes).
 * One case in full view, manually paged, labeled stat block as proof.
 */
export default function CaseLedger({ cases }: { cases: CaseStudy[] }) {
  const [index, setIndex] = useState(0);

  if (cases.length === 0) {
    return (
      <p className="text-sm text-charcoal/60">
        Case studies coming soon, content in progress.
      </p>
    );
  }

  const current = cases[index];
  const go = (delta: number) => {
    setIndex((i) => (i + delta + cases.length) % cases.length);
  };

  return (
    <div className="mt-7 rounded-xl border border-border p-6 sm:p-8">
      <div className="grid gap-8 sm:grid-cols-[1fr_1.4fr]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`stats-${current.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <dl className="text-sm">
              {current.client_name && (
                <Row label="client" value={current.client_name} />
              )}
              <Row label="category" value={current.tag} />
              {current.stack && <Row label="stack" value={current.stack} />}
              {current.timeline && <Row label="timeline" value={current.timeline} />}
            </dl>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${current.id}`}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-lg font-bold text-forest">{current.title}</h3>
            <p className="mt-2 text-charcoal/80">{current.description}</p>
            {current.quote && (
              <p className="mt-4 font-display text-lg font-medium text-forest">
                &ldquo;{current.quote}&rdquo;
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {cases.length > 1 && (
        <div className="mt-5 flex items-center gap-3 text-xs text-jade">
          <button onClick={() => go(-1)} className="hover:underline" aria-label="Previous case">
            &lsaquo; prev
          </button>
          <span className="text-charcoal/50">
            {String(index + 1).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}
          </span>
          <button onClick={() => go(1)} className="hover:underline" aria-label="Next case">
            next &rsaquo;
          </button>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-border py-2">
      <span className="text-charcoal/50">{label}</span>
      <span className="text-forest">{value}</span>
    </div>
  );
}
