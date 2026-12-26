import Link from "next/link";
import type { CaseStudy } from "@/lib/types";
import { ArrowRightIcon } from "@/components/animate-ui/icons/arrow-right";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";

const CATEGORY_LABEL: Record<CaseStudy["category"], string> = {
  software: "Software",
  operations: "Operations",
  branding: "Branding",
};

/** Real shipped case studies as a logo-wall equivalent — not fabricated
 * client logos. Questely is a young studio; showing invented brand marks
 * would misrepresent who we've actually worked with. */
export default function ClientWall({ cases }: { cases: CaseStudy[] }) {
  if (cases.length === 0) return null;

  return (
    <div className="-mx-6 flex snap-x gap-4 overflow-x-auto px-6 pb-2 sm:-mx-7 sm:px-7">
      {cases.map((c) => (
        <AnimateIcon key={c.id} animateOnHover>
          <Link
            href={`/work/${c.slug}`}
            className="group flex w-64 shrink-0 snap-start flex-col justify-between rounded-xl border border-border bg-white p-5 transition-colors hover:border-jade"
          >
            <div>
              <span className="text-[11px] font-semibold tracking-wide text-jade">
                {CATEGORY_LABEL[c.category]}
              </span>
              <div className="mt-2 font-bold text-forest-black">{c.client_name}</div>
              <p className="mt-1 line-clamp-2 text-sm text-charcoal/60">{c.title}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-jade opacity-0 transition-opacity group-hover:opacity-100">
              View case study <ArrowRightIcon size={14} />
            </span>
          </Link>
        </AnimateIcon>
      ))}
    </div>
  );
}
