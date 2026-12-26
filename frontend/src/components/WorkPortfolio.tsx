"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";
import BrandGalleryModal from "@/components/BrandGalleryModal";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { ArrowLeftIcon } from "@/components/animate-ui/icons/arrow-left";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";
import { cn } from "@/lib/utils";
import { PORTFOLIO_TAGS, WORKS, type PortfolioTag } from "@/lib/works";

const viewBtn = "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition";

/** Card action. Branding work opens the gallery modal; live builds link out
 * to their site; private client tools show a padlock and don't link. */
function ViewButton({ work: w, onGallery }: { work: (typeof WORKS)[number]; onGallery: () => void }) {
  if (w.gallery)
    return (
      <button type="button" onClick={onGallery} className={cn(viewBtn, "border-jade/30 text-jade hover:bg-jade hover:text-white")}>
        View <ArrowUpRight className="size-3.5" />
      </button>
    );
  if (w.private)
    return (
      <span title="Private client tool, not publicly available" className={cn(viewBtn, "cursor-not-allowed border-border text-charcoal/50")}>
        View <Lock className="size-3.5" />
      </span>
    );
  if (w.url)
    return (
      <a href={w.url} target="_blank" rel="noopener noreferrer" className={cn(viewBtn, "border-jade/30 text-jade hover:bg-jade hover:text-white")}>
        View <ArrowUpRight className="size-3.5" />
      </a>
    );
  // No public link yet.
  return (
    <span title="Live link coming soon" className={cn(viewBtn, "cursor-default border-border text-charcoal/50")}>
      View <ArrowUpRight className="size-3.5" />
    </span>
  );
}

/** Work — portfolio grid after foverotechnologies.com/portfolio: filter
 * track (GitBook style), then cards with a brand-colour logo cover (Featured badge), service tags,
 * project + client, description, delivered-outcome chips and a link.
 * Light-page version in the site palette. */
