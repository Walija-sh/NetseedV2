import Image from "next/image";

import { AnimatedElement } from "@/components/common/AnimatedElement";
import { Button } from "@/components/common/Button";
import { ContentContainer } from "@/components/layout/ContentContainer";
import { SITE_LINKS } from "@/constants/siteLinks";

/** Halftone dot texture — place at `public/assets/halftone.png`. */
const HALFTONE_IMAGE = "/assets/Halftone.png";
const EMBLEM_OUTLINE = "/assets/EmblemOutlined.svg";

export function PartnershipCta() {
  return (
    <section
      aria-labelledby="partnership-cta-heading"
      className="bg-white pb-10  lg:pb-[78px]"
    >
      <ContentContainer>
        <div className="relative overflow-hidden rounded-[24px] lg:rounded-[32px] bg-[#FCF0C9] px-6 py-10 sm:px-8 sm:py-12  md:px-10 md:py-14 lg:px-12 lg:py-16 lg:pt-[103px] lg:pb-[75px] lg:px-[81px] lg:min-h-[520px] ">
          {/* Halftone — left, fades toward center */}
          <div
            className="pointer-events-none absolute inset-y-0 top-0 left-0 z-0 w-full"
            aria-hidden
          >
            <div
              className="relative h-full w-full [mask-image:linear-gradient(to_right,black_25%,transparent_95%)]"
            >
              <Image
                src={HALFTONE_IMAGE}
                alt=""
                fill
                className="object-cover object-left"
                sizes="(max-width: 768px) 100vw, 420px"
              />
            </div>
          </div>

          {/* Emblem outline — right, cropped by container */}
          <div
            className="ointer-events-none absolute top-1/2 right-[0%] translate-x-1/3 z-0 aspect-square w-[min(92vw,600px)]  -translate-y-1/2 select-none rounded-none aspect-square md:w-[min(80vw,989px)]"
            aria-hidden
          >
            <Image
              src={EMBLEM_OUTLINE}
              alt=""
              fill
              className="object-contain object-right"
              sizes="520px"
            />
          </div>

          <AnimatedElement direction="up" className="relative z-10 max-w-[448px] text-left">
            <h2
              id="partnership-cta-heading"
              className="text-[26px] font-semibold  text-dark sm:text-[32px] md:text-[36px] lg:text-[48px] leading-[120%] tracking-[-3%] text-balance"
            >
              Ready to Move Beyond
              <br />
              AI Pilots?
            </h2>
            <p className="mt-5 max-w-[416px] text-[15px] leading-[160%] text-dark/80 md:mt-6 md:text-[16px]">
              Let&apos;s turn your AI initiatives into real, measurable
              operational impact by redesigning your workflows into intelligent
              systems.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:mt-12">
              <Button href={SITE_LINKS.mailEnquiries} variant="primary" size="lg">
                Start a Strategic Partnership
              </Button>
              <Button href={SITE_LINKS.approachSection} variant="outline" size="lg">
                Explore Our Approach
              </Button>
            </div>
          </AnimatedElement>
        </div>
      </ContentContainer>
    </section>
  );
}
