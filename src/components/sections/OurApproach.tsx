import {
  BarChart3,
  BookOpen,
  Box,
  Calendar,
  ClipboardList,
  GraduationCap,
  Layers,
  LineChart,
  Lock,
  Mail,
  PenTool,
  SlidersHorizontal,
  User,
  Users,
} from "lucide-react";

import { AnimatedElement } from "@/components/common/AnimatedElement";
import { EmblemSvg } from "@/components/common/EmblemSvg";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ContentContainer } from "@/components/layout/ContentContainer";
import {
  ApproachPhaseCard,
  type ApproachPhaseItem,
} from "@/components/sections/ApproachPhaseCard";

const phase1Items: ApproachPhaseItem[] = [
  {
    Icon: GraduationCap,
    text: "Map critical workflows and decision layers",
  },
  {
    Icon: Lock,
    text: "Audit systems, data flows, and bottlenecks",
  },
  {
    Icon: Calendar,
    text: "Prioritize high-impact AI opportunities",
  },
  {
    Icon: Box,
    text: "Define governance, risk, and constraints",
  },
];

const phase2Items: ApproachPhaseItem[] = [
  {
    Icon: BookOpen,
    text: "Define system architecture (agents, data, workflows)",
  },
  {
    Icon: Layers,
    text: "Plan integration across tools and teams",
  },
  {
    Icon: Box,
    text: "Structure security, compliance, and governance",
  },
  {
    Icon: PenTool,
    text: "Build a scalable technical roadmap",
  },
];

const phase3Items: ApproachPhaseItem[] = [
  {
    Icon: User,
    text: "Integrate systems with operational tooling and teams",
  },
  {
    Icon: Mail,
    text: "Deploy with monitoring and reliability patterns",
  },
  {
    Icon: SlidersHorizontal,
    text: "Enable training and rollout across departments",
  },
  {
    Icon: LineChart,
    text: "Measure throughput and iterate on feedback",
  },
];

const phase4Items: ApproachPhaseItem[] = [
  {
    Icon: Users,
    text: "Drive adoption with enablement and playbooks",
  },
  {
    Icon: Mail,
    text: "Establish feedback loops and governance",
  },
  {
    Icon: ClipboardList,
    text: "Continuous optimization and scaling",
  },
  {
    Icon: BarChart3,
    text: "Track outcomes and business impact",
  },
];

export function OurApproach() {
  return (
    <section
      id="approach"
      aria-labelledby="our-approach-heading"
      className="relative overflow-hidden bg-[#FCF0C9] py-12 md:py-16 lg:py-20 rounded-[16px] lg:mx-2"
    >
      <div
        className="pointer-events-none absolute top-1/2 right-[0%] translate-x-1/2 z-0 aspect-square w-[min(92vw,760px)] opacity-30 mix-blend-color-burn -translate-y-1/2 select-none rounded-none md:h-[560px] md:w-[min(50vw,520px)]"
        aria-hidden="true"
      >
        <EmblemSvg
          fill="#FFD269"
          className="absolute inset-0 h-full w-full max-h-full max-w-full rounded-none object-contain object-right"
        />
      </div>

      <ContentContainer className="relative z-10">
        <AnimatedElement direction="up">
          <SectionHeader
            eyebrow="OUR APPROACH"
            headingId="our-approach-heading"
            className="mx-auto max-w-[560px]"
            title={<>How We Turn AI Into Operational Impact</>}
            description={
              <>
                A structured approach to redesign workflows, build intelligent
                systems, and scale adoption across your organization.
              </>
            }
          />
        </AnimatedElement>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-[56px] xl:grid-cols-4">
          <AnimatedElement direction="up" stagger={120} index={0}>
            <ApproachPhaseCard
              variant="purple"
              phaseLabel="Phase 1"
              title="Strategic Diagnosis"
              subtitle="Identify Where AI Creates Real Leverage"
              items={phase1Items}
            />
          </AnimatedElement>
          <AnimatedElement direction="up" stagger={120} index={1}>
            <ApproachPhaseCard
              variant="blue"
              phaseLabel="Phase 2"
              title="Architecture & Blueprint"
              subtitle="Design and prototype the Intelligent System"
              items={phase2Items}
            />
          </AnimatedElement>
          <AnimatedElement direction="up" stagger={120} index={2}>
            <ApproachPhaseCard
              variant="amber"
              phaseLabel="Phase 3"
              title="Build & Integration"
              subtitle="Deploy the System Into Your Operations"
              items={phase3Items}
            />
          </AnimatedElement>
          <AnimatedElement direction="up" stagger={120} index={3}>
            <ApproachPhaseCard
              variant="grey"
              phaseLabel="Phase 4"
              title="Adoption & Optimization"
              subtitle="Make AI How Your Organization Works"
              items={phase4Items}
            />
          </AnimatedElement>
        </div>

        <AnimatedElement direction="up" delay={200}>
          <p className="mx-auto mt-10 text-center text-[14px] leading-[160%] text-dark/80 opacity-80 md:mt-12 md:text-[16px] lg:text-[18px]">
            AI delivers value only when it becomes part of how work happens.
            That&apos;s what we build.
          </p>
        </AnimatedElement>
      </ContentContainer>
    </section>
  );
}
