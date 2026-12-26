import type { CSSProperties } from "react";
import { ChevronDown, FileSymlink, Paperclip, Sparkles } from "lucide-react";
import { TextMarquee } from "@/components/ui/text-marquee";

// Geometry measured off the GitBook Agent hero image (1136 x 684): px in
// that image -> cqw, so the whole piece scales as one unit.
const cq = (px: number) => `${((px / 1136) * 100).toFixed(3)}cqw`;
// cq() with a floor in px, so small screens stay readable.
const fl = (px: number, min: number) => `max(${min}px, ${cq(px)})`;

// Back cards peeking out below the main card: left inset, right inset, drop.
const BACK = [
  { l: 55, r: 66, y: 56 },
  { l: 22, r: 32, y: 27 },
];

const TASKS = ["inbox", "calendar", "invoices", "bookings", "reports", "emails"];

/** Business Operations hero visual — straightened take on the GitBook Agent
 * "ask anything" graphic: a frosted prompt card with two cards stacked
 * beneath, and a text marquee above cycling through the tasks we handle.
 * On desktop it fills the hero cell and the last stacked card lines up with the
 * base of the hero buttons. */
export default function OpsAskCard() {
  return (
    <div
      // Phones: just tall enough for the card, its stack and the marquee.
      // sm up: the reference proportions (560px max, 1136:650 box); lg fills the hero cell.
      className="relative mx-auto h-(--h) min-h-[262px] w-full [container-type:inline-size] sm:aspect-[1136/650] sm:h-auto sm:min-h-[270px] sm:max-w-[560px] lg:mr-0 lg:aspect-auto lg:h-full"
      style={{ "--h": `calc(${cq(322)} + 130px)` } as CSSProperties}
      aria-hidden="true"
    >
      <div
        // Phones: full content width (edges line up with the hero text);
        // sm up: the reference's inset proportions.
        className="absolute bottom-(--card-b) left-0 w-full sm:bottom-(--card-b-sm) sm:left-(--card-x) sm:w-(--card-w) lg:bottom-(--card-lg)"
        style={{ height: fl(238, 108), "--card-b": cq(60), "--card-b-sm": cq(112), "--card-lg": cq(BACK[0].y), "--card-x": cq(112), "--card-w": cq(911) } as CSSProperties}
      >
        {BACK.map(({ l, r, y }) => (
          <div
            key={y}
            className="absolute rounded-[3.5cqw] border border-black/[0.06] bg-[#f7f7f7] shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)]"
            style={{ left: cq(l), right: cq(r), top: cq(y), bottom: cq(-y) }}
          />
        ))}

        {/* Main prompt card (frosted, so the stack reads faintly through).
            Sizes follow the reference via cqw but never drop below
            readable minimums on phones. */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-[3.5cqw] border border-white bg-[#f6f6f6]/85 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.3)] backdrop-blur-md"
          style={{ padding: `${fl(38, 14)} ${fl(38, 16)} ${fl(25, 12)}` }}
        >
          <p className="leading-none whitespace-nowrap text-[#5d5f66]" style={{ fontSize: fl(34, 14) }}>
            Ask Questely to handle anything
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center text-jade" style={{ gap: fl(36, 14) }}>
              <FileSymlink style={{ width: fl(40, 18), height: fl(40, 18) }} strokeWidth={1.75} />
              <Paperclip style={{ width: fl(38, 17), height: fl(38, 17) }} strokeWidth={1.75} />
              <span className="flex flex-col items-center" style={{ gap: fl(3, 1) }}>
                <Sparkles style={{ width: fl(32, 15), height: fl(32, 15) }} strokeWidth={1.75} />
                <span className="border-t-2 border-dashed border-jade" style={{ width: fl(38, 17) }} />
              </span>
              <ChevronDown style={{ width: fl(30, 14), height: fl(30, 14) }} strokeWidth={1.75} />
            </div>
            <span
              className="flex items-center justify-center rounded-[max(6px,0.9cqw)] bg-jade leading-none text-white"
              style={{ width: fl(115, 56), height: fl(58, 28), fontSize: fl(29, 13) }}
            >
              Send
            </span>
          </div>
        </div>

        {/* TextMarquee "prefix/word" design, plain on the page, above the card. */}
        <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: `calc(100% + ${cq(24)})` }}>
          <TextMarquee
            height={120}
            prefix={<span className="text-xl text-charcoal/55 sm:text-2xl">questely/</span>}
          >
            {TASKS.map((t) => (
              <span key={t} className="text-xl font-bold whitespace-nowrap text-forest-black sm:text-2xl">
                {t}
              </span>
            ))}
          </TextMarquee>
        </div>
      </div>
    </div>
  );
}
