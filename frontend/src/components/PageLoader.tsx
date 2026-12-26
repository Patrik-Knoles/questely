"use client";

import { useEffect, useState } from "react";
import { GlassIconReveal } from "@/components/ui/liquid-glass-logo-reveal";
import { cn } from "@/lib/utils";

/** The Questely mark in the glass reveal, on the page's white. Loops until removed. */
export function LogoReveal({
  className,
  onComplete,
  clearBackground,
}: {
  className?: string;
  onComplete?: () => void;
  clearBackground?: boolean;
}) {
  return (
    <GlassIconReveal
      logo="/questely-mark.png"
      label="Loading Questely"
      look="light"
      background="#ffffff"
      logoColor="#128561"
      tileSize={160}
      logoScale={0.6}
      finalScale={0.8}
      tuning={{ startZoom: 2.3 }}
      onComplete={onComplete}
      clearBackground={clearBackground}
      className={cn("cursor-default", className)}
    />
  );
}

/** First-visit loader: covers the page until the window `load` event (images,
 * scripts, CSS) and web fonts are done AND the reveal has played once (~3.5s,
 * so a fast load still shows the mark), then fades out and unmounts, which
 * also releases its WebGL context. */
export default function PageLoader() {
  const [loaded, setLoaded] = useState(false);
  const [played, setPlayed] = useState(false);
  const [capped, setCapped] = useState(false);
  const [gone, setGone] = useState(false);
  const fading = (loaded && played) || capped;

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setLoaded(true);
    };
    const onLoad = () => void document.fonts.ready.then(finish);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    // ponytail: 12s cap so one hung third-party request can't lock the site behind the loader.
    const cap = setTimeout(() => setCapped(true), 12000);
    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(cap);
    };
  }, []);

  if (gone) return null;
  return (
    <div
      id="page-loader"
      role="status"
      data-fading={fading || undefined}
      // Frosted glass over the page; on exit the blur and the veil ease out together.
      className={cn(
        "fixed inset-0 z-[998] bg-white/50 backdrop-blur-xl transition-[opacity,backdrop-filter] duration-700 ease-out",
        fading && "pointer-events-none opacity-0 backdrop-blur-none",
      )}
      onTransitionEnd={(e) => {
        if (e.propertyName === "opacity") setGone(true);
      }}
    >
      <LogoReveal className="h-full w-full" clearBackground onComplete={() => setPlayed(true)} />
    </div>
  );
}
