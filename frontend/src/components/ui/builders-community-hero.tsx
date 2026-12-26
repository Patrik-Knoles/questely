import type { ReactNode } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/* Two concentric half-rings with small UI "chips" orbiting them, a stats
 * row inside the inner ring, then a headline and tag pills. Built to the
 * client-supplied CommunityOrbit reference (only its usage demo was
 * supplied, so the component itself is written here). Everything inside
 * the ring box is sized in cqw so the whole arrangement scales as one.
 * Motion (CSS, globals.css): on load the rings draw in, chips pop in one by
 * one, then stats, headline and tags rise in; afterwards each ring's chips
 * drift back and forth along their arc (opposite directions), staying
 * upright. CSS rather than JS so the section renders with the page instead
 * of waiting for hydration. */

type Ring = "outer" | "inner";
type Base = { ring: Ring; angle: number };

export type OrbitItem = Base &
  (
    | { kind: "status"; label: string }
    | { kind: "card"; icon: ReactNode; badge?: number }
    | { kind: "pill"; icon: ReactNode; label: string }
    | { kind: "avatar"; src: string; alt: string; color: string; size?: number }
    | { kind: "check" }
  );
export type OrbitStat = { value: string; label: string };
export type OrbitTag = { icon: ReactNode; label: string; href: string };

// Ring geometry in a 640x380 box; both rings centre at (320, 330) and run
// straight on below it, fading out, so the stats have room under them too.
const W = 640;
const H = 380;
// Stats row top, in box units: below the chips on the inner ring, low
// enough that the arc is wide there and the outer stats clear it.
const STATS_Y = 262;
const CX = 320;
const CY = 330;
const R: Record<Ring, number> = { outer: 295, inner: 240 };

// px at the 640px design width -> cqw, so chips scale with the box.
// Rounded so server and client serialise the same string (hydration).
const cq = (px: number) => `${((px / W) * 100).toFixed(3)}cqw`;

// Chip offset from the ring centre (the arm pivots there while swaying).
function offset(ring: Ring, angle: number) {
  const a = (angle * Math.PI) / 180;
  return { left: cq(R[ring] * Math.cos(a)), top: cq(-R[ring] * Math.sin(a)) };
}

function Chip({ item }: { item: OrbitItem }) {
  // 7px floor: a higher one outgrows the ring on phones and chips collide.
  const chipText = { fontSize: `max(7px, ${cq(11)})` };
  switch (item.kind) {
    case "status":
      return (
        <span style={{ ...chipText, padding: `${cq(4)} ${cq(9)}`, gap: cq(5) }} className="flex items-center rounded-full bg-[#d6ecdc] font-medium whitespace-nowrap text-forest">
          <span className="flex items-center justify-center rounded-full bg-forest text-white" style={{ width: cq(12), height: cq(12) }}>
            <Check strokeWidth={3} style={{ width: "70%", height: "70%" }} />
          </span>
          {item.label}
        </span>
      );
    case "card":
      return (
        <span
          style={{ width: cq(34), height: cq(34) }}
          className="relative flex items-center justify-center rounded-lg border border-black/[0.06] bg-neutral-50 text-forest shadow-sm [&_svg]:size-[46%]"
        >
          {item.icon}
          {item.badge !== undefined && (
            <span
              style={{
                fontSize: `max(7px, ${cq(8)})`,
                padding: `0 ${cq(4)}`,
                right: cq(-12),
                bottom: cq(-6),
              }}
              className="absolute rounded-full border border-black/[0.06] bg-white text-muted-taupe"
            >
              ↑ {item.badge}
            </span>
          )}
        </span>
      );
    case "pill":
      return (
        <span
          style={{
            ...chipText,
            padding: `${cq(3)} ${cq(9)} ${cq(3)} ${cq(4)}`,
            gap: cq(5),
          }}
          className="flex items-center rounded-full border border-black/[0.06] bg-white whitespace-nowrap text-charcoal/70 shadow-sm"
        >
          <span className="flex items-center justify-center text-forest [&>svg]:size-[1.15em]">{item.icon}</span>
          {item.label}
        </span>
      );
    case "avatar": {
      const size = item.size ?? 44;
      return (
        <span style={{ width: cq(size), height: cq(size), background: item.color }} className="block overflow-hidden rounded-full border-[3px] border-white shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny local decorative PNG */}
          <img src={item.src} alt={item.alt} draggable={false} className="h-full w-full translate-y-[8%] object-cover object-top" />
        </span>
      );
    }
    case "check":
      return (
        <span style={{ width: cq(32), height: cq(32) }} className="flex items-center justify-center rounded-full bg-[#c9e6d1] shadow-sm">
          <span className="flex items-center justify-center rounded-full bg-forest text-white" style={{ width: cq(13), height: cq(13) }}>
            <Check strokeWidth={3} style={{ width: "70%", height: "70%" }} />
          </span>
        </span>
      );
  }
}

