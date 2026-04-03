import { AnimatedElement } from "@/components/common/AnimatedElement";
import { EmblemSvg } from "@/components/common/EmblemSvg";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ContentContainer } from "@/components/layout/ContentContainer";
import {
  ImageListBlock,
  type ImageListBlockData,
  type ImageListBlockItem,
} from "@/components/sections/ImageListBlock";

const CHALLENGE_CARD_IMAGE = "/assets/enterpriseImg.png";

const listItems: ImageListBlockItem[] = [
  {
    id: "workflows",
    title: "AI pilots disconnected from real workflows.",
    subtitle:
      "Small experiments never translate into operational change.",
  },
  {
    id: "fragmented",
    title: "Fragmented tools with no system integration.",
    subtitle:
      "Data and processes stay siloed, so teams cannot act on a single source of truth.",
  },
  {
    id: "adoption",
    title: "Low adoption across teams.",
    subtitle:
      "Tools roll out without training, incentives, or workflow fit—so usage fades.",
  },
  {
    id: "outcomes",
    title: "No clear link to business outcomes.",
    subtitle:
      "Success metrics stay vague, making it hard to fund, scale, or defend AI investments.",
  },
];

const enterpriseChallengeData: ImageListBlockData = {
  image: {
    src: CHALLENGE_CARD_IMAGE,
    alt: "Enterprise teams mapping AI across workflows",
  },
  items: listItems,
};

export function EnterpriseChallenge() {
  return (
    <section
      id="enterprise-challenge"
      aria-labelledby="enterprise-challenge-heading"
      className="relative overflow-hidden bg-primary-light py-12 md:py-16 lg:pt-20 lg:pb-[74px] rounded-[16px] lg:mx-2"
    >
      <div
        className="pointer-events-none absolute top-1/2 right-[0%] translate-x-1/2 z-0 aspect-square w-[min(92vw,760px)] opacity-30 mix-blend-color-burn -translate-y-1/2 select-none rounded-none md:h-[560px] md:w-[min(50vw,520px)]"
        aria-hidden="true"
      >
        <EmblemSvg
          fill="#8B78FF"
          className="absolute inset-0 h-full w-full max-h-full max-w-full rounded-none object-contain object-right"
        />
      </div>

      <ContentContainer className="relative z-10 grid gap-10 lg:gap-[72px]">
        <AnimatedElement direction="up">
          <SectionHeader
            eyebrow="The Enterprise Challenge"
            headingId="enterprise-challenge-heading"
            className="mx-auto max-w-[610px] text-balance"
            title={
              <>
                Why Most AI Investments Fail to Deliver
                Real Impact.
              </>
            }
            description={
              <>
                Companies are investing heavily in AI, yet few achieve measurable
                transformation. The problem isn&apos;t the technology. It&apos;s
                how it&apos;s applied.
              </>
            }
          />
        </AnimatedElement>

        <AnimatedElement
          direction="up"
          className="min-w-0 w-full max-w-full"
        >
          <ImageListBlock
            data={enterpriseChallengeData}
            imageCardClassName="bg-challenge-card"
          />
        </AnimatedElement>

        <AnimatedElement direction="up" delay={280}>
          <p className="mx-auto max-w-[612px] text-center text-[14px] leading-[160%] text-dark/80 opacity-80 md:text-[16px] lg:text-[20px]">
            Most companies don&apos;t fail at AI. <br /> They fail at redesigning
            how work happens.
          </p>
        </AnimatedElement>
      </ContentContainer>
    </section>
  );
}
