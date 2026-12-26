import type { Testimonial } from "@/lib/types";

/** Static grid, not an auto-rotating carousel — see DESIGN.md risk #1. */
export default function TestimonialGrid({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) {
    return (
      <p className="text-sm text-charcoal/60">
        Client testimonials in progress, check back soon.
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {testimonials.map((t) => (
        <div key={t.id} className="rounded-lg border border-border p-5">
          <p className="text-charcoal/85">&ldquo;{t.quote}&rdquo;</p>
          <div className="mt-3 text-xs text-charcoal/50">
            {t.client_name}
            {t.company ? ` · ${t.company}` : ""}
          </div>
        </div>
      ))}
    </div>
  );
}
