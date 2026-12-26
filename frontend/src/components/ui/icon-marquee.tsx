import type { ComponentType } from "react";
import { cn } from "@/lib/utils";

type IconTile = { Icon: ComponentType<{ size?: number; className?: string }>; color: string };

/** Rows of icon tiles drifting horizontally (alternate rows reversed),
 * with frosted-glass blur on the left and right edges. Drift is plain CSS
 * (`.icon-marquee-*` in globals.css) so it runs on the compositor. */
export function IconMarquee({ icons, className }: { icons: IconTile[]; className?: string }) {
  const rowSize = Math.ceil(icons.length / 4);
  const rows = Array.from({ length: 4 }, (_, i) => icons.slice(i * rowSize, (i + 1) * rowSize));

  return (
    <div className={cn("relative flex flex-col justify-center gap-4 overflow-hidden", className)}>
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={cn("flex w-max gap-4", rowIndex % 2 === 0 ? "icon-marquee-left" : "icon-marquee-right")}
        >
          {/* Row repeated 4x: the -50% loop shifts by exactly two copies,
              and two copies are always wider than the container. */}
          {[...row, ...row, ...row, ...row].map(({ Icon, color }, i) => (
            <div
              key={i}
              aria-hidden={i >= row.length}
              className={cn(
                "flex size-20 shrink-0 items-center justify-center rounded-2xl bg-white ring ring-black/5 sm:size-24",
                color,
              )}
            >
              <Icon size={44} />
            </div>
          ))}
        </div>
      ))}
      <div className="icon-marquee-glass left-0 [mask-image:linear-gradient(to_right,#000,transparent)]" aria-hidden="true" />
      <div className="icon-marquee-glass right-0 [mask-image:linear-gradient(to_left,#000,transparent)]" aria-hidden="true" />
    </div>
  );
}
