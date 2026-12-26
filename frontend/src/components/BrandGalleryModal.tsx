"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Piece = { src: string; label: string };

// Motion after the client-supplied showcase (Reference.html): items blur up
// in a stagger, the artwork springs in from the side it came from.
const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 100, damping: 20 } },
  exit: { opacity: 0, y: -10, filter: "blur(5px)" },
};
const art = (dir: number): Variants => ({
  initial: { opacity: 0, scale: 1.25, filter: "blur(15px)", rotate: dir * 12, x: dir * 80 },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)", rotate: 0, x: 0, transition: { type: "spring", stiffness: 260, damping: 22 } },
  exit: { opacity: 0, scale: 0.7, filter: "blur(20px)", transition: { duration: 0.22 } },
});

/** Branding gallery for a portfolio card: dark stage with a brand-colour
 * glow, the artwork in a dashed-ring frame floating gently, details on the
 * side, and a frosted island switcher between pieces. */
export default function BrandGalleryModal({
  open,
  onClose,
  name,
  client,
  desc,
  color,
  pieces,
}: {
  open: boolean;
  onClose: () => void;
  name: string;
  client: string;
  desc: string;
  color: string;
  pieces: Piece[];
}) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (n: number) => {
    setDir(n > i ? 1 : -1);
    setI((n + pieces.length) % pieces.length);
  };

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  });

  if (typeof document === "undefined") return null;
  const piece = pieces[i];

  return createPortal(
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={() => setI(0)}>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${name} brand gallery`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] overflow-y-auto bg-black text-zinc-100"
            onClick={onClose}
          >
            {/* brand-colour glow on the side the artwork sits */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0" style={{ background: `radial-gradient(circle at 25% 50%, ${color}40, transparent 55%)` }} />

            <button type="button" onClick={onClose} aria-label="Close gallery" className="fixed top-5 right-5 z-20 flex size-10 items-center justify-center rounded-full border border-white/10 bg-zinc-900/80 text-zinc-300 backdrop-blur transition hover:text-white">
              <X className="size-5" />
            </button>

            <div className="relative z-10 mx-auto flex min-h-full max-w-6xl flex-col items-center justify-center gap-10 px-6 pt-20 pb-36 md:flex-row md:gap-20" onClick={(e) => e.stopPropagation()}>
              {/* visual */}
              <div className="relative shrink-0">
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-[-12%] rounded-full border border-dashed border-white/15"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-[2rem] opacity-40 blur-2xl"
                  style={{ backgroundColor: color }}
                />
                <div className="relative flex size-[min(78vw,26rem)] items-center justify-center overflow-hidden rounded-[2rem] border border-white/5 bg-black/30 shadow-2xl backdrop-blur-sm md:size-[28rem]">
                  <motion.div animate={{ y: [-8, 8, -8] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }} className="flex size-full items-center justify-center">
                    <AnimatePresence mode="wait" custom={dir}>
                      <motion.img
                        key={piece.src}
                        src={piece.src}
                        alt={`${client}, ${piece.label}`}
                        variants={art(dir)}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        draggable={false}
                        className="size-full object-contain p-5 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                      />
                    </AnimatePresence>
                  </motion.div>
                </div>
                <div className="absolute -bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/5 bg-zinc-950/80 px-4 py-2 text-xs font-medium whitespace-nowrap text-zinc-400 tabular-nums backdrop-blur">
                  <span className="size-1.5 animate-pulse rounded-full" style={{ backgroundColor: color }} />
                  {String(i + 1).padStart(2, "0")} / {String(pieces.length).padStart(2, "0")}
                </div>
              </div>

              {/* details */}
              <div className="w-full max-w-md">
                <AnimatePresence mode="wait">
                  <motion.div key={piece.src} variants={container} initial="hidden" animate="visible" exit="exit" className="flex flex-col text-center md:text-left">
                    <motion.p variants={item} className="mb-3 text-sm font-bold tracking-wide text-mint">
                      {client}
                    </motion.p>
                    <motion.h2 variants={item} className="mb-4 text-[clamp(1.5rem,6vw,2.25rem)] leading-[1.1] text-white">
                      {piece.label}
                    </motion.h2>
                    <motion.p variants={item} className="mb-8 text-[clamp(0.9375rem,3vw,1.125rem)] text-white/70">
                      {desc}
                    </motion.p>
                    {pieces.length > 1 && (
                      <motion.div variants={item} className="flex justify-center gap-2 md:justify-start">
                        <button type="button" onClick={() => go(i - 1)} aria-label="Previous piece" className="flex size-10 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:bg-white/5 hover:text-white">
                          <ChevronLeft className="size-5" />
                        </button>
                        <button type="button" onClick={() => go(i + 1)} aria-label="Next piece" className="flex size-10 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:bg-white/5 hover:text-white">
                          <ChevronRight className="size-5" />
                        </button>
                      </motion.div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* island switcher */}
            {pieces.length > 1 && (
              <div className="pointer-events-none fixed inset-x-0 bottom-8 z-20 flex justify-center px-4" onClick={(e) => e.stopPropagation()}>
                <div className="no-scrollbar pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-zinc-900/80 p-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/5 backdrop-blur-2xl">
                  {pieces.map((p, n) => (
                    <motion.button key={p.src} type="button" onClick={() => go(n)} whileTap={{ scale: 0.96 }} className="relative flex h-11 shrink-0 items-center justify-center rounded-full px-4 text-sm font-medium whitespace-nowrap">
                      {n === i && <motion.span layoutId={`island-${name}`} className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-white/5 shadow-inner" transition={{ type: "spring", stiffness: 220, damping: 22 }} />}
                      <span className={cn("relative z-10 transition-colors", n === i ? "text-white" : "text-zinc-500 hover:text-zinc-300")}>{p.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>,
    document.body,
  );
}
