type SectionTitleProps = {
  label: string;
  className?: string;
};

/**
 * Section eyebrow: centered uppercase label with gradient lines (black → fade).
 * Large screens: 18px / 120% / semibold / grey #999999 (Figma).
 */
export function SectionTitle({ label, className }: SectionTitleProps) {
  return (
    <div className={className}>
      <div className="mx-auto flex w-full items-center justify-center gap-3 md:gap-5 lg:gap-6">
        <span
          aria-hidden="true"
          className="h-px min-w-[24px] max-w-[120px] flex-1 bg-[linear-gradient(to_left,rgba(0,0,0,1),rgba(102,102,102,0))]"
        />
        <p className=" text-center text-[14px] leading-[120%] font-semibold tracking-normal text-dark/80 opacity-50 uppercase sm:text-[16px] lg:text-[18px]">
          {label}
        </p>
        <span
          aria-hidden="true"
          className="h-px min-w-[24px] max-w-[120px] flex-1 bg-[linear-gradient(to_right,rgba(0,0,0,1),rgba(102,102,102,0))]"
        />
      </div>
    </div>
  );
}
