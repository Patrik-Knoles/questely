import Image from "next/image";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

/** Same client logos as TrustedBy, laid into the homepage's keyboard-grid
 * language (see FeatureShowcase.tsx: Key/CardKey/kb-mask) — faded ghost
 * keys around lit logo cards instead of feature copy. */
const LOGOS = [
  { src: "/clients/rocketpay.png", alt: "Rocketpay", w: 458, h: 131 },
  { src: "/clients/arbitos.png", alt: "Arbitos Oil & Gas", w: 512, h: 512 },
  { src: "/clients/providence-wave-group.png", alt: "Providence Wave Group", w: 800, h: 183 },
  { src: "/clients/betti.png", alt: "Betti", w: 800, h: 693 },
  { src: "/clients/tabapulo-palm-oil.png", alt: "Tabapulo Palm Oil", w: 766, h: 800 },
  { src: "/clients/kemmany.png", alt: "Kemmany", w: 664, h: 353 },
  { src: "/clients/felly-foods.png", alt: "Felly Foods", w: 800, h: 260 },
  { src: "/clients/tabtocool.png", alt: "Tabtocool", w: 492, h: 490 },
  { src: "/clients/pta.png", alt: "Patrick the Assistant", w: 261, h: 260 },
  { src: "/clients/woodi.png", alt: "Woodi", w: 800, h: 191 },
];

const rowGap = "gap-[clamp(5px,1vw,11px)]";

/** A faded, non-interactive key — same treatment as FeatureShowcase's
 * backdrop keys, just without a label. */
function GhostKey({ short = false, flex = "flex-1" }: { short?: boolean; flex?: string }) {
  return (
    <div
      className={`rounded-[clamp(8px,1.4vw,13px)] border border-forest/[0.075] bg-forest/[0.022] ${flex} ${
        short ? "h-[clamp(34px,5.5vw,60px)]" : "h-[clamp(60px,10vw,104px)]"
      }`}
    />
  );
}

/** A "lit keycap" holding a real client logo — same card treatment as
 * FeatureShowcase's CardKey. */
function LogoKey({ logo, flex = "flex-1" }: { logo: (typeof LOGOS)[number]; flex?: string }) {
  return (
    <AnimateIcon animateOnHover>
      <div
        className={`flex h-[clamp(60px,10vw,104px)] min-w-0 items-center justify-center overflow-hidden rounded-[clamp(8px,1.4vw,13px)] border border-forest/10 bg-white p-[clamp(8px,1.8vw,19px)] shadow-[0_20px_45px_-20px_rgba(4,52,44,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-jade/35 ${flex}`}
      >
        <Image src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} sizes="(max-width: 640px) 30vw, 240px" className="h-full w-full object-contain" style={{ width: "100%", height: "100%" }} />
      </div>
    </AnimateIcon>
  );
}

/** Oversized (125%) and centered so it crops off every edge, same as
 * FeatureShowcase's keyboard grid. */
function LogoKeyboard() {
  return (
    <div className={`kb-mask absolute top-1/2 left-1/2 flex w-[125%] -translate-x-1/2 -translate-y-1/2 flex-col ${rowGap}`}>
      <div className={`flex ${rowGap}`}>
        <GhostKey short flex="flex-[1.5]" />
        <GhostKey short />
        <GhostKey short />
        <GhostKey short />
        <GhostKey short />
        <GhostKey short />
        <GhostKey short />
      </div>

      <div className={`flex ${rowGap}`}>
        <GhostKey />
        <LogoKey logo={LOGOS[0]} flex="flex-[1.6]" />
        <LogoKey logo={LOGOS[1]} flex="flex-[1.6]" />
        <GhostKey />
        <GhostKey />
      </div>

      <div className={`flex ${rowGap}`}>
        <GhostKey flex="flex-[1.4]" />
        <LogoKey logo={LOGOS[2]} flex="flex-[1.6]" />
        <LogoKey logo={LOGOS[3]} flex="flex-[1.6]" />
        <GhostKey />
      </div>

      <div className={`flex ${rowGap}`}>
        <GhostKey flex="flex-[1.8]" />
        <LogoKey logo={LOGOS[4]} flex="flex-[1.6]" />
        <LogoKey logo={LOGOS[5]} flex="flex-[1.6]" />
        <GhostKey />
        <GhostKey />
      </div>

      <div className={`flex ${rowGap}`}>
        <GhostKey flex="flex-[1.4]" />
        <LogoKey logo={LOGOS[6]} flex="flex-[1.6]" />
        <LogoKey logo={LOGOS[7]} flex="flex-[1.6]" />
        <GhostKey />
      </div>

      <div className={`flex ${rowGap}`}>
        <GhostKey flex="flex-[2.3]" />
        <LogoKey logo={LOGOS[8]} flex="flex-[1.6]" />
        <LogoKey logo={LOGOS[9]} flex="flex-[1.6]" />
        <GhostKey />
        <GhostKey />
      </div>

      <div className={`flex ${rowGap}`}>
        <GhostKey short />
        <GhostKey short />
        <GhostKey short />
        <GhostKey short flex="flex-[1.3]" />
        <GhostKey short flex="flex-[4]" />
      </div>
    </div>
  );
}

export default function LogoScatter() {
  return (
    <div className="relative h-[clamp(300px,72vw,420px)] w-full overflow-hidden">
      <LogoKeyboard />
    </div>
  );
}
