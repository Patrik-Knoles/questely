import Image from "next/image";

// `big: true` = square icon-mark logos (Arbitos, Betti, Tabapulo, Tabtocool) —
// at the same height as a wordmark like Felly Foods they read visually
// smaller, so they get a taller box to match Felly Foods' footprint.
const LOGOS = [
  { src: "/clients/rocketpay.png", alt: "Rocketpay", w: 458, h: 131 },
  { src: "/clients/arbitos.png", alt: "Arbitos Oil & Gas", w: 512, h: 512, big: true },
  { src: "/clients/providence-wave-group.png", alt: "Providence Wave Group", w: 800, h: 183 },
  { src: "/clients/betti.png", alt: "Betti", w: 800, h: 693, big: true },
  { src: "/clients/tabapulo-palm-oil.png", alt: "Tabapulo Palm Oil", w: 766, h: 800, big: true },
  { src: "/clients/kemmany.png", alt: "Kemmany", w: 664, h: 353, big: true },
  { src: "/clients/felly-foods.png", alt: "Felly Foods", w: 800, h: 260 },
  { src: "/clients/tabtocool.png", alt: "Tabtocool", w: 492, h: 490, big: true },
  { src: "/clients/pta.png", alt: "Patrick the Assistant", w: 261, h: 260, big: true },
  { src: "/clients/woodi.png", alt: "Woodi", w: 800, h: 191 },
];

function LogoRow({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center gap-16 pr-16">
      {LOGOS.map((logo) => (
        <Image
          key={logo.alt}
          src={logo.src}
          alt={logo.alt}
          width={logo.w}
          height={logo.h}
          sizes="160px"
          className={`w-auto shrink-0 object-contain opacity-60 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0 ${
            logo.big ? "h-16" : "h-8"
          }`}
        />
      ))}
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section className="bg-white py-8 sm:py-10 lg:py-14">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <p className="text-center text-sm text-charcoal/50">Trusted by teams at</p>
        <div className="trusted-marquee mt-8">
          <div className="trusted-track flex w-max">
            <LogoRow />
            <LogoRow ariaHidden />
          </div>
        </div>
      </div>
    </section>
  );
}