"use client";

import * as React from "react";

/** Scramble pool each unresolved character cycles through before locking. */
const POOL = "#%&@$?!*+=/{}[]<>~^";
/** Extra ms added to `speed` for the per-char cycle jitter ceiling. */
const CYCLE_SPREAD = 35;

interface CharItem {
  i: number;
  ch: string;
}

export interface DecryptTextProps {
  /** The real string. Rendered readable on the server and to screen readers. */
  text: string;
  /** Glyph cycle floor in ms. */
  speed?: number;
  /** Per-character lock-in stagger in ms. */
  stagger?: number;
  /** Delay before the first character can lock, in ms. */
  startDelay?: number;
  className?: string;
  /** Wrapper tag for the whole line — headline sizing/color lives on this. */
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Color a character locks into. Two fixed options (not an arbitrary
   * class string) so Tailwind's static scanner can still see both classes
   * literally in source and generate them. */
  accent?: "forest" | "jade";
}

const LOCK_CLASS = {
  forest: "text-charcoal/40 data-[state=lock]:text-forest-black data-[state=lock]:animate-[decrypt-flash_420ms_cubic-bezier(0.2,0,0,1)]",
  jade: "text-charcoal/40 data-[state=lock]:text-jade data-[state=lock]:animate-[decrypt-flash_420ms_cubic-bezier(0.2,0,0,1)]",
} as const;

/** mulberry32 — no Math.random at render/module scope, so SSR and the
 * first client render always agree. */
function makeRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Copy that arrives decoded rather than typed — every character scrambles
 * through a glyph pool, then locks into the real letter in a left-to-right
 * sweep. Renders the real string immediately (SSR + reduced-motion safe);
 * the scramble only ever runs after mount, and only once the line has
 * scrolled into view. Trimmed from motiq's decrypt-text for Questely's own
 * palette (jade flash, forest tones) — display variant only, this project
 * has no other use for it. */
export function DecryptText({
  text,
  speed = 45,
  stagger = 45,
  startDelay = 150,
  className = "",
  as: Tag = "span",
  accent = "forest",
}: DecryptTextProps) {
  const rootRef = React.useRef<HTMLElement | null>(null);
  const charRefs = React.useRef<Array<HTMLSpanElement | null>>([]);
  const playedRef = React.useRef(false);
  const rafRef = React.useRef<number | null>(null);

  const words = React.useMemo(() => {
    const out: CharItem[][] = [];
    let i = 0;
    for (const word of text.split(" ")) {
      const item: CharItem[] = [];
      for (const ch of Array.from(word)) {
        item.push({ i, ch });
        i += 1;
      }
      out.push(item);
    }
    return out;
  }, [text]);

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const el = rootRef.current;
    if (!el) return;

    const play = () => {
      if (playedRef.current) return;
      playedRef.current = true;

      const rng = makeRng(1);
      const cells = charRefs.current.filter((c): c is HTMLSpanElement => c !== null);
      const lockAt = cells.map((_, idx) => startDelay + idx * stagger);
      const nextAt = new Float64Array(cells.length);
      const locked = new Uint8Array(cells.length);
      let remaining = cells.length;
      const t0 = performance.now();

      const frame = () => {
        const now = performance.now() - t0;
        for (let idx = 0; idx < cells.length; idx += 1) {
          if (locked[idx]) continue;
          const cell = cells[idx];
          if (now >= lockAt[idx]) {
            cell.textContent = cell.dataset.char ?? "";
            cell.dataset.state = "lock";
            locked[idx] = 1;
            remaining -= 1;
          } else if (now >= nextAt[idx]) {
            cell.textContent = POOL.charAt((rng() * POOL.length) | 0);
            nextAt[idx] = now + speed + rng() * CYCLE_SPREAD;
          }
        }
        if (remaining > 0) {
          rafRef.current = requestAnimationFrame(frame);
        }
      };
      rafRef.current = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [speed, stagger, startDelay]);

  let cursor = -1;

  return (
    <Tag ref={rootRef as React.Ref<never>} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="select-none">
        {words.map((word, w) => (
          <React.Fragment key={w}>
            <span className="inline-block whitespace-pre">
              {word.map((item) => {
                cursor += 1;
                const at = cursor;
                return (
                  <span
                    key={item.i}
                    data-char={item.ch}
                    data-state="plain"
                    className={LOCK_CLASS[accent]}
                    ref={(el) => {
                      charRefs.current[at] = el;
                    }}
                  >
                    {item.ch}
                  </span>
                );
              })}
            </span>
            {w < words.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  );
}

export default DecryptText;
