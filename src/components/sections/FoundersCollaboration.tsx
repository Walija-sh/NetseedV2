import { AnimatedElement } from "@/components/common/AnimatedElement";
import { Button } from "@/components/common/Button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SITE_LINKS } from "@/constants/siteLinks";
import { FounderSupportCard } from "@/components/sections/FounderSupportCard";

const SUPPORT_LEFT = [
  "Market research, analysis and business concept validation",
  "R&D, from prototyping to MVP development",
  "Beta program implementation and ROI assessment",
  "GTM strategy design",
];

const SUPPORT_RIGHT = [
  "Tech project architecture assessment",
  "AI engineering leadership",
  "QA, GDPR features, and future development roadmaps",
  "Pitch Deck for fundraising",
];

export function FoundersCollaboration() {
  return (
    <section
      id="founders"
      aria-labelledby="founders-collaboration-heading"
      className="bg-surface-light py-10 lg:py-[80px] lg:mx-2 rounded-[16px]"
    >
      <div className="mx-auto w-full max-w-[1024px] px-4 sm:px-6">
        <AnimatedElement direction="up">
          <SectionHeader
            eyebrow="Selective Collaboration with Founders"
            headingId="founders-collaboration-heading"
            className="mx-auto max-w-[800px]"
            title={<>For Builders of AI-Native Ventures.</>}
            description={
              <>
                NetSeeds selectively partners with founders and innovation teams
                to incubate, architect, and scale AI-native platforms and products
                from concept to market-ready execution.
              </>
            }
          />
        </AnimatedElement>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-2 xl:mt-[72px]">
          <AnimatedElement direction="up" stagger={160} index={0}>
            <FounderSupportCard
              variant="light"
              heading="We support:"
              items={SUPPORT_LEFT}
            />
          </AnimatedElement>
          <AnimatedElement direction="up" stagger={160} index={1}>
            <FounderSupportCard
              variant="brand"
              heading="Support includes:"
              items={SUPPORT_RIGHT}
            />
          </AnimatedElement>
        </div>

        <AnimatedElement direction="up" delay={180}>
          <p className="mx-auto mt-8 max-w-[541px] text-center text-[14px] leading-[160%] text-dark/80 opacity-80 md:mt-10 md:text-[16px]">
            All systems are designed for long-term resilience, enterprise
            compliance, and scalable growth.
          </p>
        </AnimatedElement>

        <AnimatedElement direction="up" delay={260} className="flex justify-center">
          <div className="mt-5 md:mt-6">
            <Button
              href={SITE_LINKS.calendlyConsultation}
              variant="accent"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Request Consultation
            </Button>
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}
