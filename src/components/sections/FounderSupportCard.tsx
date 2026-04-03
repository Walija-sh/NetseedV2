import Image from "next/image";

const CHECK_GREEN_SRC = "/assets/icons/checkGreen.svg";
const CHECK_WHITE_SRC = "/assets/icons/checkWhite.svg";

export type FounderSupportCardVariant = "light" | "brand";

export type FounderSupportCardProps = {
  variant: FounderSupportCardVariant;
  /** e.g. "We support:" / "Support includes:" */
  heading: string;
  items: string[];
  className?: string;
};

export function FounderSupportCard({
  variant,
  heading,
  items,
  className = "",
}: FounderSupportCardProps) {
  const isBrand = variant === "brand";

  return (
    <div
      className={`flex h-full flex-col rounded-[24px] p-8 pt-6 ${
        isBrand
          ? "bg-primary text-white"
          : " bg-white "
      } ${className}`}
    >
      <h3
        className={`text-[18px] font-semibold leading-[160%] sm:text-[20px] lg:text-[24px] ${
          isBrand ? "text-white" : "text-dark"
        }`}
      >
        {heading}
      </h3>
      <div
        className={`mt-5 h-px w-full lg:mt-6 bg-linear-to-r ${isBrand ? "from-white/0 via-white/50 to-white/0" : "from-dark/0 via-dark/20 to-dark/0"}`}
      />

      <ul className="mt-5 flex flex-col sm:gap-4 lg:mt-6" role="list">
        {items.map((line) => (
          <li key={line} className="flex gap-3 sm:gap-4">
            <Image
              src={isBrand ? CHECK_WHITE_SRC : CHECK_GREEN_SRC}
              alt=""
              width={24}
              height={24}
              className="mt-0.5 h-6 w-6 shrink-0"
              aria-hidden
            />
            <p
              className={`text-[14px] leading-[160%] sm:text-[15px] lg:text-[16px] ${
                isBrand ? "text-white" : "text-dark/80 opacity-80"
              }`}
            >
              {line}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
