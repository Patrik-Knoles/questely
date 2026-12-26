import type { CSSProperties } from "react";
import Image from "next/image";
import PhoneMock from "@/components/PhoneMock";
import { IDCardLanyard } from "@/components/ui/id-card-lanyard";

// Poster treatment after the422brand.com's service cards: halftone dots
// fading in from the top-left, a soft yellow glow, a heavy uppercase title.
const dots = (color: string): CSSProperties => ({
  backgroundImage: `radial-gradient(circle, ${color} 1.1px, transparent 1.4px)`,
  backgroundSize: "9px 9px",
  maskImage: "linear-gradient(125deg, #000 0%, #000 18%, transparent 58%)",
  WebkitMaskImage: "linear-gradient(125deg, #000 0%, #000 18%, transparent 58%)",
});
const poster = "font-[family-name:var(--font-display)] font-extrabold uppercase leading-[0.88] tracking-[-0.055em]";

/** Branding hero visual — the client-supplied product-mockup layout (a
 * tilted front card, two cards stacked behind it, a tilted phone over its
 * corner) carrying the422brand-style service posters: Brand identity on the
 * front, Merchandise production and Branding promotions behind (jade and
 * forest, as approved). The mint-mist glow and halftone come from that
 * reference by request. On phones the cards hide and the phone sits centred. */
export default function BrandingMockups() {
  return (
    <div className="relative isolate mx-auto mt-8 w-full max-w-md max-sm:mt-12 max-sm:mb-16 max-sm:w-[28rem] min-[560px]:max-sm:[zoom:0.74] min-[480px]:max-[559px]:[zoom:0.62] min-[400px]:max-[479px]:[zoom:0.5] min-[360px]:max-[399px]:[zoom:0.45] max-[359px]:[zoom:0.4] sm:mt-16 sm:mb-10 lg:mt-12 lg:mr-28 lg:mb-0 sm:max-lg:[zoom:0.86] lg:max-xl:[zoom:0.68] xl:mr-6 xl:[zoom:0.88]" aria-hidden="true">
      {/* Front card: the "Brand identity" poster */}
      <div className="relative h-[25rem] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl transition-transform duration-300 rotate-2 hover:rotate-1">
        <div className="absolute inset-0" style={dots("rgba(31,45,34,.75)")} />
        <div className="absolute top-1/2 -right-20 size-72 -translate-y-1/2 rounded-full bg-mint blur-2xl" />
        <p className={`absolute inset-x-0 top-14 text-center text-[2.6rem] text-[#1f2d22] ${poster}`}>Brand identity</p>

        {/* Lanyard ID card hanging under the title (client-supplied
            IDCardLanyard, contained here): drag to swing, click to flip. */}
        <div className="absolute inset-0">
          <IDCardLanyard
            name="Ada Nwosu"
            role="Creative Director"
            brand="QUESTELY"
            brandTagline="Brand · Build · Operate"
            brandMark={<Image src="/questely-icon.png" alt="" width={14} height={14} className="size-3.5" />}
            pillars={["Brand", "Build", "Operate"]}
            location="Lagos, NG"
            idNumber="QL-0412"
            validThru="12/2029"
            site="questely.com/work"
            footer={["Design", "Build", "Operate"]}
            anchorX="50%"
            anchorY={116}
            restLength={30}
            scale={0.5}
            zIndex={1}
            showHint={false}
          />
        </div>
      </div>

      {/* Cards behind, fanned out left and right as in the reference so their
          posters read: "Merchandise production" and "Branding promotions". */}
      <div className="absolute inset-0 -z-10 -translate-x-[27%] translate-y-6 scale-[.88] -rotate-[7deg] overflow-hidden rounded-2xl bg-jade shadow-xl">
        <div className="absolute inset-0" style={dots("rgba(218,249,242,.5)")} />
        <p className={`absolute top-16 left-7 text-[2.2rem] text-mint ${poster}`}>
          Merchandise
          <br />
          production
        </p>
      </div>
      <div className="absolute inset-0 -z-10 translate-x-[27%] translate-y-6 scale-[.88] rotate-[7deg] overflow-hidden rounded-2xl bg-forest shadow-xl">
        <div className="absolute inset-0 [transform:scaleX(-1)]" style={dots("rgba(218,249,242,.4)")} />
        <p className={`absolute top-16 right-7 text-right text-[2.2rem] text-mint ${poster}`}>
          Branding
          <br />
          promotions
        </p>
      </div>

      {/* Phone: the software page's iPhone mock, tilted over the window's corner */}
      <div className="absolute -right-24 -bottom-4 w-56 -rotate-12 transition-transform duration-300 hover:-rotate-6 sm:-right-12 sm:-bottom-12 sm:w-44 max-sm:-right-12 max-sm:-bottom-12 max-sm:w-44">
        <PhoneMock />
      </div>
    </div>
  );
}
