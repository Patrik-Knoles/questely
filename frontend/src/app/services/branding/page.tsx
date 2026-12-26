import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import PillarHero from "@/components/PillarHero";
import BrandingMockups from "@/components/BrandingMockups";
import BrandIdentitySection from "@/components/BrandIdentitySection";
import BrandingWorkStream from "@/components/BrandingWorkStream";
import TrustedBy from "@/components/TrustedBy";
import BrandingCta from "@/components/BrandingCta";

export const metadata: Metadata = pageMeta("/services/branding", {
  title: "Branding | Questely",
  description:
    "Brand identity, logo design, and the guidelines to keep it consistent, built to hold up past the first pitch deck.",
});

export default function BrandingPage() {
  return (
    <PageShell>
      <PillarHero
        eyebrow="Branding"
        title="An identity that holds up past the first pitch deck."
        description="Naming, logo, palette, and the guidelines to keep it consistent everywhere your business shows up, often built alongside the software, not handed off to a separate vendor."
        visual={<BrandingMockups />}
        afterHero={
          <>
            <BrandingWorkStream />
            <BrandIdentitySection />
            <TrustedBy />
            <BrandingCta />
          </>
        }
      />
    </PageShell>
  );
}
