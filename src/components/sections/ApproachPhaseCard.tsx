import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";

export type ApproachPhaseItem = {
  Icon: LucideIcon;
  text: string;
};

export type ApproachPhaseVariant = "purple" | "blue" | "amber" | "grey";

type VariantConfig = {
  headerBg: string;
  border: string;
  labelClass: string;
  iconCircleBg: string;
  iconCircleBorder: string,
  iconClass: string;
};

const VARIANT: Record<ApproachPhaseVariant, VariantConfig> = {
  purple: {
    headerBg: "#F1E6FF",
    border: "#A480D8",
    labelClass: "text-primary",
    iconCircleBg: "bg-[#F9F5FF]",
    iconCircleBorder: "border-[#F0E6FF]",
    iconClass: "text-primary",
  },
  blue: {
    headerBg: "#E5F3FF",
    border: "#4B8DC9",
    labelClass: "text-secondary",
    iconCircleBg: "bg-[#F5FAFF]",
    iconCircleBorder: "border-[#E5F3FF]",
    iconClass: "text-secondary",
  },
  amber: {
    headerBg: "#FEF7E7",
    border: "#F4BA38",
    labelClass: "text-[#F4BA38]",
    iconCircleBg: "bg-[#FeF8eb]",
    iconCircleBorder: "border-[#FdEdc9]",
    iconClass: "text-accent",
  },
  grey: {
    headerBg: "#F2F2F3",
    border: "#0E0E0F",
    labelClass: "text-dark/80",
    iconCircleBg: "bg-[#F0f0f0]",
    iconCircleBorder: "border-[#ebebeb]",
    iconClass: "text-dark",
  },
};

/** One rounded 4×1px dash + 2px gap per tile; repeats to fill width. */
const LIST_DASH_TILE_W = 6;
const LIST_DASH_BG = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="6" height="1"><rect width="4" height="1" rx="0.5" fill="rgba(14,14,15,0.8)"/></svg>',
)}")`;

function ListDashedRule() {
  return (
    <div
      className="h-px w-full min-w-0 shrink-0 bg-repeat-x opacity-30"
      style={{
        backgroundImage: LIST_DASH_BG,
        backgroundSize: `${LIST_DASH_TILE_W}px 1px`,
      }}
      aria-hidden
    />
  );
}

export type ApproachPhaseCardProps = {
  variant: ApproachPhaseVariant;
  phaseLabel: string;
  title: string;
  subtitle: string;
  items: ApproachPhaseItem[];
  /** Phase 4 style: extra thick top bar */
  className?: string;
};

export function ApproachPhaseCard({
  variant,
  phaseLabel,
  title,
  subtitle,
  items,
  className = "",
}: ApproachPhaseCardProps) {
  const v = VARIANT[variant];

  const headerStyle: CSSProperties = {
    backgroundColor: v.headerBg,
    borderTop:`3px solid ${v.border}`
  };

  return (
    <article
      className={`flex h-full flex-col gap-2 ${className}`}
    >
      <header
        className="relative rounded-[12px] p-4"
        style={headerStyle}
      >
        <p
          className={`text-[11px] font-semibold tracking-[0.12em] leading-[120%]  uppercase sm:text-xs lg:text-[14px] ${v.labelClass}`}
        >
          {phaseLabel}
        </p>
        <h3 className="mt-3 text-[18px] leading-[120%] font-semibold text-dark sm:text-[19px]">
          {title}
        </h3>
        <p className="mt-2 text-[13px] leading-[150%] tracking-[-2%] text-dark sm:text-[14px]">
          {subtitle}
        </p>
      </header>
      
     
      <div className="flex flex-1 flex-col rounded-[12px] bg-white px-4 shadow-[2px_2px_0px_0px_#00000005]">
        {items.map((item, index) => {
          const Icon = item.Icon;
          return (
            <div key={`${item.text}-${index}`} className="flex flex-col">
              {index > 0 ? <ListDashedRule /> : null}
              <div className="flex gap-3 py-4">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${v.iconCircleBg} border-[0.5px] ${v.iconCircleBorder}`}
                >
                  <Icon className={`size-4 ${v.iconClass}`} strokeWidth={1.75} />
                </div>
                <p className="text-[13px] leading-[150%] text-dark sm:text-[14px] lg:text-[16px] leading-[150%] tracking-[-2%]">
                  {item.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
