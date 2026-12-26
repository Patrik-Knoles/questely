import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SectionIndex from "@/components/SectionIndex";
import TrustedBy from "@/components/TrustedBy";
import ContactForm from "@/components/ContactForm";
import GlobalReachCard from "@/components/GlobalReachCard";
import PainPointMarquee from "@/components/PainPointMarquee";
import TileLanes from "@/components/TileLanes";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";
import { DecryptText } from "@/components/ui/decrypt-text";

export const metadata: Metadata = pageMeta("/about", {
  title: "About | Questely",
  description: "A studio running software development, business operations, and brand identity from one team.",
});

const REACH = {
  tag: "Reach",
  title: "Across All Borders",
  desc: "Same studio, same standard, priced for your market, whether you're a local SMB or a team abroad that needs reliable ongoing support.",
  cta: { label: "Start a project", href: "#book" },
};

// NOTE: this 6-stage flow is inferred from the documented rate card mechanics
// (discovery/requirements docs, 50% upfront, milestone billing, 30-day
// post-launch support, retainer follow-on) — not given to us as an existing
// written process. Flagged for founder review/correction before this ships.
const STAGES = [
  {
    step: "01",
    name: "Conversation",
    desc: "You tell us what you're dealing with. We tell you honestly which package fits, or if you don't need us at all.",
  },
  {
    step: "02",
    name: "Discovery & scoping",
    desc: "We map your requirements against the rate card and agree a fixed scope before anything gets billed.",
  },
  {
    step: "03",
    name: "Payment & kickoff",
    desc: "For Build projects, the work is broken into milestones from this point.",
  },
  {
    step: "04",
    name: "Build",
    desc: "Design, development, or brand work happens against the agreed scope, with visibility into progress, not a black box.",
  },
  {
    step: "05",
    name: "Testing, delivery & handover",
    desc: "Balance due on delivery. You get proper training and handover, not just a login and a wave goodbye.",
  },
  {
    step: "06",
    name: "Ongoing support",
    desc: "30 days of post-launch support included. Most clients move to a Care Plan or retainer after, instead of renegotiating scope each time.",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <section className="bg-white pb-8 sm:pb-10 lg:pb-12">
        <div className="mx-auto max-w-[1120px] px-6 pt-6 text-center sm:px-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-jade">
            <span className="dot-blink h-1.5 w-1.5 rounded-full bg-jade" />
            About Questely
          </span>
          <h1 className="mx-auto mt-4 max-w-2xl text-[clamp(1.75rem,7vw,3rem)] leading-[1.05] text-forest-black">
            One studio, so you stop managing three vendors.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
            Questely is a technology and business solutions company. We
            build software, run the operational work behind it, and design the brand it
            wears, as one team, not three separate contracts.
          </p>
        </div>
      </section>

      {/* Mission statement — tile-lanes visual on the left, statement on
          the right (font sizes matched to the problems section below). */}
      <section className="bg-white py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="min-w-0">
              <TileLanes />
            </div>

            <div className="min-w-0">
              <span className="text-sm font-bold tracking-wide text-jade">Our Mission</span>
              <h2 className="mt-4 text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">
                Make competence <em className="text-jade not-italic">visible,</em> not just claimed.
              </h2>
              <p className="mt-5 max-w-md text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
                We exist to close the gap between what a business needs to run well and what it
                can actually get from a vendor, one team, one thread, work you can go check.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The problems we solve — pain-point marquee on the right, statement
          on the left. */}
      <section className="bg-white py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="order-2 min-w-0 lg:order-1">
              <span className="text-sm font-bold tracking-wide text-jade">The Problem</span>
              <h2 className="mt-4 text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">
                This is what most vendors <em className="text-jade not-italic">actually</em> feel like.
              </h2>
              <p className="mt-5 max-w-md text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
                Radio silence between milestones. Scope that grows without a warning. Invoices
                you can&rsquo;t map to a deliverable. We built Questely to remove exactly this:
                one team, one thread, nothing you have to chase.
              </p>
              <AnimateIcon animateOnHover>
                <Link
                  href="/work"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-jade hover:opacity-80"
                >
                  Get to know us <ArrowRightIcon size={14} />
                </Link>
              </AnimateIcon>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 sm:gap-6">
                <div>
                  <div className="text-xl font-bold text-forest-black sm:text-2xl">Distributed</div>
                  <div className="mt-1 text-xs text-charcoal/60">team, working across time zones</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-forest-black sm:text-2xl">3</div>
                  <div className="mt-1 text-xs text-charcoal/60">services, one studio</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-forest-black sm:text-2xl">100%</div>
                  <div className="mt-1 text-xs text-charcoal/60">independent, by design</div>
                </div>
              </div>
            </div>

            <div className="order-1 min-w-0 lg:order-2">
              <PainPointMarquee />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="min-w-0">
              <GlobalReachCard />
            </div>
            <div className="min-w-0 lg:pl-4">
              <span className="text-sm font-bold tracking-wide text-jade">{REACH.tag}</span>
              <h2 className="mt-4 text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">{REACH.title}</h2>
              <p className="mt-5 max-w-lg text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">{REACH.desc}</p>
              <AnimateIcon animateOnHover>
                <a
                  href={REACH.cta.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-jade hover:opacity-80"
                >
                  {REACH.cta.label} <ArrowRightIcon size={16} />
                </a>
              </AnimateIcon>
            </div>
          </div>
        </div>
      </section>

      <TrustedBy />

      <section id="how-we-work" className="scroll-mt-24 bg-white py-8 sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1120px] px-6 text-center sm:px-7">
          <span className="text-sm font-semibold tracking-wide text-jade">How We Work</span>
          <h2 className="mx-auto mt-4 max-w-2xl text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">
            No black box between kickoff and delivery.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
            Six stages, the same for every engagement, so you know what happens next at
            every point.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-[1120px] px-6 sm:mt-10 sm:px-7">
          <SectionIndex>The Process</SectionIndex>
          <div className="grid grid-cols-2 divide-x divide-border border-t border-border sm:grid-cols-3 lg:grid-cols-6">
            {STAGES.map((s) => (
              <div key={s.step} className="px-5 pt-6 pb-4 text-left first:pl-0 sm:pb-2">
                <div className="text-xs font-bold text-jade">{s.step}</div>
                <h3 className="mt-3 text-sm font-bold text-forest-black">{s.name}</h3>
                <p className="mt-1.5 text-xs text-charcoal/70">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA — sits directly above the footer. */}
      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1120px] px-6 text-center sm:px-7">
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-jade">
            <span className="dot-blink h-1.5 w-1.5 rounded-full bg-jade" />
            Make Your Next Move
          </span>
          <h2 className="mx-auto mt-4 max-w-xl text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1]">
            <DecryptText text={"Let’s make something"} speed={70} stagger={90} />{" "}
            <DecryptText text="clearer together." accent="jade" speed={70} stagger={90} startDelay={1250} />
          </h2>
          <AnimateIcon animateOnHover>
            <Link
              href="#contact"
              className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-jade px-[clamp(0.875rem,4vw,1.5rem)] py-[clamp(0.5rem,2.5vw,0.75rem)] font-display text-sm font-bold whitespace-nowrap text-white transition hover:opacity-90"
            >
              Tell us what you&rsquo;re building <ArrowRightIcon size={16} />
            </Link>
          </AnimateIcon>
        </div>
      </section>

      <ContactForm />
    </PageShell>
  );
}
