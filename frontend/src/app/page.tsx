import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollButton from "@/components/ScrollButton";
import FadeIn from "@/components/FadeIn";
import BuildBriefCard from "@/components/BuildBriefCard";
import PillarShowcase from "@/components/PillarShowcase";
import FeatureShowcase from "@/components/FeatureShowcase";
import ProcessDiagram from "@/components/ProcessDiagram";
import TrustedBy from "@/components/TrustedBy";
import WorksShowcase from "@/components/WorksShowcase";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

// No page-level data fetch remains (AskCloud replaced the last consumer,
// MarketExplorer), so nothing here needs force-dynamic or an artificial
// delay — Next statically generates this page and serves it instantly.
export default function HomePage() {
  return (
    <>
      <Header />

      <section className="relative overflow-hidden bg-white pt-20 sm:pt-24 lg:pt-28">
        <div className="relative mx-auto w-full max-w-[1120px] px-6 pt-6 pb-16 sm:px-7">
          <FadeIn className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-sm text-charcoal/70">
                <span className="rounded-full bg-jade px-2 py-0.5 text-[10px] font-bold text-white uppercase">
                  New
                </span>
                <AnimateIcon animateOnHover>
                  <Link href="/work" className="inline-flex items-center gap-1 whitespace-nowrap hover:text-jade">
                    Case ledger: real client work <ArrowRightIcon size={16} />
                  </Link>
                </AnimateIcon>
              </span>
              <h1 className="mt-5 max-w-xl text-[clamp(1.75rem,7vw,3rem)] leading-[1.05]">
                One studio for Branding, Software, and Business Operations.
              </h1>
              <p className="mt-5 max-w-xl text-[clamp(0.9375rem,3vw,1.125rem)] text-muted-taupe">
                Questely builds identity systems, ships production software, and runs
                the operations support behind them for local SMBs and international teams
                alike.
              </p>
              <div className="mt-7 flex gap-[clamp(0.5rem,2vw,0.75rem)]">
                <AnimateIcon animateOnHover>
                  <a
                    href="#book"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-onyx px-[clamp(0.75rem,4vw,1rem)] py-[clamp(0.4rem,2vw,0.5rem)] text-[clamp(0.75rem,3vw,0.875rem)] font-bold whitespace-nowrap text-white transition hover:bg-jade"
                  >
                    Start a project <ArrowRightIcon size={16} />
                  </a>
                </AnimateIcon>
                <Link
                  href="/pricing"
                  className="rounded-full bg-jade px-[clamp(0.75rem,4vw,1rem)] py-[clamp(0.4rem,2vw,0.5rem)] text-center text-[clamp(0.75rem,3vw,0.875rem)] font-bold whitespace-nowrap text-white hover:opacity-90"
                >
                  See pricing
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none">
              <BuildBriefCard />
            </div>
          </FadeIn>
        </div>
      </section>

      <div id="services" className="scroll-mt-24">
        <PillarShowcase />
      </div>

      <section className="bg-white pt-0 pb-16">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <FadeIn>
            <FeatureShowcase />
          </FadeIn>
        </div>
      </section>

      <TrustedBy />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
          <FadeIn>
            <ProcessDiagram />
          </FadeIn>
        </div>
      </section>

      <WorksShowcase />

      <Footer />
      <ScrollButton />
    </>
  );
}
