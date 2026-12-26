import Image from "next/image";
import { IconClock, IconList, IconCheck, IconGlobe } from "@/components/icons";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

/** Same 4 differentiators as the homepage keyboard section (FeatureShowcase),
 * reused here as hexagon nodes radiating off a center Questely mark — GitBook
 * "Industries" hex-diagram style, recolored to jade instead of orange. */
const NODES = [
  { icon: <IconClock />, top: 8, left: 218 },
  { icon: <IconList />, top: 148, left: 358 },
  { icon: <IconCheck />, top: 288, left: 218 },
  { icon: <IconGlobe />, top: 148, left: 78 },
];

const HEX_CLIP = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

function HexNode({
  children,
  size,
  className = "",
  style,
}: {
  children: React.ReactNode;
  size: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute flex items-center justify-center bg-white/95 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.4)] ${className}`}
      style={{ width: size, height: size, clipPath: HEX_CLIP, ...style }}
    >
      {children}
    </div>
  );
}

export default function HexNetwork() {
  return (
    <div className="relative mx-auto h-[368px] w-full max-w-[456px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 456 368" fill="none" aria-hidden="true">
        {NODES.map((n, i) => {
          const nx = n.left + 40;
          const ny = n.top + 40;
          const cx = 228;
          const cy = 184;
          const mx = (nx + cx) / 2;
          const my = (ny + cy) / 2;
          return (
            <g key={i}>
              <line
                x1={cx}
                y1={cy}
                x2={nx}
                y2={ny}
                stroke="var(--color-jade)"
                strokeOpacity={0.35}
                strokeWidth={1.5}
                strokeDasharray="1 6"
                strokeLinecap="round"
              />
              <circle cx={mx} cy={my} r={3.5} fill="var(--color-jade)" />
            </g>
          );
        })}
      </svg>

      <HexNode size={92} className="text-forest-black" style={{ top: 138, left: 182 }}>
        <Image src="/questely-icon.png" alt="" width={40} height={40} />
      </HexNode>

      {NODES.map((n, i) => (
        <AnimateIcon key={i} animateOnHover>
          <HexNode size={80} className="text-jade [&_svg]:h-6 [&_svg]:w-6" style={{ top: n.top, left: n.left }}>
            {n.icon}
          </HexNode>
        </AnimateIcon>
      ))}
    </div>
  );
}
