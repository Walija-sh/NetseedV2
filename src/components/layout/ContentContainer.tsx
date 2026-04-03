import type { ReactNode } from "react";

type ContentContainerProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Max width 1320px, horizontal padding 60px on large screens (mobile-first).
 * Use inside full-bleed sections for aligned content.
 */
export function ContentContainer({ children, className = "" }: ContentContainerProps) {
  return (
    <div
      className={`w-full px-4 sm:px-6 lg:px-[60px] `}
    >
      <div className={`mx-auto w-full max-w-[1320px] ${className}`}>

      {children}
      </div>
    </div>
  );
}
