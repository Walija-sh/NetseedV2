import type { Metadata } from "next";

import { AnimatedSection } from "@/components/common/AnimatedSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BusinessCases } from "@/components/sections/BusinessCases";
import { EnterpriseChallenge } from "@/components/sections/EnterpriseChallenge";
import { FromToComparison } from "@/components/sections/FromToComparison";
import { InternationalNetwork } from "@/components/sections/InternationalNetwork";
import { FoundersCollaboration } from "@/components/sections/FoundersCollaboration";
import { Leadership } from "@/components/sections/Leadership";
import { PartnershipCta } from "@/components/sections/PartnershipCta";
import { PartnerEngagement } from "@/components/sections/PartnerEngagement";
import { OurApproach } from "@/components/sections/OurApproach";
import { Hero } from "@/components/sections/Hero";
import { IndustriesMarquee } from "@/components/sections/IndustriesMarquee";
import { WhatWeDo } from "@/components/sections/WhatWeDo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main
        id="home"
        className="flex min-h-screen flex-col overflow-x-clip bg-white"
      >
        <Hero />

        <AnimatedSection>
          <BusinessCases />
        </AnimatedSection>
        <AnimatedSection>
          <EnterpriseChallenge />
        </AnimatedSection>

        <AnimatedSection>
          <WhatWeDo />
        </AnimatedSection>
        <AnimatedSection>
          <IndustriesMarquee />
        </AnimatedSection>
        <AnimatedSection>
          <OurApproach />
        </AnimatedSection>
        <AnimatedSection>
          <FromToComparison />
        </AnimatedSection>
        <AnimatedSection>
          <InternationalNetwork />
        </AnimatedSection>
        <AnimatedSection>
          <PartnerEngagement />
        </AnimatedSection>
        <AnimatedSection>
          <FoundersCollaboration />
        </AnimatedSection>
        <AnimatedSection>
          <Leadership />
        </AnimatedSection>
        <AnimatedSection>
          <PartnershipCta />
        </AnimatedSection>
      </main>
      <Footer />
    </>
  );
}
