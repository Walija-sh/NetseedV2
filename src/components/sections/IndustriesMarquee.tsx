import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  GraduationCap,
  HeartPulse,
  Rocket,
  ShieldCheck,
  Shirt,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

import { AnimatedElement } from "@/components/common/AnimatedElement";
import { ContentContainer } from "@/components/layout/ContentContainer";

/** Legacy marquee SVG palette: violet, yellow, blue, green (same green as old biotech icon). */
type IndustryIconColorClass =
  | "text-primary"
  | "text-accent"
  | "text-secondary"
  | "text-[#08A24B]";

type IndustryItem = {
  id: string;
  Icon: LucideIcon;
  /** Single word / phrase */
  title: string;
  iconColorClass: IndustryIconColorClass;
};

const industries: IndustryItem[] = [
  { id: "fashion", Icon: Shirt, title: "Fashion", iconColorClass: "text-primary" },
  {
    id: "beauty",
    Icon: Sparkles,
    title: "Beauty & Cosmetics",
    iconColorClass: "text-accent",
  },
  {
    id: "healthcare",
    Icon: HeartPulse,
    title: "Healthcare",
    iconColorClass: "text-secondary",
  },
  {
    id: "education",
    Icon: GraduationCap,
    title: "Education",
    iconColorClass: "text-[#08A24B]",
  },
  {
    id: "real-estate",
    Icon: Building2,
    title: "Real Estate",
    iconColorClass: "text-primary",
  },
  {
    id: "hospitality",
    Icon: UtensilsCrossed,
    title: "Hospitality",
    iconColorClass: "text-accent",
  },
  {
    id: "cybersecurity",
    Icon: ShieldCheck,
    title: "Cybersecurity",
    iconColorClass: "text-secondary",
  },
  {
    id: "venture-building",
    Icon: Rocket,
    title: "Venture Building",
    iconColorClass: "text-[#08A24B]",
  },
];

function IndustryChip({ item }: { item: IndustryItem }) {
  const { Icon, title, iconColorClass } = item;
  return (
    <div className="inline-flex shrink-0 items-center gap-4">
      <Icon
        className={`h-6 w-6 shrink-0 lg:h-8 lg:w-8 ${iconColorClass}`}
        strokeWidth={1.5}
        aria-hidden
      />
      <span className="text-[15px] font-semibold leading-tight text-dark sm:text-[16px] lg:text-[20px] xl:text-[24px]">
        {title}
      </span>
    </div>
  );
}

export function IndustriesMarquee() {
  const loop = [...industries, ...industries];

  return (
    <section
      className=" pb-8 md:pb-10 lg:pb-[120px]"
      aria-label="Industries we support"
    >
      <ContentContainer>
        <div className="relative overflow-hidden rounded-2xl border border-surface-light bg-white  md:rounded-[24px]">
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-90 rounded-[24px] overflow-hidden "
            aria-hidden
          >
            <Image
              src="/assets/industriesSupportGradient.png"
              alt=""
              fill
              className=" object-cover lg:object-contain object-bottom object-center  lg:object-right "
              sizes="(max-width: 768px) 100vw, 1320px"
            />
          </div>

          <div className="relative z-10 flex flex-col gap-5 px-4 py-5 sm:px-6 sm:py-6 md:flex-row md:items-center md:gap-6 md:px-8 lg:gap-14 lg:py-[46px] lg:px-14">
            <AnimatedElement direction="up" className="shrink-0">
              <p className="text-[16px] font-medium leading-[170%] text-dark/80 md:text-[18px] lg:text-[20px]">
                Industries we support include
              </p>
            </AnimatedElement>

            <AnimatedElement
              direction="up"
              delay={120}
              className="relative min-h-[30px] min-w-0 flex-1"
            >
              <div className="mask-marquee-edges overflow-hidden ">
                <div className="flex w-max animate-marquee-scroll gap-10 md:gap-14 ">
                  {loop.map((item, index) => (
                    <IndustryChip
                      key={`${item.id}-${index}`}
                      item={item}
                    />
                  ))}
                </div>
              </div>
            </AnimatedElement>
          </div>
        </div>
      </ContentContainer>
    </section>
  );
}
