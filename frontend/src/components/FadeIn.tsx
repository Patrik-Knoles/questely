/**
 * Subtle entrance fade, reactbits-style but intentionally restrained —
 * DESIGN.md's motion approach is "intentional, not expressive." Pure CSS
 * (not framer-motion): a JS-driven `initial={{opacity:0}}` bakes opacity:0
 * into the server-rendered HTML, so if hydration is slow, blocked, or fails
 * in a given browser, that content stays invisible forever — this hit both
 * the hero and PillarShowcase's tab panel in production. CSS animations run
 * as soon as the stylesheet loads, independent of React/JS ever executing,
 * so content is guaranteed to appear either way.
 */
import type { ReactNode } from "react";

export default function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`fade-in-up ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
