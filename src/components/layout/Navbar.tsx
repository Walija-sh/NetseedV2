"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/common/Button";
import { ContentContainer } from "@/components/layout/ContentContainer";
import { SITE_LINKS } from "@/constants/siteLinks";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Approach", href: "#approach" },
  { label: "Network", href: "#network" },
  { label: "Founders", href: "#founders" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className=" z-40 bg-white">
      <ContentContainer className="flex py-5 lg:py-8 xl:py-10 items-center justify-between md:gap-5 ">
      <Link
  href="#home"
  aria-label="NetSeeds home"
  className="inline-block"
>
  <Image
    src="/assets/Logo.svg"
    alt="NetSeeds logo"
    width={288}
    height={64}
    className="w-[min(50vw,288px)]  h-auto"
    priority
  />

</Link>



        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(true)}
          className="inline-flex cursor-pointer h-10 w-10 items-center justify-center rounded-md text-[#1F1F1F] md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M4 12H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M4 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <div className=" items-center gap-5 lg:gap-14 hidden md:flex flex-wrap">
        <nav aria-label="Primary navigation" >
          <ul className="flex items-center gap-5 lg:gap-6">
            {navItems.map((item, index) => (
              <li key={item.label} className="flex items-center">
                <Link
                  href={item.href}
                  className={`text-[16px] leading-[170%] transition-colors font-medium ${
                    index === 0
                      ? " text-dark opacity-100"
                      : " text-dark/80 hover:text-dark opacity-80"
                  }`}
                >
                  {item.label}
                </Link>
                {index < navItems.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="h-[12px] ml-5 lg:ml-6 w-px bg-dark/20 shrink-0 select-none"
                  >
                  
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className=" shrink-0 hidden xl:block ">
          <Button
            href={SITE_LINKS.calendlyConsultation}
            variant="primary"
            size="lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Request Consultation
          </Button>
        </div>
        </div>
      </ContentContainer>

      <div
        className={`fixed inset-0 z-50 bg-black/35 transition-opacity md:hidden ${
          isMobileMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      <aside
        className={`fixed top-0 right-0 z-[60] h-full w-[84%] max-w-[320px] bg-white shadow-xl transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation menu"
      >
        <div className="flex h-[74px] items-center justify-end  px-4">
         
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMobileMenu}
            className="inline-flex cursor-pointer h-10 w-10 items-center justify-center rounded-md text-dark"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6L18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile primary navigation" className="px-4 py-4">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.label} className="">
                <Link
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="block py-4 text-[16px] leading-[170%] transition-colors font-medium text-dark/80 opacity-80 hover:text-dark opacity-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-5">
              <Button
                href={SITE_LINKS.calendlyConsultation}
                variant="primary"
                size="lg"
                fullWidth
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
              >
                Request Consultation
              </Button>
            </li>
          </ul>
        </nav>
      </aside>
    </header>
  );
}
