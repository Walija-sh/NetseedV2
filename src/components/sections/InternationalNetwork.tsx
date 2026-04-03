"use client";

import { useMemo, useState } from "react";

import { AnimatedElement } from "@/components/common/AnimatedElement";
import { Button } from "@/components/common/Button";
import { SITE_LINKS } from "@/constants/siteLinks";
import { EmblemSvg } from "@/components/common/EmblemSvg";
import { PixelArrowRightIcon } from "@/components/common/PixelArrowRightIcon";
import { SectionHeader } from "@/components/common/SectionHeader";
import {
  ImageListBlock,
  type ImageListBlockData,
  type ImageListBlockItem,
} from "@/components/sections/ImageListBlock";

const ILLUSTRATION = "/assets/internationNetwork.png";

type ExpertiseItem = {
  id: string;
  title: string;
  description: string;
};

const EXPERTISE: ExpertiseItem[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning Engineers",
    description:
      "We design and deploy end-to-end AI solutions—from custom applications to scalable infrastructure.",
  },
  {
    id: "gen-ai",
    title: "Generative AI & Agentic System Specialists",
    description:
      "We build agentic workflows, RAG systems, and production-grade LLM integrations tailored to your stack.",
  },
  {
    id: "enterprise-dev",
    title: "Enterprise Software & Mobile App Developers",
    description:
      "Full-stack teams shipping secure, maintainable products across web, APIs, and mobile surfaces.",
  },
  {
    id: "security",
    title: "Cybersecurity & Infrastructure Experts",
    description:
      "Hardening identity, networks, and cloud estates so AI and data stay protected end to end.",
  },
  {
    id: "leadership",
    title: "Senior CTO-Level Technical Leadership",
    description:
      "Fractional and embedded leaders who align architecture, delivery, and business outcomes.",
  },
];

export function InternationalNetwork() {
  const [activeId, setActiveId] = useState(EXPERTISE[0].id);

  const listItems: ImageListBlockItem[] = useMemo(
    () =>
      EXPERTISE.map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: activeId === item.id ? item.description : undefined,
        active: activeId === item.id,
      })),
    [activeId],
  );

  const networkImageListData: ImageListBlockData = useMemo(
    () => ({
      image: {
        src: ILLUSTRATION,
        alt: "Teams collaborating around an intelligent system",
        sizes: "(max-width: 1024px) 100vw, 520px",
        imageClassName:
          "object-contain object-center p-4 sm:p-6 md:p-8 lg:p-10",
      },
      items: listItems,
    }),
    [listItems],
  );

  return (
    <section
      id="network"
      aria-labelledby="international-network-heading"
      className="relative overflow-hidden bg-[#E6EEF8] py-12 md:py-16 lg:py-20 rounded-[16px] lg:mx-2"
    >
      <div
        className="pointer-events-none absolute top-1/2 right-[0%] translate-x-1/2 z-0 aspect-square w-[min(92vw,760px)] opacity-30 mix-blend-color-burn -translate-y-1/2 select-none rounded-none md:h-[560px] md:w-[min(50vw,520px)]"
        aria-hidden="true"
      >
        <EmblemSvg
          fill="#4B8DC9"
          className="absolute inset-0 opacity-[30%] h-full w-full max-h-full max-w-full rounded-none object-contain object-right"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1096px] px-4 sm:px-6">
        <AnimatedElement direction="up">
          <SectionHeader
            eyebrow="International Network of Technical Expertise"
            headingId="international-network-heading"
            className="mx-auto max-w-[680px]"
            title={<>Global Expertise. One Integrated System.</>}
            description={
              <>
                NetSeeds brings together a distributed network of specialists—so
                you get senior talent, clear ownership, and delivery that matches
                the complexity of enterprise AI.
              </>
            }
          />
        </AnimatedElement>

        <AnimatedElement direction="up" delay={150}>
          <ImageListBlock
            data={networkImageListData}
            className="mt-10 lg:mt-12 xl:mt-[72px]"
            imageCardClassName="bg-[#D7E4F4]"
            inactiveTopStrokeColor="rgba(14, 14, 15, 0.2)"
            listIcon={
              <PixelArrowRightIcon className="text-primary" aria-hidden />
            }
            onItemClick={setActiveId}
            itemBorderClassName="border-dark/20"
            inactiveTitleClassName=""
          />
        </AnimatedElement>

        <AnimatedElement direction="up" delay={260} className="mt-8 text-center md:mt-10">
          <p className="mx-auto max-w-[612px] text-[14px] leading-[160%] text-dark/80 md:text-[16px] opacity-80">
            Our distributed model allows us to assemble the right experts for
            each phase of your journey—without the overhead of a traditional
            consultancy.
          </p>
          <p className="mt-4 lg:mt-6  text-[14px] leading-[160%] text-dark/80 md:text-[16px] opacity-80">
            Are you an expert and would like to join our network?
          </p>

          <div className="mt-4 lg:mt-6  flex flex-wrap items-center justify-center gap-4">
            <Button href={SITE_LINKS.mailCareers} variant="accent" size="lg">
              Work with our Team
            </Button>
            <Button
              href={SITE_LINKS.joinNetworkTypeform}
              variant="outline"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Our Network
            </Button>
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}
