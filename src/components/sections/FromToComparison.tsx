import { AnimatedElement } from "@/components/common/AnimatedElement";
import { PixelArrowRightIcon } from "@/components/common/PixelArrowRightIcon";

type FromToRow = {
  id: string;
  from: string;
  to: string;
  arrowClassName: string;
  toCellClassName: string;
};

const ROWS: FromToRow[] = [
  {
    id: "unified-system",
    from: "From fragmented tools and disconnected workflows",
    to: "to a unified intelligent system embedded across your operations",
    arrowClassName: "text-primary",
    toCellClassName: "bg-primary-light text-primary",
  },
  {
    id: "measurable-outcomes",
    from: "From AI experimentation without business impact",
    to: "to measurable, workflow-level performance and outcomes",
    arrowClassName: "text-secondary",
    toCellClassName: "bg-[#E6eeF8] border-t border-b border-t-surface-light border-b-surface-light text-secondary",
  },
  {
    id: "automation-scale",
    from: "From manual execution and operational bottlenecks",
    to: "to scalable, secure, AI-powered automation at scale",
    arrowClassName: "text-accent",
    toCellClassName: "bg-accent-light text-accent",
  },
];

export function FromToComparison() {
  return (
    <section
      aria-label="From current state to desired outcomes"
      className="w-full bg-white"
    >
      <div className="mx-auto my-10 lg:my-[120px] w-full max-w-[1096px] px-4 sm:px-6">
        <div className="overflow-hidden rounded-[24px] border border-dark/[12%]">
          {ROWS.map((row, index) => (
            <AnimatedElement
              key={row.id}
              direction="up"
              stagger={130}
              index={index}
              className={index > 0 ? "border-t border-dark/[12%]" : ""}
            >
              <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)]">
                <div className="border-b border-dark/[12%] bg-white px-4 py-5 text-[14px] leading-[170%] text-dark/80 sm:px-6 md:border-r md:border-b-0 md:py-6 lg:p-6 lg:text-[20px]">
                  {row.from}
                </div>

                <div className="flex items-center justify-center border-b border-dark/[12%] bg-white px-2 py-3 md:border-r md:border-b-0 md:py-5 lg:p-6">
                  <PixelArrowRightIcon
                    className={`size-6 shrink-0  ${row.arrowClassName}`}
                  />
                </div>

                <div
                  className={`px-4 py-5 text-[14px] font-semibold leading-[170%] sm:px-6 sm:text-[15px] md:py-6 lg:p-6 lg:text-[20px] ${row.toCellClassName}`}
                >
                  {row.to}
                </div>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </div>
    </section>
  );
}
