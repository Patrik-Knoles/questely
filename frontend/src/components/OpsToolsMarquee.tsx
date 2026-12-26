import Image from "next/image";
import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SteppedLogoMarquee } from "@/components/ui/stepped-logo-marquee";

/** Business Operations — the tools we work in: the client-supplied
 * SteppedLogoMarquee (Questely mark in the centre slot), then a CTA. */
export default function OpsToolsMarquee() {
  return (
    <section id="tools" className="scroll-mt-24 bg-white pb-[clamp(3.5rem,12vw,6rem)]">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-5 px-6 sm:px-7">
        <div className="max-w-xl text-center">
          <span className="text-sm font-bold tracking-wide text-jade">Tools we work in</span>
          <h2 className="mt-4 text-[clamp(1.25rem,6.5vw,2.25rem)] leading-[1.1] whitespace-nowrap text-forest-black">
            Your channels, <em className="text-jade not-italic">covered</em>.
          </h2>
          <p className="mt-5 text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
            Inboxes, chat and help desks: we work inside the tools your team and customers already use.
          </p>
        </div>

        <SteppedLogoMarquee
          // The strip is fixed-px (its step animation is in px), so on phones
          // scale it as a whole with zoom until all seven slots fit.
          className="w-full max-[440px]:[zoom:0.9] max-[400px]:[zoom:0.84] max-[370px]:[zoom:0.76] max-[340px]:[zoom:0.68]"
          centerMark={<Image src="/questely-icon.png" alt="Questely" width={40} height={40} className="size-10" />}
        />

        <Button className="rounded-full px-5!" asChild>
          <a href="#book">
            Start a project <ArrowUpRightIcon data-icon="inline-end" />
          </a>
        </Button>
      </div>
    </section>
  );
}
