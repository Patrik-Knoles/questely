import KeyboardGrid from "./KeyboardGrid";

/** Statement + keyboard-grid feature showcase, GitBook/Raycast-style
 * section — Questely's real differentiators, on a plain white background.
 * Headline sits above the keyboard below `sm` and beside it from `sm` up;
 * it never overlays the graphic, so the lit keycaps stay readable. */
export default function FeatureShowcase() {
  return (
    <div className="grid gap-6 sm:grid-cols-[minmax(0,320px)_1fr] sm:items-center sm:gap-10 lg:gap-12">
      <div className="text-center sm:text-left">
        <h2 className="text-[clamp(1.25rem,3vw,2.25rem)] leading-[1.15] text-forest">
          It&rsquo;s not about cutting corners.
        </h2>
        <p className="mt-2 text-[clamp(1.25rem,3vw,2.25rem)] leading-[1.15] text-forest/60">
          It&rsquo;s about shipping work you don&rsquo;t have to redo.
        </p>
      </div>

      <div className="relative h-[clamp(260px,62vw,420px)] overflow-hidden">
        <KeyboardGrid />
      </div>
    </div>
  );
}