export default function CommunityOrbit({ items, stats, headline, tags, className }: { items: OrbitItem[]; stats: OrbitStat[]; headline: ReactNode; tags: OrbitTag[]; className?: string }) {
  return (
    <div className={cn("mx-auto flex max-w-[760px] flex-col items-center text-center", className)}>
      <div className="relative w-full max-w-[680px] [container-type:inline-size]" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="orbit-fade" x1="0" y1="0" x2="0" y2={H} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#d4d4d4" />
              <stop offset="0.75" stopColor="#e5e5e5" />
              <stop offset="1" stopColor="#e5e5e5" stopOpacity="0" />
            </linearGradient>
          </defs>
          {(["outer", "inner"] as Ring[]).map((ring, i) => (
            <path
              key={ring}
              d={`M ${CX - R[ring]} ${H} L ${CX - R[ring]} ${CY} A ${R[ring]} ${R[ring]} 0 0 1 ${CX + R[ring]} ${CY} L ${CX + R[ring]} ${H}`}
              pathLength={1}
              className="orbit-draw"
              style={{ animationDelay: `${i * 0.15}s` }}
              fill="none"
              stroke="url(#orbit-fade)"
              strokeWidth={ring === "inner" ? 2 : 1.25}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {(["outer", "inner"] as Ring[]).map((ring) => (
          // Arm pivots on the ring centre so its chips drift along the arc;
          // each chip counter-rotates (orbit-upright) to stay level.
          <div key={ring} className={cn("orbit-arm absolute", ring === "inner" && "orbit-inner")} style={{ left: `${(CX / W) * 100}%`, top: `${(CY / H) * 100}%` }}>
            {items
              .map((item, i) => ({ item, i }))
              .filter(({ item }) => item.ring === ring)
              .map(({ item, i }) => (
                <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={offset(item.ring, item.angle)}>
                  <div className={cn("orbit-upright", ring === "inner" && "orbit-inner")}>
                    <div className="orbit-pop" style={{ animationDelay: `${0.5 + i * 0.07}s` }}>
                      <Chip item={item} />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ))}

        <div className="absolute inset-x-0" style={{ top: `${(STATS_Y / H) * 100}%` }}>
          <dl
            // Middle stat on the centre line; the outer two tuck in beside it
            // (not spread to equal columns), keeping clear of the arc.
            className="orbit-rise grid w-full grid-cols-[1fr_auto_1fr] items-start text-center"
            style={{ columnGap: cq(20), animationDelay: "1.1s" }}
          >
            {stats.map((s, i) => (
              <div key={s.label} className={cn(i === 0 && "justify-self-end", i === 2 && "justify-self-start")}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="leading-none font-medium tracking-tight whitespace-nowrap text-forest-black" style={{ fontSize: cq(27) }}>
                  {s.value}
                </dd>
                <dd
                  className="whitespace-nowrap text-charcoal/60"
                  style={{
                    fontSize: `max(8px, ${cq(10)})`,
                    marginTop: cq(8),
                  }}
                >
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <h2 style={{ animationDelay: "1.3s" }} className="orbit-rise mt-[clamp(0.5rem,2vw,1rem)] text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">
        {headline}
      </h2>

      <div
        style={{ animationDelay: "1.45s" }}
        className="orbit-rise mt-[clamp(1.25rem,4vw,2rem)] grid w-full grid-cols-1 gap-[clamp(0.5rem,1.6vw,0.75rem)] sm:grid-cols-2 md:flex md:w-auto md:justify-center"
      >
        {tags.map((t) => (
          <Link
            key={t.label}
            href={t.href}
            className="flex items-center justify-center gap-2 rounded-full border border-black/[0.08] bg-white py-1.5 pr-4 pl-1.5 text-[clamp(0.8125rem,2.6vw,0.9375rem)] font-medium whitespace-nowrap text-charcoal/80 transition hover:-translate-y-0.5 hover:border-jade/40 hover:text-forest"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-[#e3f1e7] text-forest [&_svg]:size-3.5">{t.icon}</span>
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
