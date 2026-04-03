import { AnimatedElement } from "@/components/common/AnimatedElement";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ContentContainer } from "@/components/layout/ContentContainer";
import { EngagementCard } from "@/components/sections/EngagementCard";

const CARDS = [
  {
    id: "initial-build",
    iconSrc: "/assets/icons/initialSystemBuild.svg",
    title: "Initial System Build",
    subtitle: "From Strategy to Deployment",
    bullets: [
      "We design and deliver your first production-ready AI system.",
      "Workflow diagnosis and system design",
      "Architecture, development, and integration",
      "Deployment into real operations",
    ],
    highlight: "A complete system, not a pilot",
  },
  {
    id: "tech-lab",
    iconSrc: "/assets/icons/labPartnership.svg",
    title: "Your AI Tech Lab Partnership",
    subtitle: "Continuous Innovation & System Expansion",
    bullets: [
      "We're your AI Tech Lab, constantly enhancing your systems.",
      "Ongoing system evolution",
      "New workflows and capabilities",
      "Performance optimization and scaling",
    ],
    highlight: "AI becomes a core capability of your organization",
  },
  {
    id: "support",
    iconSrc: "/assets/icons/support.svg",
    title: "System Support & Optimization",
    subtitle: "Stability, Performance, and Growth",
    bullets: [
      "We ensure your systems remain secure, reliable, and continuously improving.",
      "Monitoring and performance tracking",
      "Infrastructure and security maintenance",
      "Continuous refinement and upgrades",
    ],
    highlight: "Your systems don't degrade, they improve over time",
  },
] as const;

export function PartnerEngagement() {
  return (
    <section
      id="engagement"
      aria-labelledby="partner-engagement-heading"
      className="bg-white py-12 md:py-16 lg:py-20"
    >
      <ContentContainer>
        <AnimatedElement direction="up">
          <SectionHeader
            eyebrow="Engagement Formats"
            headingId="partner-engagement-heading"
            title={<>How We Partner With You</>}
            description={
              <>
                AI transformation is not a one-time project. We operate as an
                embedded AI Tech Lab: <br /> designing, building, and evolving
                your systems over time.
              </>
            }
          />
        </AnimatedElement>

        <div className="mt-10 lg:mt-12 xl:mt-[72px]">
          <div className="grid grid-cols-1 divide-y divide-dark/20 lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:divide-dark/20">
            {CARDS.map((card, i) => (
              <AnimatedElement
                key={card.id}
                direction="up"
                stagger={140}
                index={i}
                className="h-full min-h-0"
              >
                <EngagementCard
                  iconSrc={card.iconSrc}
                  title={card.title}
                  subtitle={card.subtitle}
                  bullets={[...card.bullets]}
                  highlight={card.highlight}
                />
              </AnimatedElement>
            ))}
          </div>
        </div>

        <AnimatedElement direction="up" delay={200}>
          <p className="mt-8 text-center text-[14px] leading-[160%] text-dark/80 opacity-80 md:mt-10 md:text-[16px]">
            Most vendors deliver projects. <br /> We build and evolve systems
            with you over time.
          </p>
        </AnimatedElement>
      </ContentContainer>
    </section>
  );
}
