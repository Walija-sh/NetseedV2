import Image from "next/image";
import Link from "next/link";

import { ContentContainer } from "@/components/layout/ContentContainer";
import { CookieSettingsTrigger } from "@/components/layout/CookieSettingsTrigger";
import { SITE_LINKS } from "@/constants/siteLinks";

const LINKEDIN_ICON = "/assets/icons/LinkedInIco.svg";

const INFO_LINKS = [
  { label: "Terms & Conditions", href: SITE_LINKS.terms, external: true },
  { label: "Privacy Policy", href: SITE_LINKS.privacy, external: true },
  { label: "Cookie Policy", href: SITE_LINKS.cookie, external: true },
] as const;

const RESOURCE_LINKS = [
  { label: "Contact Us", href: SITE_LINKS.mailEnquiries },
  { label: "PEC", href: SITE_LINKS.mailPec },
] as const;

const LINKEDIN_URL =
  "https://www.linkedin.com/company/netseeds-s-r-l/";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-dark text-white"
    >
      <ContentContainer className="py-10  lg:py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 lg:gap-y-14">
          <div className="lg:col-span-5">
            <Link
              href="#home"
              className="inline-block focus-visible:outline-none "
            >
              <Image
                src="/assets/LogoLight.svg"
                alt="NetSeeds — AI Tech Lab"
                width={280}
                height={50}
                className="h-auto w-[min(100%,406px)]"
                priority={false}
              />
            </Link>
            <p className="mt-4 text-[14px] leading-[165%] text-white/60 md:text-[16px]">
              VAT number: 12406830963
              <br />
              Address: Via Rugabella 1, 20122 Milano
            </p>
            
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 lg:mt-12 inline-block"
              aria-label="NetSeeds on LinkedIn"
            >
              <Image
                src={LINKEDIN_ICON}
                alt=""
                width={20}
                height={20}
                className="size-5 lg:size-8"
                aria-hidden
              />
            </a>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:justify-start lg:col-span-7 lg:justify-end lg:gap-12">
            <nav aria-labelledby="footer-info-heading" className="min-w-[260px]">
              <h3
                id="footer-info-heading"
                className="text-[15px] font-semibold leading-[165%] text-white md:text-[16px]"
              >
                Info
              </h3>
              <ul className="mt-4 flex flex-col gap-2">
                {INFO_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[14px] leading-[165%] text-white md:text-[16px]"
                      {...(item.external
                        ? {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          }
                        : {})}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <CookieSettingsTrigger />
                </li>
              </ul>
            </nav>

            <nav
              aria-labelledby="footer-resources-heading"
              className="min-w-[260px]"
            >
              <h3
                id="footer-resources-heading"
                className="text-[15px] font-semibold leading-[120%] text-white md:text-[16px]"
              >
                Resources
              </h3>
              <ul className="mt-2 flex flex-col gap-2">
                {RESOURCE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[14px] leading-[165%] text-white md:text-[16px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-5 lg:mt-8 flex justify-center">
          <div className="relative h-20 w-20  lg:h-29.5 lg:w-29.5">
            <Image
              src="/assets/icons/logoMark.svg"
              alt=""
              fill
              className="object-contain"
              sizes="(max-width: 768px) 112px, 176px"
              aria-hidden
            />
          </div>
        </div>
      </ContentContainer>
    </footer>
  );
}
