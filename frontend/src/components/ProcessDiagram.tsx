const STEPS = [
  { tag: "Discovery", title: "We scope it with you", desc: "Requirements, budget, and timeline nailed down before anything is quoted." },
  { tag: "Build", title: "Milestone-based delivery", desc: "You see progress at each milestone, not just at the end." },
  { tag: "Launch", title: "Deployed and handed over", desc: "Live, documented, and yours, access and source included." },
  { tag: "Care Plan", title: "We stay on", desc: "30 days of support minimum, retainers available after that." },
];

const ARROW_PATH = "M7 17 17 7M9 7h8v8";

function Panel({ num, title, desc, tag }: { num: string; title: string; desc: string; tag: string }) {
  return (
    <div className="hww-panel">
      <div className="hww-panel-top">
        <span className="hww-num">{num}</span>
        <span className="hww-arrow">
          <svg className="hww-arrow-out" viewBox="0 0 24 24">
            <path d={ARROW_PATH} />
          </svg>
          <svg className="hww-arrow-in" viewBox="0 0 24 24">
            <path d={ARROW_PATH} />
          </svg>
        </span>
      </div>
      <h3 className="hww-h3">{title}</h3>
      <div className="hww-foot">
        <p>{desc}</p>
        <span className="hww-tag">{tag}</span>
      </div>
    </div>
  );
}

export default function ProcessDiagram() {
  return (
    <div>
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold tracking-wide text-jade">How We Work</span>
        <h2 className="mt-4 text-[clamp(1.5rem,6.5vw,2.25rem)] leading-[1.1] text-forest-black">From Plan to Build</h2>
        <p className="mt-5 text-[clamp(0.9375rem,3vw,1.125rem)] text-charcoal/70">
          Four stages, the same for every engagement, one thread from the first conversation
          to the handover.
        </p>
      </div>

      <div className="hww-panels mt-10">
        {STEPS.map((step, i) => (
          <Panel key={step.tag} num={`0${i + 1}`} title={step.title} desc={step.desc} tag={step.tag} />
        ))}
      </div>
    </div>
  );
}
