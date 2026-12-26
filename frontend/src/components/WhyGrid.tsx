const REASONS = [
  { title: "Proof, not promises", desc: "Real case studies, real specs, not a portfolio of mockups." },
  { title: "One studio, not three vendors", desc: "Brand, build, and ops from the same team, one thread." },
  { title: "Engineered, not templated", desc: "Custom-built for how your business actually runs." },
  { title: "Local + international", desc: "Same studio, same standard, priced for your market." },
];

/** Sycamore's dark "Explore Our Money Hacks" 2x2 grid pattern. */
export default function WhyGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2">
      {REASONS.map((r) => (
        <div key={r.title} className="bg-forest-black p-6">
          <div className="font-bold text-white">{r.title}</div>
          <p className="mt-1.5 text-sm text-mint/70">{r.desc}</p>
        </div>
      ))}
    </div>
  );
}