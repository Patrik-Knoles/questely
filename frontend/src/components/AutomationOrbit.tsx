import Link from "next/link";
import OpsToolGrid from "@/components/OpsToolGrid";
import { Check } from "lucide-react";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

const STEPS = [
  "Workflow audit: we map how you currently work",
  "The manual, repetitive steps automated end to end",
  "Documentation and a walkthrough so your team isn't dependent on us",
];

/** Business Operations — Automation & Workflow Engineering section:
 * tool grid on the left, copy on the right (stacks below lg). */
export default function AutomationOrbit() {
  return (
    <section id="automation" className="scroll-mt-24 bg-white pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="min-w-0 lg:order-2">
            <span className="text-sm font-bold tracking-wide text-jade">Automation &amp; Workflow Engineering</span>
            <h2 className="mt-4 text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">
              Manual work, <em className="text-jade not-italic">automated</em> end to end.
            </h2>
            <p className="mt-5 max-w-md text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
              We connect the tools you already use so the repetitive steps run themselves, and your
              team gets the hours back.
            </p>
            <ul className="mt-6 space-y-3">
              {STEPS.map((step) => (
                <li key={step} className="flex items-start gap-3 text-[clamp(0.875rem,2.8vw,1rem)] text-charcoal/80">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-mint text-forest">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {step}
                </li>
              ))}
            </ul>
            <AnimateIcon animateOnHover>
              <Link
                href="/pricing"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-jade hover:opacity-80"
              >
                See Automation Sprint pricing <ArrowRightIcon size={14} />
              </Link>
            </AnimateIcon>
          </div>
          <div className="min-w-0 lg:order-1">
            <OpsToolGrid className="lg:ml-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
