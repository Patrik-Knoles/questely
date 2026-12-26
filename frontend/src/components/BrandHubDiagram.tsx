import { BookOpen, Image as ImageIcon, Layers, Megaphone, Palette, PenTool, Shapes, Type, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// Eight brand touchpoints around the card, after GitBook's buy-vs-build hub:
// corners and edge midpoints of a frame, joined by dotted connectors.
const TILES: { Icon: LucideIcon; label: string; place: string }[] = [
  { Icon: PenTool, label: "Logo", place: "top-0 left-0" },
  { Icon: Type, label: "Typography", place: "top-0 left-1/2 -translate-x-1/2" },
  { Icon: Palette, label: "Colour", place: "top-0 right-0" },
  { Icon: Layers, label: "Collateral", place: "top-1/2 left-0 -translate-y-1/2" },
  { Icon: BookOpen, label: "Guidelines", place: "top-1/2 right-0 -translate-y-1/2" },
  { Icon: Shapes, label: "Packaging", place: "bottom-0 left-0" },
  { Icon: Megaphone, label: "Campaigns", place: "bottom-0 left-1/2 -translate-x-1/2" },
  { Icon: ImageIcon, label: "Socials", place: "bottom-0 right-0" },
];

const dash = "border-dashed border-jade border-[1.5px]";

/** Small connector arrowhead. `dir` is where it points. */
function Arrow({ dir, className }: { dir: "up" | "down" | "left" | "right"; className: string }) {
  const rot = { up: 0, right: 90, down: 180, left: 270 }[dir];
  return (
    <svg aria-hidden="true" viewBox="0 0 8 8" className={cn("absolute size-2 text-jade", className)} style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M4 1 7 7H1z" fill="currentColor" />
    </svg>
  );
}

/** Brand touchpoint hub, after GitBook's buy-vs-build diagram: eight icon
 * tiles on a frame (corners + edge midpoints) joined by dotted jade
 * connectors, with spokes running to a centre hub. Fills its parent
 * (position it absolutely); sizes via --t (tile) on an ancestor. */
export default function BrandHubDiagram({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("[--g:1rem] [--t:2rem] sm:[--g:1.5rem] sm:[--t:2.75rem] lg:[--g:2rem] lg:[--t:3rem]", className)}>
      {/* outer frame: top, bottom, left, right */}
      <span className={cn("absolute inset-x-[var(--t)] top-[calc(var(--t)/2)] border-t", dash)} />
      <span className={cn("absolute inset-x-[var(--t)] bottom-[calc(var(--t)/2)] border-t", dash)} />
      <span className={cn("absolute inset-y-[var(--t)] left-[calc(var(--t)/2)] border-l", dash)} />
      <span className={cn("absolute inset-y-[var(--t)] right-[calc(var(--t)/2)] border-l", dash)} />
      {/* spokes from the edge-midpoint tiles all the way to the centre hub */}
      <span className={cn("absolute top-[var(--t)] bottom-1/2 left-1/2 border-l", dash)} />
      <span className={cn("absolute top-1/2 bottom-[var(--t)] left-1/2 border-l", dash)} />
      <span className={cn("absolute top-1/2 right-1/2 left-[var(--t)] border-t", dash)} />
      <span className={cn("absolute top-1/2 right-[var(--t)] left-1/2 border-t", dash)} />

      {/* arrowheads: frame flows outward from the top/bottom middle, sides flow down */}
      <Arrow dir="left" className="top-[calc(var(--t)/2-3.5px)] left-1/4" />
      <Arrow dir="right" className="top-[calc(var(--t)/2-3.5px)] left-3/4" />
      <Arrow dir="left" className="bottom-[calc(var(--t)/2-4.5px)] left-1/4" />
      <Arrow dir="right" className="bottom-[calc(var(--t)/2-4.5px)] left-3/4" />
      <Arrow dir="up" className="top-1/4 left-[calc(var(--t)/2-3.5px)]" />
      <Arrow dir="down" className="top-3/4 left-[calc(var(--t)/2-3.5px)]" />
      <Arrow dir="up" className="top-1/4 right-[calc(var(--t)/2-4.5px)]" />
      <Arrow dir="down" className="top-3/4 right-[calc(var(--t)/2-4.5px)]" />
      {/* spokes point into the card */}
      <Arrow dir="down" className="top-[calc(var(--t)+var(--g)/2-4px)] left-[calc(50%-3.5px)]" />
      <Arrow dir="up" className="bottom-[calc(var(--t)+var(--g)/2-4px)] left-[calc(50%-3.5px)]" />
      <Arrow dir="right" className="top-[calc(50%-3.5px)] left-[calc(var(--t)+var(--g)/2-4px)]" />
      <Arrow dir="left" className="top-[calc(50%-3.5px)] right-[calc(var(--t)+var(--g)/2-4px)]" />

      {/* centre hub: palette with a partial jade ring */}
      <span className="absolute top-1/2 left-1/2 flex size-[calc(var(--t)*1.6)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-jade/30 bg-white text-jade shadow-[0_4px_14px_-6px_rgba(0,0,0,0.15)]">
        <svg viewBox="0 0 56 56" className="absolute inset-[14%] -rotate-90">
          <circle cx="28" cy="28" r="26" fill="none" stroke="#128561" strokeWidth="2.5" strokeDasharray="110 164" strokeLinecap="round" />
        </svg>
        <Palette className="size-[34%]" strokeWidth={1.75} />
      </span>

      {TILES.map(({ Icon, label, place }) => (
        <span
          key={label}
          title={label}
          className={cn("absolute flex size-[var(--t)] items-center justify-center rounded-2xl border border-jade/30 bg-white text-jade shadow-[0_4px_14px_-6px_rgba(0,0,0,0.15)]", place)}
        >
          <Icon className="size-[42%]" strokeWidth={1.75} />
        </span>
      ))}
    </div>
  );
}
