import type { ReactNode } from "react";

import { SectionTitle } from "@/components/common/SectionTitle";

type SectionHeaderProps = {
  /** Uppercase eyebrow with gradient side lines (uses `SectionTitle`). */
  eyebrow: string;
  /** Main H2 — centered, no decorative lines. */
  title: ReactNode;
  /** Optional centered body copy below the heading (e.g. grey intro paragraph). */
  description?: ReactNode;
  /** `id` on the H2 for `aria-labelledby` on the parent section. */
  headingId?: string;
  className?: string;
};

/**
 * Stacked section intro: eyebrow (`SectionTitle`) → H2 → optional description.
 * Mobile-first; matches design system (H2 at ~110% line height, body 160%).
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  headingId,
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={`text-center ${className}  text-balance`}>
      <SectionTitle label={eyebrow} className=" mx-auto" />

      <h2
        id={headingId}
        className=" mt-4  text-[28px] leading-[130%]  font-semibold tracking-[-0.02em] text-dark sm:text-[32px]  md:text-[40px] lg:text-[48px]"
      >
        {title}
      </h2>

      {description ? (
        <div className=" mt-4  text-[16px] leading-[160%] text-dark/80 opacity-80 md:text-[18px]">
          {description}
        </div>
      ) : null}
    </header>
  );
}
