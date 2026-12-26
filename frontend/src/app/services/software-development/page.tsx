import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import PillarHero from "@/components/PillarHero";
import { IconMarquee } from "@/components/ui/icon-marquee";
import WorkAndMobileSections from "@/components/WorkAndMobileSections";
import TrustedBy from "@/components/TrustedBy";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiOpenjdk,
  SiSharp,
  SiCplusplus,
  SiC,
  SiPhp,
  SiRuby,
  SiGo,
  SiRust,
  SiSwift,
  SiKotlin,
  SiHtml5,
  SiCss,
  SiMysql,
  SiGnubash,
  SiDart,
  SiScala,
  SiR,
} from "react-icons/si";

export const metadata: Metadata = pageMeta("/services/software-development", {
  title: "Software Development | Questely",
  description:
    "Web and mobile application development, and ongoing software maintenance, engineered for how your business actually runs.",
});

// The 20 most common programming languages, real brand marks (react-icons'
// Simple Icons set — bundled, no external hotlinking), alternating jade
// and onyx — matching TileLanes' two-tone icon treatment instead of each
// mark's own brand color.
const MARQUEE_ICONS = [
  { Icon: SiJavascript, color: "text-jade" },
  { Icon: SiTypescript, color: "text-onyx" },
  { Icon: SiPython, color: "text-jade" },
  { Icon: SiOpenjdk, color: "text-onyx" },
  { Icon: SiSharp, color: "text-jade" },
  { Icon: SiCplusplus, color: "text-onyx" },
  { Icon: SiC, color: "text-jade" },
  { Icon: SiPhp, color: "text-onyx" },
  { Icon: SiRuby, color: "text-jade" },
  { Icon: SiGo, color: "text-onyx" },
  { Icon: SiRust, color: "text-jade" },
  { Icon: SiSwift, color: "text-onyx" },
  { Icon: SiKotlin, color: "text-jade" },
  { Icon: SiHtml5, color: "text-onyx" },
  { Icon: SiCss, color: "text-jade" },
  { Icon: SiMysql, color: "text-onyx" },
  { Icon: SiGnubash, color: "text-jade" },
  { Icon: SiDart, color: "text-onyx" },
  { Icon: SiScala, color: "text-jade" },
  { Icon: SiR, color: "text-onyx" },
];

export default function SoftwareDevelopmentPage() {
  return (
    <PageShell>
      <PillarHero
        eyebrow="Software Development"
        title="Software, engineered around how your business actually runs."
        description="Not a template with your logo on it. Custom web and mobile applications, built from discovery through deployment, and kept running after launch."
        visual={<IconMarquee icons={MARQUEE_ICONS} className="h-[420px] max-sm:h-[300px]" />}
      />
      <WorkAndMobileSections />
      <TrustedBy />
    </PageShell>
  );
}

