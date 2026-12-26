"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type FaqEntry = { question: string; answer: string };

export const FAQ = ({
  children,
  categories,
  faqData,
  className,
  ...props
}: {
  categories: Record<string, string>;
  faqData: Record<string, FaqEntry[]>;
} & ComponentProps<"section">) => {
  const categoryKeys = Object.keys(categories);
  const [selectedCategory, setSelectedCategory] = useState(categoryKeys[0]);

  return (
    <section
      className={cn("bg-white pt-6 pb-20 text-foreground", className)}
      {...props}
    >
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        {children}
        <FAQTabs categories={categories} selected={selectedCategory} setSelected={setSelectedCategory} />
        <FAQList faqData={faqData} selected={selectedCategory} />
      </div>
    </section>
  );
};

const FAQTabs = ({
  categories,
  selected,
  setSelected,
}: {
  categories: Record<string, string>;
  selected: string;
  setSelected: (key: string) => void;
}) => (
  // Segmented pill track, same as the Work page filters (spacing included), with a jade active pill.
  <div className="no-scrollbar -mx-6 mt-[50px] overflow-x-auto px-6 sm:mx-0 sm:px-0">
    <div className="inline-flex gap-1 rounded-full border border-black/[0.05] bg-neutral-50 p-1">
    {Object.entries(categories).map(([key, label]) => (
      <button
        key={key}
        onClick={() => setSelected(key)}
        className={cn(
          "relative shrink-0 overflow-hidden whitespace-nowrap rounded-full px-[clamp(0.875rem,3.5vw,1.25rem)] py-[clamp(0.4rem,1.6vw,0.5rem)] text-[clamp(0.8125rem,3vw,0.9375rem)] font-medium transition-colors duration-500",
          selected === key ? "text-white" : "text-charcoal/70 hover:text-forest-black",
        )}
      >
        <span className="relative z-10">{label}</span>
        <AnimatePresence>
          {selected === key && (
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: "backIn" }}
              className="absolute inset-0 z-0 bg-jade"
            />
          )}
        </AnimatePresence>
      </button>
    ))}
    </div>
  </div>
);

const FAQList = ({ faqData, selected }: { faqData: Record<string, FaqEntry[]>; selected: string }) => {
  // One open answer at a time, keyed by question so switching tabs starts closed.
  const [open, setOpen] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);

  // Smooth wheel scrolling inside the card: ease scrollTop toward a target
  // instead of jumping a notch at a time. At either end the wheel falls
  // through to the page; reduced-motion users get native scrolling.
  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let target = el.scrollTop;
    let frame = 0;
    const step = () => {
      const d = target - el.scrollTop;
      if (Math.abs(d) < 0.5) {
        el.scrollTop = target;
        frame = 0;
        return;
      }
      el.scrollTop += d * 0.15;
      frame = requestAnimationFrame(step);
    };
    const onWheel = (e: WheelEvent) => {
      const max = el.scrollHeight - el.clientHeight;
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      if (!frame) target = el.scrollTop;
      if ((delta < 0 && target <= 0) || (delta > 0 && target >= max)) return;
      e.preventDefault();
      target = Math.max(0, Math.min(max, target + delta));
      if (!frame) frame = requestAnimationFrame(step);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
  // Fixed-height card that scrolls inside itself (after rtairis.com/#faqs), so long lists don't stretch the page.
  <div ref={box} className="mt-10 max-h-[min(26rem,60vh)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] thin-scrollbar">
    <AnimatePresence mode="wait">
      {Object.entries(faqData).map(([category, questions]) => {
        if (selected === category) {
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: "backIn" }}
              className="divide-y divide-border px-[clamp(1.25rem,4vw,1.5rem)]"
            >
              {questions.map((faq, index) => (
                <FAQItem key={index} {...faq} isOpen={open === faq.question} onToggle={() => setOpen(open === faq.question ? null : faq.question)} />
              ))}
            </motion.div>
          );
        }
        return null;
      })}
    </AnimatePresence>
  </div>
  );
};

const FAQItem = ({ question, answer, isOpen, onToggle }: FaqEntry & { isOpen: boolean; onToggle: () => void }) => {
  return (
    <motion.div animate={isOpen ? "open" : "closed"}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span
          className={cn(
            "text-[clamp(0.9375rem,3vw,1.0625rem)] font-medium text-forest-black transition-colors",
            isOpen && "text-jade",
          )}
        >
          {question}
        </span>
        <motion.span
          variants={{
            open: { rotate: "45deg" },
            closed: { rotate: "0deg" },
          }}
          transition={{ duration: 0.2 }}
        >
          <Plus className={cn("h-5 w-5 shrink-0 transition-colors", isOpen ? "text-jade" : "text-charcoal/50")} />
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : "0px",
          marginBottom: isOpen ? "20px" : "0px",
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="text-[clamp(0.875rem,2.8vw,0.9375rem)] leading-relaxed text-charcoal/70">{answer}</p>
      </motion.div>
    </motion.div>
  );
};
