import Image from "next/image";

import { Button } from "@/components/common/Button";
import { ContentContainer } from "@/components/layout/ContentContainer";
import { SITE_LINKS } from "@/constants/siteLinks";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-10 md:pb-14 lg:pb-[82px]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 lg:top-[-50px]">
        <div className="relative h-[300px] md:h-[400px] lg:h-[450px] xl:h-[554px]">
          <div className="hero-globe-drift absolute inset-0">
            <Image
              src="/assets/Globe.svg"
              alt=""
              fill
              priority
              className="object-cover object-top opacity-85"
            />
          </div>

          <div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white"
            aria-hidden
          />

          <span className="hero-icon-float-bag absolute top-[30%] left-[12%]">
            <span className="hero-icon-enter-bag">
              <Image
                src="/assets/icons/heroBag.svg"
                alt=""
                width={32}
                height={32}
                className="h-auto w-6 md:w-8 lg:w-12"
              />
            </span>
          </span>

          <span className="hero-icon-float-collab absolute top-[50%] right-[12%]">
            <span className="hero-icon-enter-collab">
              <Image
                src="/assets/icons/collaborator.svg"
                alt=""
                width={34}
                height={34}
                className="h-auto w-6 md:w-8 lg:w-12"
              />
            </span>
          </span>
        </div>
      </div>

      <ContentContainer className="relative z-10 pt-[250px] md:pt-[350px] lg:pt-[400px]">
        <div className="max-w-[808px]">
          <h1 className="text-[36px] font-semibold leading-[124%] tracking-[-0.03em] text-dark sm:text-[48px] md:text-[56px] lg:text-[64px]">
            Build the AI Operating
            <br />
            System of Your Company
          </h1>

          <p className="mt-4 text-[16px] font-normal leading-[170%] text-dark/80 md:mt-5 md:text-[18px] lg:text-[20px]">
            We partner with corporations and visionary founders to design,
            deploy, and scale intelligent systems that transform workflows and
            create new businesses.
          </p>

          <Button
            href={SITE_LINKS.mailEnquiries}
            variant="accent"
            size="lg"
            className="mt-7 md:mt-8 lg:mt-10"
          >
            Start a Strategic Partnership
          </Button>
        </div>
      </ContentContainer>
    </section>
  );
}
