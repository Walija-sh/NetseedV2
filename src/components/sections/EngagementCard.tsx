import Image from "next/image";

const ARROW_MARKER_SRC = "/assets/icons/arrowMarker.svg";

export type EngagementCardProps = {
  /** Top card icon from `/public/assets/icons`. */
  iconSrc: string;
  title: string;
  subtitle: string;
  bullets: string[];
  /** Emphasized closing line (arrow marker prefix). */
  highlight: string;
  className?: string;
};

/**
 * Engagement format column: icon, title, subtitle, hollow-bullet list, dashed highlight row.
 */
export function EngagementCard({
  iconSrc,
  title,
  subtitle,
  bullets,
  highlight,
  className = "",
}: EngagementCardProps) {
  return (
    <article
      className={`flex h-full min-h-0 flex-col px-5 py-8 sm:px-6 lg:px-10 ${className}`}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="">
          <Image
            src={iconSrc}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 shrink-0"
            aria-hidden
          />
        </div>

        <h3 className="mt-5 lg:mt-8 text-[16px] leading-[160%] font-semibold tracking-[-0.02em] text-dark sm:text-[18px]">
          {title}
        </h3>
        <p className="mt-2 text-[15px] leading-[160%] text-dark sm:text-[16px] opacity-90">
          {subtitle}
        </p>

        <ul className="mt-6  space-y-2 text-[15px] leading-[160%]  text-dark/90  sm:text-[16px]">
          {bullets.map((line) => (
            <li key={line} className=" flex items-center gap-2">
              <div className="flex h-6 w-6 aspect-square items-center justify-center">
                <span className=" marker:text-black w-[7.25px] aspect-square rounded-full border-2 border-black" />
              </div>
              {line}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <Image
          src={ARROW_MARKER_SRC}
          alt=""
          width={24}
          height={24}
          className="mt-0.5 h-6 w-6 shrink-0"
          aria-hidden
        />
        <p className="text-[15px] font-medium leading-[160%] text-dark sm:text-[16px]">
          {highlight}
        </p>
      </div>
    </article>
  );
}
