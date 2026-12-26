import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import PillarHero from "@/components/PillarHero";
import OpsAskCard from "@/components/OpsAskCard";
import VirtualAssistanceOrbit from "@/components/VirtualAssistanceOrbit";
import AutomationOrbit from "@/components/AutomationOrbit";
import OpsToolsMarquee from "@/components/OpsToolsMarquee";

export const metadata: Metadata = pageMeta("/services/business-operations", {
  title: "Business Operations | Questely",
  description:
    "Virtual assistance, admin support, and workflow automation: the operational layer that keeps a growing business from drowning in its own admin.",
});

export default function BusinessOperationsPage() {
  return (
    <PageShell>
      <PillarHero
        eyebrow="Business Operations"
        title="The operational layer, handled."
        description="Someone answering your inbox, running your calendar, and automating the manual work you've outgrown, so you're running the business, not just keeping it alive."
        visual={<OpsAskCard />}
        afterHero={
          <>
            <VirtualAssistanceOrbit />
            <AutomationOrbit />
            <OpsToolsMarquee />
          </>
        }
      />
    </PageShell>
  );
}
