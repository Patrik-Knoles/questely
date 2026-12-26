import type { IconType } from "react-icons";
import {
  SiAirtable,
  SiCalendly,
  SiGmail,
  SiGoogledrive,
  SiGooglesheets,
  SiNotion,
  SiTrello,
  SiZapier,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6"; // Simple Icons dropped LinkedIn
import { cn } from "@/lib/utils";

// null = empty textured tile, as in the reference's "Seamless Integration"
// grid. Tools are the everyday stack ops work runs on, in the site's
// jade/onyx two-tone (same as the Software page's language marks).
const ROWS: ({ Icon: IconType; name: string; color: string } | null)[][] = [
  [null, { Icon: SiNotion, name: "Notion", color: "text-onyx" }],
  [
    null,
    { Icon: SiGoogledrive, name: "Google Drive", color: "text-jade" },
    { Icon: SiZapier, name: "Zapier", color: "text-onyx" },
  ],
  [
    { Icon: SiTrello, name: "Trello", color: "text-onyx" },
    { Icon: SiGmail, name: "Gmail", color: "text-jade" },
  ],
  [
    null,
    { Icon: FaLinkedin, name: "LinkedIn", color: "text-jade" },
    { Icon: SiAirtable, name: "Airtable", color: "text-onyx" },
  ],
  [
    { Icon: SiGooglesheets, name: "Google Sheets", color: "text-jade" },
    { Icon: SiCalendly, name: "Calendly", color: "text-onyx" },
  ],
];

/** Checkerboard of tool tiles (5x5 lattice, tiles on the odd squares) —
 * port of the client-supplied "Seamless Integration" visual, recoloured
 * for the white page. Used in the Automation & Workflow section. */
export default function OpsToolGrid({ className }: { className?: string }) {
  return (
    <div className={cn("mx-auto grid w-fit grid-cols-5", className)} aria-label="Tools we run your operations in">
      {ROWS.flatMap((row, r) => {
        const cols = r % 2 === 0 ? [1, 3] : [0, 2, 4];
        return row.map((tile, i) => (
          <div
            key={`${r}-${i}`}
            style={{ gridRow: r + 1, gridColumn: cols[i] + 1 }}
            title={tile?.name}
            className={cn(
              "flex size-[clamp(3.25rem,14vw,4.5rem)] items-center justify-center rounded-xl border",
              tile
                ? "border-black/10 bg-white shadow-[0_8px_24px_-12px_rgba(4,52,44,0.25)]"
                : "border-black/5 bg-[repeating-linear-gradient(135deg,rgba(4,52,44,0.035)_0_2px,transparent_2px_7px)]",
            )}
          >
            {tile && <tile.Icon aria-label={tile.name} className={cn("size-[42%]", tile.color)} />}
          </div>
        ));
      })}
    </div>
  );
}