export default function WorkPortfolio() {
  const [filter, setFilter] = useState<PortfolioTag | "All">("All");
  const [page, setPage] = useState(0);
  const [gallery, setGallery] = useState<string | null>(null);
  const galleryWork = WORKS.find((w) => w.slug === gallery);
  // Two rows per page: 3 columns from lg (6), 2 from sm (4), 1 on phones (2).
  const [perPage, setPerPage] = useState(6);
  useEffect(() => {
    const lg = matchMedia("(min-width: 1024px)");
    const sm = matchMedia("(min-width: 640px)");
    const read = () => setPerPage(lg.matches ? 6 : sm.matches ? 4 : 2);
    read();
    lg.addEventListener("change", read);
    sm.addEventListener("change", read);
    return () => {
      lg.removeEventListener("change", read);
      sm.removeEventListener("change", read);
    };
  }, []);

  const sorted = [...(filter === "All" ? WORKS : WORKS.filter((w) => w.tags.includes(filter)))].sort((a, b) => a.name.localeCompare(b.name));
  const pages = Math.max(1, Math.ceil(sorted.length / perPage));
  const current = Math.min(page, pages - 1);
  const visible = sorted.slice(current * perPage, current * perPage + perPage);

  return (
    <section id="all-work" className="scroll-mt-24 bg-white pt-[50px] pb-4">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-7">
        {/* GitBook-style segmented filter: one soft pill track, active in forest black */}
        <div className="no-scrollbar -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
          <div className="inline-flex gap-1 rounded-full border border-black/[0.05] bg-neutral-50 p-1">
            {(["All", ...PORTFOLIO_TAGS] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setFilter(t);
                  setPage(0);
                }}
                aria-pressed={filter === t}
                className={cn(
                  "shrink-0 rounded-full px-[clamp(0.875rem,3.5vw,1.25rem)] py-[clamp(0.4rem,1.6vw,0.5rem)] text-[clamp(0.8125rem,3vw,0.9375rem)] font-medium whitespace-nowrap transition",
                  filter === t ? "bg-forest-black text-white" : "text-charcoal/70 hover:text-forest-black",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((w) => (
            <article
              key={w.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_20px_40px_-14px_rgba(4,52,44,0.25)]"
            >
              {/* cover, GitBook customer-card style: brand colour, the client mark
                  top-left in white, and a large ghosted version bleeding off the corner */}
              <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: w.coverBg ?? w.color }}>
                {w.ghostLogo || w.mark ? (
                  <>
                    <Image src={(w.mark ?? w.ghostLogo)!} alt="" width={400} height={400} className={cn("pointer-events-none absolute -right-[12%] -bottom-[22%] h-[110%] w-auto rotate-[-8deg] object-contain opacity-15 transition-transform duration-500 group-hover:scale-105", w.mark && !w.coverBg && "grayscale brightness-200", w.coverBg && "opacity-10")} />
                    <Image src={(w.mark ?? w.ghostLogo)!} alt={`${w.name} logo`} width={400} height={400} className={cn("absolute top-5 left-5 w-auto object-contain object-left", !w.mark ? "h-[30%] max-w-[45%]" : w.coverBg ? "h-[36%] max-w-[50%]" : "h-[36%] max-w-[50%] drop-shadow-[0_4px_10px_rgba(0,0,0,0.2)]")} />
                  </>
                ) : (
                  <>
                    {w.bgImage && <Image src={w.bgImage} alt="" fill sizes="360px" className="pointer-events-none object-cover opacity-25 mix-blend-luminosity transition-transform duration-500 group-hover:scale-105" />}
                    <span className="absolute top-5 left-5 font-[family-name:var(--font-display)] text-[clamp(1.125rem,4vw,1.375rem)] font-bold text-white">{w.name}</span>
                  </>
                )}
              </div>

              {/* body */}
              <div className="flex flex-1 flex-col p-[clamp(1.25rem,4vw,1.5rem)]">
                <div className="flex items-start justify-between gap-3">
                  <p className="pt-1 text-sm font-bold tracking-wide text-jade">{w.tags.join(" · ")}</p>
                  <ViewButton work={w} onGallery={() => setGallery(w.slug)} />
                </div>
                <h3 className="mt-2 text-[clamp(1.125rem,4vw,1.3125rem)] leading-tight text-forest-black">{w.name}</h3>
                <p className="mt-1 text-sm text-charcoal/55">{w.client}</p>
                <p className="mt-3 text-[clamp(0.875rem,2.8vw,0.9375rem)] leading-relaxed text-charcoal/75">{w.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {w.outcomes.map((o) => (
                    <li key={o} className="rounded-lg bg-mint/70 px-2.5 py-1 text-xs font-medium text-forest">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {pages > 1 && (
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Page ${i + 1}`}
                  onClick={() => setPage(i)}
                  className={cn("h-1.5 rounded-full transition-all", i === current ? "w-6 bg-jade" : "w-1.5 bg-border")}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <AnimateIcon animateOnHover>
                <button
                  type="button"
                  aria-label="Previous"
                  disabled={current === 0}
                  onClick={() => setPage(current - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-forest-black transition hover:border-jade hover:text-jade disabled:opacity-40"
                >
                  <ArrowLeftIcon size={16} />
                </button>
              </AnimateIcon>
              <AnimateIcon animateOnHover>
                <button
                  type="button"
                  aria-label="Next"
                  disabled={current === pages - 1}
                  onClick={() => setPage(current + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-forest-black transition hover:border-jade hover:text-jade disabled:opacity-40"
                >
                  <ArrowRightIcon size={16} />
                </button>
              </AnimateIcon>
            </div>
          </div>
        )}
      </div>
      {galleryWork?.gallery && (
        <BrandGalleryModal
          open
          onClose={() => setGallery(null)}
          name={galleryWork.name}
          client={galleryWork.client}
          desc={galleryWork.desc}
          color={galleryWork.color}
          pieces={galleryWork.gallery}
        />
      )}
    </section>
  );
}
