"use client";

import { useState } from "react";
import type { Market } from "@/lib/types";
import { retainerPlans, partnerCard, type RetainerPlan } from "@/lib/pricing";
import PricingCard from "./PricingCard";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

function Cell({ value }: { value: string }) {
  if (value === "✓") return <span className="font-bold text-jade">✓</span>;
  if (value === "—") return <span className="text-charcoal/30">—</span>;
  return <span className="text-charcoal/80">{value}</span>;
}

// Middle tier (Standard / Manage) is the one we steer people toward within
// a tiered plan's own table.
const POPULAR_TIER = 1;

function TieredPlanDetails({ plan, minRows }: { plan: RetainerPlan; minRows: number }) {
  const filler = Array.from({ length: Math.max(0, minRows - plan.rows.length) }, (_, i) => ({
    label: `filler-${i}`,
    values: ["", "", ""] as [string, string, string],
  }));

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-border">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-[clamp(0.65rem,2vw,0.875rem)]">
            <thead>
              <tr className="bg-jade text-left text-white">
                <th className="p-[clamp(0.4rem,2vw,1rem)] font-normal">Features</th>
                {plan.tierNames.map((t, i) => (
                  <th key={t} className="p-[clamp(0.4rem,2vw,1rem)] font-bold break-words">
                    {t}
                    {plan.tierHours && (
                      <span className="block font-normal text-white/70">{plan.tierHours[i]}</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...plan.rows, ...filler].map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <td className="p-[clamp(0.4rem,2vw,1rem)] break-words text-charcoal/80">{row.label.startsWith("filler-") ? " " : row.label}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className="p-[clamp(0.4rem,2vw,1rem)] break-words">
                      <Cell value={v} />
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-[clamp(0.4rem,2vw,1rem)] font-bold break-words text-forest-black">Monthly fee</td>
                {plan.fees.map((f, i) => (
                  <td key={i} className="p-[clamp(0.4rem,2vw,1rem)] font-bold break-words text-jade">
                    {f}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <AnimateIcon animateOnHover>
          <a
            href="#book"
            className="inline-flex items-center gap-1.5 rounded-lg bg-jade px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
          >
            Get started with {plan.tierNames[POPULAR_TIER]} <ArrowRightIcon size={16} />
          </a>
        </AnimateIcon>
      </div>
    </div>
  );
}

/** Plan-level cards (Operations Package / Care Plan / Partner Plan), each
 * showing its cheapest entry price — click one to reveal its full
 * tier-comparison table underneath, one plan's details on screen at a time. */
export default function RetainerSection({ market }: { market: Market }) {
  const plans = retainerPlans(market);
  const partner = partnerCard(market);

  const cards = [
    ...plans.map((p) => ({ name: p.name, price: `From ${p.fees[0]}` })),
    { name: partner.name, price: partner.price },
  ];
  const popularIndex = cards.findIndex((c) => c.name === "Care Plan");
  const minRows = Math.max(...plans.map((p) => p.rows.length));

  const [active, setActive] = useState(popularIndex);

  return (
    <div>
      <div className="grid grid-cols-3 gap-[clamp(0.5rem,2vw,1rem)]">
        {cards.map((card, i) => (
          <button
            key={card.name}
            type="button"
            onClick={() => setActive(i)}
            className={`min-w-0 rounded-2xl border p-[clamp(0.6rem,3vw,1.5rem)] text-left transition ${
              active === i ? "border-jade ring-1 ring-jade" : "border-border hover:border-jade/40"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="text-[clamp(0.65rem,2.5vw,1rem)] font-bold whitespace-nowrap text-forest-black">{card.name}</span>
              {i === popularIndex && (
                <span className="rounded-full bg-jade px-[clamp(0.35rem,1.5vw,0.625rem)] py-1 text-[clamp(0.5rem,1.4vw,0.625rem)] font-bold whitespace-nowrap text-white uppercase">
                  Popular
                </span>
              )}
            </div>
            <div className="mt-3 text-[clamp(0.75rem,3.5vw,1.5rem)] font-bold whitespace-nowrap text-jade">{card.price}</div>
          </button>
        ))}
      </div>

      <div className="mt-6">
        {active < plans.length ? (
          <TieredPlanDetails plan={plans[active]} minRows={minRows} />
        ) : (
          <div className="max-w-md overflow-hidden rounded-2xl border border-border">
            <PricingCard {...partner} />
          </div>
        )}
      </div>
    </div>
  );
}
