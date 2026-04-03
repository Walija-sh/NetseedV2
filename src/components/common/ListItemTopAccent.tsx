import { useId } from "react";

type ListItemTopAccentProps = {
  /** Featured row: 2px gradient stroke; others: 1px solid stroke. */
  accent: "gradient" | "primary";
  /** Inactive / solid stroke color (hex). Default brand primary. */
  primaryStrokeColor?: string;
  className?: string;
};

/**
 * Open path (no fill): top edge + diagonal to top-right only — no bottom or left stroke.
 * Active: 2px gradient stroke. Others: 1px solid `primaryStrokeColor`.
 */
export function ListItemTopAccent({
  accent,
  primaryStrokeColor = "#A480D8",
  className = "",
}: ListItemTopAccentProps) {
  const reactId = useId();
  const gradId = `list-top-accent-grad-${reactId.replace(/:/g, "")}`;
  const strokeWidth = accent === "gradient" ? 2 : 1;
  const stroke =
    accent === "gradient" ? `url(#${gradId})` : primaryStrokeColor;

  return (
    <svg
      className={`pointer-events-none block h-6 w-full shrink-0 overflow-visible ${className}`}
      viewBox="0 0 1000 24"
      preserveAspectRatio="none"
      aria-hidden
    >
      {accent === "gradient" ? (
        <defs>
          <linearGradient
            id={gradId}
            x1="0"
            y1="0"
            x2="1000"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#A480D8" />
            <stop offset="50%" stopColor="#4B8DC9" />
            <stop offset="100%" stopColor="#F4BA38" />
          </linearGradient>
        </defs>
      ) : null}
      <path
        d="M 0 0 L 888 0 C 904 0 916 6 1000 24"
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="nonScalingStroke"
      />
    </svg>
  );
}
