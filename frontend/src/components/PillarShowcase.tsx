"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

type PillarId = "software" | "operations" | "branding";

const TABS: { id: PillarId; label: string }[] = [
  { id: "software", label: "Software" },
  { id: "operations", label: "Operations" },
  { id: "branding", label: "Branding" },
];

const CAPTIONS: Record<PillarId, string> = {
  software: "Web and mobile applications, built and maintained by the people who ship them.",
  operations: "The admin, coordination and follow-up that keeps a business moving.",
  branding: "Identity systems documented well enough for anyone to apply correctly.",
};

const jetbrainsMono = "font-[family-name:var(--font-jetbrains-mono)]";

type FileId = "checkout" | "cart" | "orders" | "paystack";

const FILES: { id: FileId; name: string; path: string }[] = [
  { id: "checkout", name: "checkout.ts", path: "src/checkout.ts" },
  { id: "cart", name: "cart.ts", path: "src/cart.ts" },
  { id: "orders", name: "api/orders.ts", path: "src/api/orders.ts" },
  { id: "paystack", name: "lib/paystack.ts", path: "src/lib/paystack.ts" },
];

/** GitBook-pattern feature showcase (tabs swap a browser mockup) rebuilt
 * with Questely's own three pillars and demo content. */
export default function PillarShowcase() {
  const [active, setActive] = useState<PillarId>("software");
  const [activeFile, setActiveFile] = useState<FileId>("checkout");
  const reduce = useReducedMotion();
  // First mount only: skip the enter animation so the panel is never
  // server-rendered at opacity:0 (invisible if hydration is slow/blocked).
  // Every subsequent tab switch only happens via a click, which proves JS
  // is working, so those get the normal fade.
  const [firstRender, setFirstRender] = useState(true);
  useEffect(() => {
    setFirstRender(false);
  }, []);

  // Auto-advance every 5s; a manual click resets the timer from that tab.
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => {
        const nextIndex = (TABS.findIndex((t) => t.id === current) + 1) % TABS.length;
        return TABS[nextIndex].id;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [active]);

  return (
    <section className="relative isolate overflow-hidden bg-white pt-6 pb-20 sm:pb-28">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        <div className="relative left-1/2 z-20 mt-4 mb-[clamp(-1.75rem,-3vw,-1.1rem)] flex w-max -translate-x-1/2 gap-[clamp(0.125rem,0.6vw,0.25rem)] rounded-full border border-black/5 bg-white/90 p-[clamp(0.1875rem,0.8vw,0.25rem)] shadow-[0_8px_30px_rgba(4,52,44,0.12)] backdrop-blur">
          {TABS.map((tab) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                aria-pressed={isActive}
                className={`relative rounded-full px-[clamp(0.4375rem,2.2vw,1rem)] py-[clamp(0.3rem,1.3vw,0.5rem)] font-display text-[clamp(0.5625rem,2.9vw,0.875rem)] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade ${
                  isActive ? "text-white" : "text-muted-taupe hover:text-charcoal"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="pillar-pill"
                    className="absolute inset-0 rounded-full bg-jade"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative">
          <div className="relative z-10 overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-[0_24px_70px_-20px_rgba(4,52,44,0.35)]">
            <div className="flex items-center gap-[clamp(0.25rem,1.3vw,0.5rem)] border-b border-black/[0.06] bg-stone px-[clamp(0.75rem,3vw,1rem)] py-3">
            <span className="size-[clamp(0.5rem,2.2vw,0.75rem)] rounded-full bg-mac-red" />
            <span className="size-[clamp(0.5rem,2.2vw,0.75rem)] rounded-full bg-mac-yellow" />
            <span className="size-[clamp(0.5rem,2.2vw,0.75rem)] rounded-full bg-mac-green" />
            <div className={`${jetbrainsMono} ml-4 hidden rounded-md bg-white/70 px-3 py-1 text-[11px] text-taupe-light sm:block`}>
              {active === "software"
                ? `lumina-retail · ${FILES.find((f) => f.id === activeFile)?.path}`
                : active === "operations"
                ? "Operations · Lumina Retail"
                : "Brand system · Lumina Retail"}
            </div>
          </div>

          <div className="relative h-[480px] sm:h-[600px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce || firstRender ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                {active === "software" && (
                  <SoftwareScreen activeFile={activeFile} onFileSelect={setActiveFile} />
                )}
                {active === "operations" && <OperationsScreen />}
                {active === "branding" && <BrandingScreen />}
              </motion.div>
            </AnimatePresence>
          </div>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-xl text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={active}
              initial={reduce || firstRender ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-[15px] leading-relaxed text-muted-taupe"
            >
              {CAPTIONS[active]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- SOFTWARE ---------------------------- */
/* Onyx surface — the one place code lives, per the brand rules. */

const Ln = ({ n, children }: { n: number; children?: React.ReactNode }) => (
  <div className="whitespace-pre">
    <span className="mr-[clamp(0.5rem,2.5vw,1rem)] inline-block w-[2ch] select-none text-right text-syntax-linenum">{n}</span>
    {children}
  </div>
);
const K = ({ children }: { children: React.ReactNode }) => <span className="text-code-accent">{children}</span>;
const F = ({ children }: { children: React.ReactNode }) => <span className="text-frost">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-syntax-string">{children}</span>;
const N = ({ children }: { children: React.ReactNode }) => <span className="text-syntax-number">{children}</span>;
const T = ({ children }: { children: React.ReactNode }) => <span className="text-syntax-type">{children}</span>;
const C = ({ children }: { children: React.ReactNode }) => <span className="text-syntax-comment">{children}</span>;

const FILE_CODE: Record<FileId, React.ReactNode> = {
  checkout: (
    <>
      <Ln n={1}><K>export async function</K> <F>createOrder</F>(cart: <T>Cart</T>) {"{"}</Ln>
      <Ln n={2}>{"  "}<K>const</K> total = cart.items.<F>reduce</F>(</Ln>
      <Ln n={3}>{"    "}(sum, i) =&gt; sum + i.price * i.qty, <N>0</N></Ln>
      <Ln n={4}>{"  "});</Ln>
      <Ln n={5} />
      <Ln n={6}>{"  "}<C>{"// hold stock before we take money"}</C></Ln>
      <Ln n={7}>{"  "}<K>await</K> <F>reserveStock</F>(cart.items);</Ln>
      <Ln n={8} />
      <Ln n={9}>{"  "}<K>return</K> paystack.<F>initialize</F>({"{"}</Ln>
      <Ln n={10}>{"    "}amount: total * <N>100</N>,</Ln>
      <Ln n={11}>{"    "}currency: <S>&apos;NGN&apos;</S>,</Ln>
      <Ln n={12}>{"  "}{"}"});</Ln>
      <Ln n={13}>{"}"}</Ln>
    </>
  ),
  cart: (
    <>
      <Ln n={1}><K>export function</K> <F>addToCart</F>(cart: <T>Cart</T>, item: <T>Item</T>) {"{"}</Ln>
      <Ln n={2}>{"  "}<K>const</K> existing = cart.items.<F>find</F>(</Ln>
      <Ln n={3}>{"    "}i =&gt; i.sku === item.sku</Ln>
      <Ln n={4}>{"  "});</Ln>
      <Ln n={5} />
      <Ln n={6}>{"  "}<K>if</K> (existing) {"{"}</Ln>
      <Ln n={7}>{"    "}existing.qty += item.qty;</Ln>
      <Ln n={8}>{"    "}<K>return</K> cart;</Ln>
      <Ln n={9}>{"  "}{"}"}</Ln>
      <Ln n={10} />
      <Ln n={11}>{"  "}cart.items.<F>push</F>(item);</Ln>
      <Ln n={12}>{"  "}<K>return</K> cart;</Ln>
      <Ln n={13}>{"}"}</Ln>
    </>
  ),
  orders: (
    <>
      <Ln n={1}><K>export async function</K> <F>getOrder</F>(id: <T>string</T>) {"{"}</Ln>
      <Ln n={2}>{"  "}<K>const</K> order = <K>await</K> db.orders.<F>findOne</F>({"{"} id {"}"});</Ln>
      <Ln n={3} />
      <Ln n={4}>{"  "}<K>if</K> (!order) <K>throw new</K> <F>NotFoundError</F>(id);</Ln>
      <Ln n={5} />
      <Ln n={6}>{"  "}<K>return</K> {"{"}</Ln>
      <Ln n={7}>{"    "}...order,</Ln>
      <Ln n={8}>{"    "}status: order.paidAt ? <S>&apos;paid&apos;</S> : <S>&apos;pending&apos;</S>,</Ln>
      <Ln n={9}>{"  "}{"}"};</Ln>
      <Ln n={10}>{"}"}</Ln>
    </>
  ),
  paystack: (
    <>
      <Ln n={1}><K>export const</K> paystack = {"{"}</Ln>
      <Ln n={2}>{"  "}initialize: (payload: <T>InitPayload</T>) =&gt;</Ln>
      <Ln n={3}>{"    "}<F>post</F>(<S>&apos;/transaction/initialize&apos;</S>, payload),</Ln>
      <Ln n={4} />
      <Ln n={5}>{"  "}verify: (reference: <T>string</T>) =&gt;</Ln>
      <Ln n={6}>{"    "}<F>get</F>(`/transaction/verify/${"{"}reference{"}"}`),</Ln>
      <Ln n={7}>{"}"};</Ln>
    </>
  ),
};

function SoftwareScreen({
  activeFile,
  onFileSelect,
}: {
  activeFile: FileId;
  onFileSelect: (id: FileId) => void;
}) {
  return (
    <div className="grid h-full grid-cols-[180px_1fr] bg-onyx text-frost max-sm:grid-cols-1">
      <aside className="border-r border-white/[0.06] p-4 max-sm:hidden">
        <p className={`${jetbrainsMono} mb-3 text-[10px] uppercase tracking-[0.18em] text-syntax-label`}>
          Explorer
        </p>
        <p className={`${jetbrainsMono} px-2 py-1 text-[13px] text-syntax-muted`}>src</p>
        <ul className={`${jetbrainsMono} space-y-1.5 text-[13px]`}>
          {FILES.map((file) => (
            <li key={file.id}>
              <button
                onClick={() => onFileSelect(file.id)}
                className={`w-full rounded px-2 py-1 text-left ${
                  activeFile === file.id ? "bg-white/7 text-code-accent" : "text-syntax-muted hover:text-frost"
                }`}
              >
                {file.name}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex flex-col overflow-hidden">
        <pre className={`${jetbrainsMono} flex-1 overflow-auto p-[clamp(0.75rem,4vw,1.25rem)] text-[clamp(0.5625rem,2.6vw,0.78125rem)] leading-[1.75]`}>
          <code>{FILE_CODE[activeFile]}</code>
        </pre>

        <div className={`${jetbrainsMono} border-t border-white/[0.06] px-[clamp(0.75rem,4vw,1.25rem)] py-3 text-[clamp(0.625rem,3vw,0.75rem)] whitespace-nowrap`}>
          <span className="text-code-accent">$</span>{" "}
          <span className="text-syntax-muted">npm run test: </span>
          <span className="text-code-accent">24 passed</span>
          <span className="text-syntax-muted"> in 1.4s</span>
          <span className="ml-1 inline-block h-3.5 w-[7px] translate-y-[2px] bg-code-accent" />
        </div>
      </div>
    </div>
  );
}

/* --------------------------- OPERATIONS --------------------------- */

const INITIAL_TASKS = [
  { t: "Reconcile October invoices", meta: "Finance · due today", done: true },
  { t: "Chase supplier quote, regional warehouse", meta: "Procurement · due today", done: true },
  { t: "Draft board update from Q3 numbers", meta: "Reporting · due tomorrow", done: false },
  { t: "Schedule interviews for store lead", meta: "Hiring · 4 candidates", done: false },
  { t: "Reply to customer escalations", meta: "Support · 6 open", done: false },
];

function OperationsScreen() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const doneCount = tasks.filter((task) => task.done).length;

  const toggle = (t: string) => {
    setTasks((prev) => prev.map((task) => (task.t === t ? { ...task, done: !task.done } : task)));
  };

  return (
    <div className="grid h-full grid-cols-[1fr_260px] bg-stone max-sm:grid-cols-1">
      <div className="overflow-auto p-[clamp(0.875rem,4vw,1.5rem)]">
        <div className="mb-[clamp(0.75rem,3vw,1.25rem)] flex items-baseline justify-between gap-2">
          <h3 className="text-[clamp(0.9375rem,4.2vw,1.1875rem)] text-forest">Today</h3>
          <span className={`${jetbrainsMono} text-[clamp(0.5625rem,2.4vw,0.6875rem)] whitespace-nowrap uppercase tracking-[0.16em] text-taupe-light`}>
            {doneCount} of {tasks.length} done
          </span>
        </div>

        <ul className="space-y-[clamp(0.375rem,1.8vw,0.625rem)]">
          {tasks.map((task) => (
            <li key={task.t}>
              <button
                onClick={() => toggle(task.t)}
                className="flex w-full items-start gap-[clamp(0.5rem,2.2vw,0.75rem)] rounded-xl border border-black/[0.05] bg-white p-[clamp(0.625rem,2.8vw,0.875rem)] text-left"
              >
                <span
                  className={`mt-0.5 flex size-[clamp(0.875rem,3.8vw,1.125rem)] shrink-0 items-center justify-center rounded-[6px] border ${
                    task.done ? "border-jade bg-jade" : "border-black/15 bg-white"
                  }`}
                >
                  {task.done && (
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
                      <path d="M2 6.2 4.6 8.8 10 3.4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className="min-w-0">
                  <span className={`block text-[clamp(0.75rem,3.4vw,0.875rem)] ${task.done ? "text-taupe-light line-through" : "text-charcoal"}`}>
                    {task.t}
                  </span>
                  <span className="mt-0.5 block text-[clamp(0.625rem,2.8vw,0.75rem)] text-taupe-light">{task.meta}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <aside className="border-l border-black/[0.06] bg-white p-5 max-sm:hidden">
        <p className={`${jetbrainsMono} mb-4 text-[10px] uppercase tracking-[0.18em] text-taupe-light`}>
          This month
        </p>
        <dl className="space-y-4">
          {[
            ["Hours used", "31 / 40"],
            ["Inbox cleared", "284"],
            ["Meetings booked", "19"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-[12px] text-taupe-light">{label}</dt>
              <dd className="mt-0.5 font-display text-[22px] font-bold text-forest">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-stone">
          <div className="h-full w-[78%] rounded-full bg-jade" />
        </div>
        <p className="mt-2 text-[11px] text-taupe-light">9 hours remaining on the Manage tier</p>
      </aside>
    </div>
  );
}

/* ---------------------------- BRANDING ---------------------------- */

const DEFAULT_SWATCHES = [{ hex: "#04342C" }, { hex: "#128561" }, { hex: "#2F2C25" }, { hex: "#F1ECE1" }];

const HEX_RE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

/** Foreground color picked from the swatch's own luminance, so a manually
 * typed hex never goes low-contrast/unreadable against itself. */
function readableTextColor(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance > 0.55 ? "#2F2C25" : "#FFFFFF";
}

function BrandingScreen() {
  const [swatches, setSwatches] = useState(DEFAULT_SWATCHES);
  const [brandName, setBrandName] = useState("Lumina");
  const [tagline, setTagline] = useState("Retail, simplified.");

  const updateHex = (index: number, value: string) => {
    setSwatches((prev) => prev.map((s, i) => (i === index ? { ...s, hex: value } : s)));
  };

  // Swatch 0 ("Deep forest" by default) is the primary color — the lockup
  // panel previews it live, same as the swatch it's editing.
  const primaryHex = swatches[0].hex;
  const primaryValid = HEX_RE.test(primaryHex);
  const lockupBg = primaryValid ? primaryHex : "#06231D";
  const lockupFg = primaryValid ? readableTextColor(primaryHex) : "#DAF9F2";

  return (
    <div className="h-full overflow-auto bg-white p-[clamp(0.875rem,4vw,1.5rem)]">
      <div className="grid h-full grid-cols-[1.15fr_1fr] gap-[clamp(0.75rem,3vw,1.25rem)] max-sm:grid-cols-1">
        <div
          className="flex flex-col justify-between gap-[clamp(0.75rem,3vw,1rem)] rounded-2xl p-[clamp(1rem,4.5vw,1.5rem)] transition-colors duration-200"
          style={{ background: lockupBg }}
        >
          <span
            className={`${jetbrainsMono} text-[clamp(0.5rem,2.2vw,0.625rem)] uppercase tracking-[0.2em]`}
            style={{ color: lockupFg, opacity: 0.85 }}
          >
            Primary lockup: try it, type your own brand name
          </span>
          <div>
            <input
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Lumina"
              style={{ color: lockupFg }}
              className="w-full border-b border-transparent bg-transparent font-display text-[clamp(1.5rem,7vw,2.125rem)] leading-none font-bold tracking-[-0.02em] outline-none focus:border-current/40"
            />
            <input
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Retail, simplified."
              style={{ color: lockupFg, opacity: 0.75 }}
              className="mt-2 w-full border-b border-transparent bg-transparent text-[clamp(0.6875rem,3vw,0.8125rem)] outline-none focus:border-current/40"
            />
          </div>
          <div className="flex gap-2">
            {["bg-jade", "bg-mint", "bg-stone"].map((c) => (
              <span key={c} className={`size-[clamp(1.125rem,5vw,1.5rem)] rounded-full border border-white/10 ${c}`} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-[clamp(0.75rem,3vw,1.25rem)]">
          <div className="rounded-2xl border border-black/[0.06] p-[clamp(0.75rem,3.4vw,1rem)]">
            <p className={`${jetbrainsMono} mb-3 text-[clamp(0.5rem,2.2vw,0.625rem)] uppercase tracking-[0.18em] text-taupe-light`}>
              Palette: edit a hex code
            </p>
            <div className="grid grid-cols-2 gap-[clamp(0.375rem,1.6vw,0.5rem)]">
              {swatches.map((s, i) => {
                const valid = HEX_RE.test(s.hex);
                const fg = valid ? readableTextColor(s.hex) : "#2F2C25";
                return (
                  // Live user-editable color — can't be a Tailwind class since
                  // the value comes from an input, not a build-time constant.
                  <div
                    key={i}
                    className="flex items-center rounded-lg border border-black/[0.06] px-[clamp(0.5rem,2.4vw,0.75rem)] py-[clamp(0.625rem,3vw,1rem)]"
                    style={{ background: valid ? s.hex : "#F1ECE1" }}
                  >
                    <input
                      value={s.hex}
                      onChange={(e) => updateHex(i, e.target.value)}
                      spellCheck={false}
                      maxLength={7}
                      className={`${jetbrainsMono} w-full bg-transparent text-[clamp(0.625rem,2.6vw,0.6875rem)] outline-none`}
                      style={{ color: fg }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-black/[0.06] p-[clamp(0.75rem,3.4vw,1rem)]">
            <p className={`${jetbrainsMono} mb-2 text-[clamp(0.5rem,2.2vw,0.625rem)] uppercase tracking-[0.18em] text-taupe-light`}>
              Typography
            </p>
            <p className="text-[clamp(1.125rem,5vw,1.375rem)] leading-tight font-display font-bold text-charcoal">
              Display: 700
            </p>
            <p className="mt-1 text-[clamp(0.6875rem,3vw,0.8125rem)] leading-relaxed text-muted-taupe">
              Body copy sits at 15–17px with generous leading, so long paragraphs stay easy to read
              at small sizes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
