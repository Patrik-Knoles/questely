import { IconClock, IconList, IconCheck, IconGlobe } from "./icons";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

const CARDS = [
  { icon: <IconClock />, lead: "Fast.", rest: "Sprints in weeks, not quarters." },
  { icon: <IconList />, lead: "One partner.", rest: "Build, run and brand." },
  { icon: <IconCheck />, lead: "Reliable.", rest: "Same-day replies on Priority." },
  { icon: <IconGlobe />, lead: "International.", rest: "We work across multiple time zones." },
];

const rowGap = "gap-[clamp(5px,1vw,11px)]";
const keyFont = "text-[clamp(8px,1.6vw,19px)]";
const shortKeyFont = "text-[clamp(7px,1.1vw,13px)]";

/** A faded, non-interactive key — the "zoomed into a keyboard" backdrop.
 * Every dimension is clamp()-based so the whole grid resizes continuously
 * with viewport width instead of jump-cutting at a breakpoint. */
function Key({ label, sup, short, flex = "flex-1" }: { label?: string; sup?: string; short?: boolean; flex?: string }) {
  // Real keycap proportions: 1u keys are square (function/modifier rows are
  // short); wider keys (tab, shift, space...) stretch to their row's height.
  const unit = flex === "flex-1";
  return (
    <div
      className={`relative rounded-[clamp(5px,1.4vw,13px)] border border-forest/[0.075] bg-forest/[0.022] ${flex} text-forest/10 ${
        short ? `${unit ? "aspect-[1/0.58]" : ""} ${shortKeyFont}` : `${unit ? "aspect-square" : ""} ${keyFont}`
      }`}
    >
      {sup && (
        <span className={`absolute top-[clamp(4px,1.5vw,16px)] left-[clamp(5px,1.7vw,18px)] text-forest/[0.075] ${keyFont}`}>
          {sup}
        </span>
      )}
      {label && (
        <span
          className={
            short
              ? "absolute bottom-[clamp(3px,1.1vw,12px)] left-[clamp(5px,1.5vw,16px)]"
              : "absolute bottom-[clamp(4px,1.5vw,16px)] left-[clamp(5px,1.7vw,18px)]"
          }
        >
          {label}
        </span>
      )}
    </div>
  );
}

/** A "lit keycap" — one of Questely's real differentiators, embedded in the grid. */
function CardKey({ card, flex = "flex-1" }: { card: (typeof CARDS)[number]; flex?: string }) {
  return (
    <AnimateIcon animateOnHover>
      <div
        className={`flex min-h-[clamp(60px,10vw,104px)] min-w-0 flex-col items-start gap-[clamp(4px,1vw,8px)] rounded-[clamp(5px,1.4vw,13px)] border border-forest/10 bg-white p-[clamp(8px,1.8vw,19px)] shadow-[0_20px_45px_-20px_rgba(4,52,44,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-jade/35 ${flex}`}
      >
        <div className="text-jade [&_svg]:h-[clamp(11px,1.8vw,16px)] [&_svg]:w-[clamp(11px,1.8vw,16px)]">
          {card.icon}
        </div>
        <p className="font-display text-[clamp(10px,2.4vw,13px)] leading-[1.28] tracking-[-0.01em] text-charcoal/60">
          <b className="font-bold text-charcoal">{card.lead}</b> {card.rest}
        </p>
      </div>
    </AnimateIcon>
  );
}

/** Oversized (125%) and centered so it crops off every edge, same
 * illusion at every screen size — a fixed ratio scales continuously
 * with its parent, no breakpoint needed. Shared by FeatureShowcase
 * (homepage) and any other section that wants the same keycap grid. */
export default function KeyboardGrid() {
  return (
    <div className={`kb-mask absolute top-1/2 left-1/2 flex w-full -translate-x-1/2 lg:w-[125%] -translate-y-1/2 flex-col ${rowGap}`}>
      <div className={`flex ${rowGap}`}>
        <Key label="esc" short flex="flex-[1.5]" />
        <Key label="F1" short />
        <Key label="F2" short />
        <Key label="F3" short />
        <Key label="F4" short />
        <Key label="F5" short />
        <Key label="F6" short />
      </div>

      <div className={`flex ${rowGap}`}>
        <Key sup="±" label="§" />
        <Key sup="!" label="1" />
        <Key sup="@" label="2" />
        <Key sup="#" label="3" />
        <Key sup="$" label="4" />
        <Key sup="%" label="5" />
        <Key sup="^" label="6" />
      </div>

      <div className={`flex ${rowGap}`}>
        <Key label="⇥" flex="flex-[1.5]" />
        <CardKey card={CARDS[0]} flex="flex-[2.2]" />
        <CardKey card={CARDS[1]} flex="flex-[2.2]" />
        <Key label="O" />
        <Key label="P" />
      </div>

      <div className={`flex ${rowGap}`}>
        <Key label="⇪" flex="flex-[1.8]" />
        <CardKey card={CARDS[2]} flex="flex-[2.2]" />
        <CardKey card={CARDS[3]} flex="flex-[2.2]" />
        <Key label="S" />
        <Key label="D" />
      </div>

      <div className={`flex ${rowGap}`}>
        <Key label="⇧" flex="flex-[2.3]" />
        <Key sup="~" label="`" />
        <Key label="Z" />
        <Key label="X" />
        <Key label="C" />
        <Key label="V" />
      </div>

      <div className={`flex ${rowGap}`}>
        <Key label="fn" short />
        <Key label="⌃" short />
        <Key label="⌥" short />
        <Key label="⌘" short flex="flex-[1.3]" />
        <Key short flex="flex-[4]" />
      </div>
    </div>
  );
}
