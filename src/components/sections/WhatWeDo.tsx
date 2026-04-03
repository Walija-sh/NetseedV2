import { AnimatedElement } from "@/components/common/AnimatedElement";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ContentContainer } from "@/components/layout/ContentContainer";
import {
  ImageListBlock,
  type ImageListBlockData,
  type ImageListBlockItem,
} from "@/components/sections/ImageListBlock";

const items: ImageListBlockItem[] = [
  {
    id: "ai-os",
    title: "AI Operating Systems",
    subtitle:
      "End-to-end design of intelligent workflows across your organization.",
  },
  {
    id: "workflow",
    title: "Workflow Transformation",
    subtitle:
      "We map how work actually happens, then embed AI where it removes friction and risk.",
  },
  {
    id: "academies",
    title: "Corporate Internal Digital Academies",
    subtitle:
      "Upskill teams with practical curricula tied to your tools, data, and governance.",
  },
  {
    id: "venture",
    title: "Venture Co-Building",
    subtitle:
      "Partner with us to shape new products and ventures from discovery through launch.",
  },
];

/** Dark #0E0E0F at 20% opacity — inactive list top stroke */
const INACTIVE_STROKE = "#0E0E0F33";

const whatWeDoData: ImageListBlockData = {
  image: {
    src: "/assets/whatwedo.png",
    alt: "Professional using a tablet beside an AI-powered system visualization",
    imageClassName: "object-contain object-center p-4 sm:p-6 md:p-8",
  },
  items,
};

export function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="bg-white py-12 md:py-16 lg:py-20"
    >
      <ContentContainer>
        <AnimatedElement direction="up">
          <SectionHeader
            eyebrow="What We Do"
            headingId="what-we-do-heading"
            className="mx-auto max-w-[560px]"
            title={
              <>
                From AI Experiments to
                <br />
                Intelligent Systems
              </>
            }
            description={
              <>
                We don&apos;t build isolated AI tools. We design and deploy
                integrated systems that transform how your organization operates.
              </>
            }
          />
        </AnimatedElement>

        <AnimatedElement direction="up" delay={160}>
          <ImageListBlock
            data={whatWeDoData}
            className="mt-10 lg:mt-12"
            imageCardClassName="rounded-3xl bg-[#F8F7Fc]"
            inactiveTopStrokeColor={INACTIVE_STROKE}
            reverseOnLg
          />
        </AnimatedElement>
      </ContentContainer>
    </section>
  );
}
