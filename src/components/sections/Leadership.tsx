import Image from "next/image";

import { AnimatedElement } from "@/components/common/AnimatedElement";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ContentContainer } from "@/components/layout/ContentContainer";

const LEADER_IMAGE = "/assets/DeborahRealini.png";
const SIGNATURE_IMAGE = "/assets/signature.svg";

export function Leadership() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="bg-white py-12 md:py-16 lg:py-20"
    >
      <ContentContainer>
        <AnimatedElement direction="up">
          <SectionHeader
            eyebrow="Leadership"
            headingId="leadership-heading"
            className="mx-auto max-w-[617px]"
            title={<>Building the Operating Systems of the Agentic Era</>}
          />
        </AnimatedElement>

        <AnimatedElement direction="up" delay={120}>
          <div className="mx-auto mt-10 w-full max-w-[576px] rounded-2xl bg-surface-light p-6 sm:p-8 md:p-10 lg:mt-12 lg:rounded-[32px] lg:p-12">
          <div className="text-left">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28 lg:rounded-[24px]">
              <Image
                src={LEADER_IMAGE}
                alt="Deborah Realini"
                fill
                className="object-cover object-top"
                sizes="144px"
                priority={false}
              />
            </div>

            <div className="mt-6 lg:mt-12 space-y-4 lg:space-y-6 text-[15px] leading-[150%] text-dark/80 md:text-[16px] lg:text-[18px] tracking-[-2%]">
              <p>
                I founded NetSeeds to rethink how organizations operate in the
                age of AI.
              </p>
              <p>
                Rather than delivering isolated solutions, I design intelligent
                systems that integrate directly into workflows, transforming how
                decisions are made and how work gets done.
              </p>
              <p>
                <span className="font-medium">My focus is simple: </span>
                turn AI from experimentation into real, measurable impact.
              </p>
            </div>

            <div className="relative mt-8 h-12 w-full max-w-[220px] sm:h-14 md:mt-10 lg:mt-16">
              <Image
                src={SIGNATURE_IMAGE}
                alt="Signature: Deborah Realini"
                fill
                className="object-contain object-left"
                sizes="220px"
              />
            </div>

            <div className="mt-2">
              <p className="text-[18px] font-semibold text-dark sm:text-[20px] lg:text-[24px] leading-[120%] tracking-[-3%]">
                Deborah Realini
              </p>
              <p className="mt-2 lg:mt-4 text-[15px] leading-[150%] font-normal text-dark/80 md:text-[16px] lg:text-[18px] tracking-[-2%]">
                Founder
              </p>
              <p className="mt-1 text-[15px] leading-[150%] font-normal text-dark/80 md:text-[16px] lg:text-[18px] tracking-[-2%]">
                NetSeeds AI Tech Lab
              </p>
            </div>
          </div>
        </div>
        </AnimatedElement>
      </ContentContainer>
    </section>
  );
}
