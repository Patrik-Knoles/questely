import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SectionIndex from "@/components/SectionIndex";
import { IconBuild, IconFolder, IconPalette } from "@/components/icons";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

export const metadata: Metadata = pageMeta("/services", {
  title: "Services | Questely",
  description:
    "Software development, business operations, and branding: three service lines, one studio.",
});

const PILLARS = [
  {
    href: "/services/software-development",
    icon: <IconBuild width={32} height={32} />,
    name: "Software Development",
    desc: "Web and mobile applications, engineered end to end: discovery through deployment and ongoing maintenance.",
  },
  {
    href: "/services/business-operations",
    icon: <IconFolder width={32} height={32} />,
    name: "Business Operations",
    desc: "Virtual assistance, admin support, and workflow automation for the operational work behind the business.",
  },
  {
    href: "/services/branding",
    icon: <IconPalette width={32} height={32} />,
    name: "Branding",
    desc: "Brand identity, logo design, and the guidelines to keep it consistent everywhere you show up.",
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="bg-white pt-6 pb-20">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-jade">
            <span className="dot-blink h-1.5 w-1.5 rounded-full bg-jade" />
            What We Do
          </span>
          <h1 className="mt-4 max-w-2xl text-[clamp(1.75rem,7vw,3rem)] leading-[1.05] text-forest-black">
            Three service lines. One studio.
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
            Most businesses stitch software, ops, and brand together from three different
            vendors. Questely runs all three from one team, one thread, one standard.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <SectionIndex>Service Lines</SectionIndex>
          <div className="grid gap-5 sm:grid-cols-3">
            {PILLARS.map((p) => (
              <AnimateIcon key={p.href} animateOnHover>
                <Link
                  href={p.href}
                  className="block rounded-lg border border-border p-6 transition-colors hover:border-jade"
                >
                  <div className="text-jade">{p.icon}</div>
                  <h2 className="mt-3 text-lg font-bold text-forest">{p.name}</h2>
                  <p className="mt-2 text-sm text-charcoal/70">{p.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-jade">
                    Learn more <ArrowRightIcon size={14} />
                  </span>
                </Link>
              </AnimateIcon>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
