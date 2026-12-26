"use client";

import { useSyncExternalStore } from "react";

type Direction = "none" | "down" | "up";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** Down in the top half of the page, up past it, hidden if nothing to scroll. */
function getDirection(): Direction {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (max < 200) return "none";
  return window.scrollY > max / 2 ? "up" : "down";
}

export default function ScrollButton() {
  const dir = useSyncExternalStore(subscribe, getDirection, () => "none" as Direction);
  const up = dir === "up";

  function go() {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: up ? 0 : document.documentElement.scrollHeight,
      behavior: smooth ? "smooth" : "auto",
    });
  }

  return (
    <button
      type="button"
      onClick={go}
      aria-label={up ? "Scroll to top" : "Scroll to bottom"}
      title={up ? "Back to top" : "Jump to bottom"}
      tabIndex={dir === "none" ? -1 : 0}
      className={`fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-jade text-white shadow-[0_8px_24px_rgba(18,133,97,0.35)] transition-[transform,opacity] duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade ${
        dir === "none" ? "pointer-events-none scale-90 opacity-0" : "opacity-100"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`transition-transform duration-300 ${up ? "rotate-180" : ""}`}
      >
        <path d="M12 5v14M6 13l6 6 6-6" />
      </svg>
    </button>
  );
}
