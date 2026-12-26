import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import { FAQ } from "@/components/ui/faq";

export const metadata: Metadata = pageMeta("/faq", {
  title: "FAQ | Questely",
  description: "Answers on pricing, timelines, and how engagements work.",
});

const CATEGORIES = {
  pricing: "Pricing & billing",
  projects: "Projects",
  support: "After launch",
};

const FAQ_DATA = {
  pricing: [
    {
      question: "How does pricing work?",
      answer: "Fixed-scope projects (Identity, Launch, Build, Automation Sprint) are quoted from the rate card and confirmed after scoping: 60% upfront to start, balance on delivery (Build is milestone-based). Retainers (Care Plan, Operations) are billed monthly, as a flat fee or by the hour depending on the plan.",
    },
    {
      question: "Do I need a long-term contract?",
      answer: "No. Retainers are billed monthly, and hourly work comes with time logs, so no long contracts are required. The Partner Plan is the one flat, all-in monthly option if you want a single ongoing relationship instead of hourly billing.",
    },
    {
      question: "What does a project cost?",
      answer: "Every project is priced from the rate card on the Pricing page. You get a fixed quote after a free scoping call, so the price is agreed before any work starts.",
    },
    {
      question: "What if the scope changes mid-project?",
      answer: "Small adjustments within the agreed scope are covered. New features or extra deliverables are quoted separately as a change request, and nothing is added to your bill without your written approval.",
    },
    {
      question: "How do you track and report retainer hours?",
      answer: "Hourly retainer work is logged against each task. You get a time report with every monthly invoice, so you can see exactly where the hours went.",
    },
    {
      question: "How can I pay?",
      answer: "Once your quote is agreed, we send you a secure company payment link with your invoice, so you can pay online in a few clicks.",
    },
  ],
  projects: [
    {
      question: "Can you do just the software, or just the branding?",
      answer: "Yes, each service line (software development, business operations, branding) can be engaged on its own. Several clients have also brought us in for Identity and Build together as one connected project, which is where a lot of the studio's work has actually come from.",
    },
    {
      question: "How long does a typical project take?",
      answer: "Identity: 2–3 weeks. Launch (site or MVP): 4–12 weeks. Build (custom software): 6–16 weeks, milestone-based. Automation Sprint: 2–4 weeks. Exact timelines depend on scope, confirmed after discovery.",
    },
    {
      question: "Who owns the code, designs and files?",
      answer: "You do. Once the final payment is made, full ownership of the code, designs, logo files and project assets passes to you, and we hand over the accounts, repositories and source files.",
    },
    {
      question: "How many revisions are included?",
      answer: "Identity projects include rounds of feedback at each stage: concepts, refinement and final files. Software projects are reviewed at every milestone, and changes within scope are made before you sign off.",
    },
    {
      question: "What brand files will I receive?",
      answer: "Your logo in every version you need (full colour, single colour, white, icon) as vector (SVG, PDF, AI) and image (PNG) files, plus brand guidelines covering colours, fonts and usage.",
    },
    {
      question: "Do you work in my time zone?",
      answer: "Yes. We work on your schedule and in your time zone: check-ins are set around your business day, and virtual assistants work your hours. Updates come through the channel you already use: email, Slack or WhatsApp.",
    },
    {
      question: "Is my business information kept confidential?",
      answer: "Yes. We are happy to sign your NDA before a project starts, access to your tools and accounts is limited to the people working on them, and access is removed when the engagement ends.",
    },
  ],
  support: [
    {
      question: "What happens after a project launches?",
      answer: "Every project package includes 30 days of post-launch support. After that, most clients move to a Care Plan or Operations retainer so updates, monitoring, and small changes keep happening without renegotiating scope each time.",
    },
    {
      question: "What counts as support in the first 30 days?",
      answer: "Fixing bugs or anything that does not work as agreed, plus help getting your team comfortable with what we built. New features or redesigns are quoted separately.",
    },
    {
      question: "What does a Care Plan cover?",
      answer: "Hosting checks, security and software updates, backups, uptime monitoring and a set amount of time each month for small changes and content updates.",
    },
    {
      question: "Can you take over a website or app someone else built?",
      answer: "Yes. We start with a short audit of the code, hosting and access, then tell you what needs fixing before it can go on a Care Plan.",
    },
    {
      question: "Can I cancel a retainer?",
      answer: "Yes. Retainers run month to month with no long-term contract. Give notice before your next billing date and it ends at the close of that month.",
    },
  ],
};

export default function FAQPage() {
  return (
    <PageShell>
      <FAQ categories={CATEGORIES} faqData={FAQ_DATA}>
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-sm font-semibold uppercase tracking-wide text-jade">
          <span className="dot-blink h-1.5 w-1.5 rounded-full bg-jade" />
          FAQ
        </span>
        <h1 className="mt-4 max-w-2xl text-[clamp(1.75rem,7vw,3rem)] leading-[1.05] text-forest-black">
          Frequently asked questions.
        </h1>
      </FAQ>
    </PageShell>
  );
}
