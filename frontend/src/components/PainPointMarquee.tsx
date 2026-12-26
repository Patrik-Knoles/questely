import { IconChat, IconFolder, IconClock, IconDash, IconClipboard, IconWrench, IconBolt } from "./icons";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

const PAINS_ROW_1 = [
  { icon: <IconChat />, label: "Radio silence between updates" },
  { icon: <IconFolder />, label: "Scope creep, no warning" },
  { icon: <IconClock />, label: "Weeks of chasing status" },
  { icon: <IconDash />, label: "Work you can't verify" },
];

const PAINS_ROW_2 = [
  { icon: <IconChat />, label: "Juggling three contacts" },
  { icon: <IconClipboard />, label: "Invoices with no context" },
  { icon: <IconBolt />, label: "Deadlines that quietly slip" },
  { icon: <IconWrench />, label: "Handoffs that lose context" },
];

function PainCard({ pain, ariaHidden }: { pain: (typeof PAINS_ROW_1)[number]; ariaHidden?: boolean }) {
  return (
    <AnimateIcon animateOnHover>
      <div
        aria-hidden={ariaHidden}
        className="flex w-40 shrink-0 flex-col items-center gap-3 rounded-lg border border-border bg-white px-4 py-6 text-center shadow-sm"
      >
        <div className="text-jade">{pain.icon}</div>
        <p className="text-sm text-forest-black">{pain.label}</p>
      </div>
    </AnimateIcon>
  );
}

function PainRow({ pains, ariaHidden }: { pains: typeof PAINS_ROW_1; ariaHidden?: boolean }) {
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-stretch gap-4 pr-4">
      {pains.map((pain) => (
        <PainCard key={pain.label} pain={pain} />
      ))}
    </div>
  );
}

/** Two auto-scrolling rows of "what working with a typical vendor feels
 * like" cards — top scrolls left, bottom scrolls right — same edge-faded
 * marquee mechanics as TrustedBy's logo strip. */
export default function PainPointMarquee() {
  return (
    <div className="space-y-4">
      <div className="trusted-marquee">
        <div className="trusted-track pain-track flex w-max">
          <PainRow pains={PAINS_ROW_1} />
          <PainRow pains={PAINS_ROW_1} ariaHidden />
        </div>
      </div>
      <div className="trusted-marquee">
        <div className="trusted-track pain-track pain-track-reverse flex w-max">
          <PainRow pains={PAINS_ROW_2} />
          <PainRow pains={PAINS_ROW_2} ariaHidden />
        </div>
      </div>
    </div>
  );
}
