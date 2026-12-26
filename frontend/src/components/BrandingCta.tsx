import { ArrowUpRight } from "lucide-react";
import BrandHubDiagram from "@/components/BrandHubDiagram";

/** Branding — closing CTA: the frosted glass card (translucent white, heavy
 * backdrop blur, bright inner edge, soft shadow) sits over BrandHubDiagram,
 * drawn smaller than the card and in jade, so the whole diagram glows
 * through the glass. On phones the diagram shrinks its tiles to fit. */
export default function BrandingCta() {
  return (
    <section className="bg-white pt-[clamp(3rem,7vw,5rem)] pb-[clamp(4rem,9vw,6rem)]">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <div className="relative">
          {/* the drafted hub diagram, as the glass card's background */}
          {/* smaller than the card, so it sits wholly behind the glass and reads as a jade glow */}
          <div className="absolute inset-0 overflow-hidden">
            <BrandHubDiagram className="absolute inset-x-[3%] inset-y-[6%]" />
          </div>

          {/* the glass card, over the diagram */}
          {/* transparent glass card over the whole diagram, behind the CTA pane:
              clear fill, a light blur, thick white rim, inner edge light
              and a soft lift (GitBook's outer panel) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[32px] border-2 border-white/80 bg-transparent backdrop-blur-[2px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4),inset_0_2px_14px_rgba(255,255,255,0.8),0_30px_60px_-30px_rgba(4,52,44,0.3),0_2px_6px_rgba(0,0,0,0.04)]"
          />

          {/* outer card: fully transparent, just the shape the diagram sits in */}
          <div className="relative px-4 py-[clamp(2.5rem,7vw,4.5rem)] text-center sm:px-10">
            {/* GitBook-style frosted pane around the copy: milky white-to-clear
                fill, heavy blur, thick translucent white rim, inner edge light,
                soft lift; the diagram stays crisp outside it, blurred under it */}
            <div className="mx-auto max-w-3xl rounded-[24px] border-[1.5px] border-white/90 bg-white/35 px-6 py-[clamp(2.25rem,6vw,3.5rem)] backdrop-blur-md backdrop-saturate-150 sm:px-10">
              <h2 className="mx-auto max-w-4xl text-[clamp(1.375rem,5.5vw,3rem)] leading-[1.05] text-balance text-jade capitalize">A brand people remember, and trust.</h2>
              <p className="mx-auto mt-5 max-w-xl text-[clamp(0.9375rem,3vw,1.0625rem)] text-charcoal/80">
                Looking to sharpen your brand? We design identities that hold together on every screen, shelf and sign your business shows up on.
              </p>
              <a
                href="mailto:no-reply@questely.com"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-jade py-1.5 pr-1.5 pl-[clamp(1rem,4vw,1.5rem)] text-[clamp(0.8125rem,3.4vw,0.875rem)] font-semibold whitespace-nowrap text-white transition hover:bg-forest"
              >
                Let&rsquo;s build your brand
                <span className="flex size-9 items-center justify-center rounded-full bg-white text-jade transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
