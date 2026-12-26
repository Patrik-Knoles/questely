import type { ReactNode } from "react";
import type { Market } from "./types";
import { IconPalette, IconLaunch, IconBuild, IconBolt, IconFolder, IconWrench, IconCrown } from "@/components/icons";

export interface Package {
  icon: ReactNode;
  name: string;
  tagline: string;
  price: string;
  timeline: string;
  features: string[];
}

/** Shared across the homepage MarketExplorer and /pricing — one source for
 * the rate card so the two never drift apart. */
// Ordered cheapest → priciest (Identity < Automation < Launch < Build), same
// on both markets — international prices scale by tier, not by feature set.
export const PACKAGES: Record<Market, Package[]> = {
  local: [
    { icon: <IconPalette />, name: "Identity Package", tagline: "Look the part", price: "From ₦300,000", timeline: "2–3 weeks", features: ["Naming support + availability checks", "Logo: 3 concepts, 2 revision rounds", "Color palette + typography system", "Brand guidelines document", "Starter collateral: card, letterhead, flyer"] },
    { icon: <IconBolt />, name: "Automation Sprint", tagline: "Stop doing it manually", price: "From ₦500,000", timeline: "2–4 weeks", features: ["Workflow audit", "Top 3–5 processes automated", "Documentation + walkthrough", "30 days adjustment support"] },
    { icon: <IconLaunch />, name: "Launch Package", tagline: "Get online, properly", price: "From ₦600,000", timeline: "4–12 weeks · upsell → Care Plan", features: ["Everything in Identity (or brand audit)", "Website (5–7 pages) or MVP web app", "Basic analytics setup", "30 days post-launch support"] },
    { icon: <IconBuild />, name: "Build Package", tagline: "Custom software, engineered", price: "From ₦2,000,000", timeline: "6–16 weeks · milestone-based", features: ["Discovery & requirements docs", "Web and/or mobile application", "Testing, deployment, handover", "30 days post-launch support"] },
  ],
  international: [
    { icon: <IconPalette />, name: "Identity Package", tagline: "Look the part", price: "From $500", timeline: "2–3 weeks", features: ["Naming support + availability checks", "Logo: 3 concepts, 2 revision rounds", "Color palette + typography system", "Brand guidelines document", "Starter collateral: card, letterhead, flyer"] },
    { icon: <IconBolt />, name: "Automation Sprint", tagline: "Stop doing it manually", price: "From $1,500", timeline: "2–4 weeks", features: ["Workflow audit", "Top 3–5 processes automated", "Documentation + walkthrough", "30 days adjustment support"] },
    { icon: <IconLaunch />, name: "Launch Package", tagline: "Get online, properly", price: "From $2,000", timeline: "4–12 weeks", features: ["Everything in Identity (or brand audit)", "Website (5–7 pages) or MVP web app", "Basic analytics setup", "30 days post-launch support"] },
    { icon: <IconBuild />, name: "Build Package", tagline: "Custom software, engineered", price: "From $3,500", timeline: "6–16 weeks · milestone-based", features: ["Discovery & requirements docs", "Web and/or mobile application", "Testing, deployment, handover", "30 days post-launch support"] },
  ],
};

export const RETAINERS: Record<Market, { care: [string, string, string, string]; ops: [string, string, string, string] }> = {
  local: {
    care: ["₦200,000", "₦400,000", "₦600,000", "/mo"],
    ops: ["₦150,000", "₦300,000", "₦500,000", "/mo"],
  },
  international: {
    care: ["$10/hr", "$20/hr", "$30/hr", ""],
    ops: ["$8/hr", "$10/hr", "$15/hr", ""],
  },
};

// Partner Plan is the one fixed-fee entry in the whole rate card — no
// "From" here (unlike every other card, which genuinely starts at that
// price and can go up with scope/tier).
export const PARTNER_PRICE: Record<Market, string> = {
  local: "₦1,200,000/month",
  international: "$2,000/month",
};

export interface RetainerFeatureRow {
  label: string;
  values: [string, string, string];
}

export interface RetainerPlan {
  icon: ReactNode;
  name: string;
  tagline: string;
  tierNames: [string, string, string];
  tierHours?: [string, string, string];
  rows: RetainerFeatureRow[];
  feeLabel: string;
  fees: [string, string, string];
}

/** Full tier-comparison detail per retainer, cheapest entry-tier plan first
 * (Operations' Assist tier undercuts Care's Essential tier on both markets).
 * Hour caps only apply to the flat local pricing — international billing is
 * pure hourly, so tierHours is omitted there. */
export function retainerPlans(market: Market): RetainerPlan[] {
  const r = RETAINERS[market];
  return [
    {
      icon: <IconFolder />,
      name: "Operations Package",
      tagline: "Your business, handled",
      tierNames: ["Assist", "Manage", "Run"],
      tierHours: market === "local" ? ["20 hrs/mo", "40 hrs/mo", "80 hrs/mo"] : undefined,
      rows: [
        { label: "Email & calendar management", values: ["✓", "✓", "✓"] },
        { label: "Scheduling & coordination", values: ["✓", "✓", "✓"] },
        { label: "Research & reporting", values: ["—", "✓", "✓"] },
        { label: "Customer support handling", values: ["—", "✓", "✓"] },
        { label: "Social media management", values: ["—", "Add-on", "✓"] },
        { label: "Project coordination", values: ["—", "—", "✓"] },
      ],
      feeLabel: "Monthly fee",
      fees: [`${r.ops[0]}${r.ops[3]}`, `${r.ops[1]}${r.ops[3]}`, `${r.ops[2]}${r.ops[3]}`],
    },
    {
      icon: <IconWrench />,
      name: "Care Plan",
      tagline: "We don't disappear after launch",
      tierNames: ["Essential", "Standard", "Priority"],
      rows: [
        { label: "Updates & security patches", values: ["✓", "✓", "✓"] },
        { label: "Uptime monitoring", values: ["✓", "✓", "✓"] },
        { label: "Content/feature updates", values: ["2 hrs/mo", "6 hrs/mo", "15 hrs/mo"] },
        { label: "Response time", values: ["72 hrs", "24 hrs", "Same-day"] },
        { label: "Monthly report", values: ["—", "✓", "✓"] },
      ],
      feeLabel: "Monthly fee",
      fees: [`${r.care[0]}${r.care[3]}`, `${r.care[1]}${r.care[3]}`, `${r.care[2]}${r.care[3]}`],
    },
  ];
}

/** Partner Plan has no tier breakdown (it's the single flagship bundle), so
 * it stays a plain PricingCard rather than a tier-comparison table. */
export function partnerCard(market: Market): Package {
  return {
    icon: <IconCrown />,
    name: "Partner Plan",
    tagline: "One partner, every solution",
    price: PARTNER_PRICE[market],
    timeline: "Billed monthly · 15% off annual commitment",
    features: [
      "Care Plan (Priority tier)",
      "Operations (Manage tier)",
      "Monthly design credits",
      "Discounted build rates",
    ],
  };
}
