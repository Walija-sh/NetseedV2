"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import { AnimatedElement } from "@/components/common/AnimatedElement";
import { SectionTitle } from "@/components/common/SectionTitle";
import { ContentContainer } from "@/components/layout/ContentContainer";

import "swiper/css";

type CaseCategory = "incubated" | "client";

type BusinessCaseItem = {
  id: string;
  category: CaseCategory;
  categoryLabel: string;
  title: string;
  imageSrc: string;
  href: string;
};

const businessCases: BusinessCaseItem[] = [
  {
    id: "netseeds-schools",
    category: "incubated",
    categoryLabel: "Incubated",
    title: "Netseeds for schools",
    imageSrc: "/assets/netseedForSchool.png",
    href: "https://www.notion.so/2875c24ed0df806d9227d58d2e3f095e?v=2875c24ed0df805d97d8000c876f596f&p=31f5c24ed0df80e882efe78b8737b765&pm=s",
  },
  {
    id: "acadexa",
    category: "incubated",
    categoryLabel: "Incubated",
    title: "Acadexa",
    imageSrc: "/assets/acadexa.png",
    href: "https://www.notion.so/2875c24ed0df806d9227d58d2e3f095e?v=2875c24ed0df805d97d8000c876f596f&p=31f5c24ed0df80e882efe78b8737b765&pm=s",
  },
  {
    id: "fashion-project",
    category: "client",
    categoryLabel: "Client",
    title: "Fashion Project",
    imageSrc: "/assets/Netseeds.png",
    href: "https://bejewled-yarn-53f.notion.site/Founder-for-a-FashionProject-31f5c24ed0df8075985cd57744bcab60",
  },
  {
    id: "biotech",
    category: "client",
    categoryLabel: "Client",
    title: "Biotech",
    imageSrc: "/assets/Netseeds.png",
    href: " https://bejewled-yarn-53f.notion.site/Founder-inBioTech-3375c24ed0df8079bf48e249d8274c1b",
  },
  {
    id: "medtech",
    category: "incubated",
    categoryLabel: "Incubated",
    title: "MedTech",
    imageSrc: "/assets/Netseeds.png",
    href: "https://bejewled-yarn-53f.notion.site/Incubation-in-MedTech-3375c24ed0df8037a1a3cabfeb083f43",
  },
];

const cardBase =
  "group relative flex h-full min-h-[180px] flex-col border border-[#f5f5f5] bg-white p-4 text-left transition-all duration-200 md:min-h-[200px] lg:min-h-[220px]";

function categoryTextClass(category: CaseCategory) {
  return category === "incubated" ? "text-primary" : "text-accent";
}

export function BusinessCases() {
  return (
    <section
      id="business-cases"
      className="pt-5 pb-10 md:pb-[80px] lg:pt-[38px] lg:pb-[120px]"
    >
      <ContentContainer>
        <AnimatedElement direction="up">
          <SectionTitle
            label="Explore Our Business Cases"
            className="mx-auto max-w-[559px]"
          />
        </AnimatedElement>

        <AnimatedElement direction="up" className="mt-6 min-w-0 lg:mt-10">
          <div
            className="w-full min-w-0 max-w-full overflow-x-clip"
            role="region"
            aria-roledescription="carousel"
            aria-label="Business cases"
          >
            <Swiper
              loop
              slidesPerView={1.15}
              spaceBetween={8}
              modules={[Autoplay]}
              speed={600}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                480: { slidesPerView: 1.5, spaceBetween: 8 },
                640: { slidesPerView: 2, spaceBetween: 8 },
                1024: { slidesPerView: 3, spaceBetween: 8 },
                1280: { slidesPerView: 4, spaceBetween: 8 },
              }}
              className="business-cases-swiper w-full min-w-0 max-w-full"
            >
              {businessCases.map((item) => (
                <SwiperSlide key={item.id} className="!box-border !h-auto">
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardBase}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 hidden bg-gradient-to-br from-primary via-secondary to-accent p-1 group-hover:block"
                    >
                      <span className="block h-full w-full bg-white" />
                    </span>

                    <span
                      className={`relative z-10 text-xs font-semibold tracking-wide uppercase ${categoryTextClass(item.category)}`}
                    >
                      {item.categoryLabel}
                    </span>

                    <div className="relative z-10 mt-2 flex items-start gap-2 text-dark group-hover:text-dark/80">
                      <span className="text-[18px] leading-[124%] font-semibold tracking-[-0.04em] sm:text-[20px] md:text-[22px] lg:text-[24px]">
                        {item.title}
                      </span>
                      <ArrowRight
                        className="mt-0.5 size-6 shrink-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </div>

                    <div className="relative z-10 mx-auto mt-3 flex min-h-[52px] w-full max-w-[112px] flex-1 items-center justify-center md:min-h-[60px] md:max-w-[120px] lg:min-h-[68px] lg:max-w-[128px]">
                      <Image
                        src={item.imageSrc}
                        alt={item.title}
                        width={128}
                        height={80}
                        className="max-h-full w-auto max-w-full object-contain"
                        sizes="(max-width: 640px) 96px, 128px"
                      />
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </AnimatedElement>
      </ContentContainer>
    </section>
  );
}
