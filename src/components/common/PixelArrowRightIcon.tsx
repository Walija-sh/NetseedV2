import { useId } from "react";

type PixelArrowRightIconProps = {
  className?: string;
  /** Stroke uses `currentColor`; set via `className` (e.g. `text-primary`). */
  "aria-hidden"?: boolean;
};

/**
 * Pixel-art style right arrow (24×24). Stroke follows `currentColor`.
 */
export function PixelArrowRightIcon({
  className = "",
  "aria-hidden": ariaHidden = true,
}: PixelArrowRightIconProps) {
  const clipId = useId().replace(/:/g, "");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden={ariaHidden}
    >
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M22.3728 10.686H20.5918V12.4671H22.3728V10.686Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M20.5916 8.90503H18.8105V10.6861H20.5916V8.90503Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M18.8103 7.12402H17.0293V8.90505H18.8103V7.12402Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M17.0291 5.34302H15.248V7.12404H17.0291V5.34302Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M15.2478 3.56201H13.4668V5.34304H15.2478V3.56201Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M13.467 19.5914H15.248V17.8104H13.467V19.5914Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M15.2483 17.8104H17.0293V16.0294H15.2483V17.8104Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M17.0295 16.0294H18.8105V14.2484H17.0295V16.0294Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M18.8108 14.2482H20.5918V12.4671H18.8108V14.2482Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M20.5916 10.686H18.8105V12.4671H20.5916V10.686Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M18.8103 10.686H17.0293V12.4671H18.8103V10.686Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M18.8103 8.90503H17.0293V10.6861H18.8103V8.90503Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M17.0291 7.12402H15.248V8.90505H17.0291V7.12402Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M15.2478 5.34302H13.4668V7.12404H15.2478V5.34302Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M13.4675 1.78101H11.6865V3.56203H13.4675V1.78101Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M11.6863 0H9.90527V1.78102H11.6863V0Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M11.6858 21.3724H13.4668V19.5914H11.6858V21.3724Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M9.9055 23.1534H11.6865V21.3724H9.9055V23.1534Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M13.467 17.8104H15.248V16.0294H13.467V17.8104Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M15.2483 16.0294H17.0293V14.2484H15.2483V16.0294Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M17.0295 14.2482H18.8105V12.4671H17.0295V14.2482Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M17.0291 8.90503H15.248V10.6861H17.0291V8.90503Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M15.2483 14.2482H17.0293V12.4671H15.2483V14.2482Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M13.4675 10.686H11.6865V12.4671H13.4675V10.686Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M11.6863 8.90503H9.90527V10.6861H11.6863V8.90503Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M9.90505 7.12402H8.12402V8.90505H9.90505V7.12402Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M8.1238 5.34302H6.34277V7.12404H8.1238V5.34302Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M6.343 17.8104H8.12402V16.0294H6.343V17.8104Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M8.12425 16.0294H9.90527V14.2484H8.12425V16.0294Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M9.9055 14.2482H11.6865V12.4671H9.9055V14.2482Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M11.6863 10.686H9.90527V12.4671H11.6863V10.686Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M9.90505 10.686H8.12402V12.4671H9.90505V10.686Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M9.90505 8.90503H8.12402V10.6861H9.90505V8.90503Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M8.1238 7.12402H6.34277V8.90505H8.1238V7.12402Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M6.34352 5.34302H4.5625V7.12404H6.34352V5.34302Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M4.56175 17.8104H6.34277V16.0294H4.56175V17.8104Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M6.343 16.0294H8.12402V14.2484H6.343V16.0294Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M8.12425 14.2482H9.90527V12.4671H8.12425V14.2482Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M8.1238 8.90503H6.34277V10.6861H8.1238V8.90503Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M6.343 14.2482H8.12402V12.4671H6.343V14.2482Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M4.56227 10.686H2.78125V12.4671H4.56227V10.686Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M2.78102 8.90503H1V10.6861H2.78102V8.90503Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M1.00023 14.2482H2.78125V12.4671H1.00023L1.00023 14.2482Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
        <path
          d="M2.78102 10.686H1V12.4671H2.78102V10.686Z"
          stroke="currentColor"
          strokeWidth="0.846695"
          strokeMiterlimit={10}
        />
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
