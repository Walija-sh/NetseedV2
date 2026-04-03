import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "accent" | "outline";
type ButtonSize = "lg" | "sm";

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
};

export type ButtonAsLinkProps = SharedProps &
  Omit<ComponentProps<typeof Link>, "className" | "children"> & {
    href: string;
  };

export type ButtonAsNativeProps = SharedProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLinkProps | ButtonAsNativeProps;

/** Shared layout: 10px gap (icon + label), weight 500, focus ring. */
const base =
  "inline-flex items-center justify-center gap-2.5 font-medium transition-colors duration-200 ease-in-out   focus-visible:outline-none cursor-pointer";

/** 4px radius + colors only — padding/typography come from `sizeClass`. */
const variantClass: Record<ButtonVariant, string> = {
  primary: "rounded-[4px] bg-primary text-white hover:bg-dark",
  accent:
    "rounded-[4px] bg-accent text-black hover:bg-dark hover:text-white",
  outline:
    "rounded-[4px] border bg-surface-light border-dark/[15%] text-black ",
};

/** Large: Figma — py 14px, px 20px, 16 / 20, -4% tracking. Small: scaled, same rhythm. */
function sizeClass(size: ButtonSize): string {
  if (size === "lg") {
    return "px-5 py-[14px] text-[16px] leading-[20px] tracking-[-0.04em]";
  }
  return "px-4 py-2.5 text-[14px] leading-[18px] tracking-[-0.04em]";
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "lg",
    fullWidth,
    className = "",
    children,
  } = props;

  const classes = [
    base,
    variantClass[variant],
    sizeClass(size),
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, variant: _v, size: _s, fullWidth: _f, className: _c, children: _ch, ...linkRest } =
      props as ButtonAsLinkProps;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v2,
    size: _s2,
    fullWidth: _f2,
    className: _c2,
    children: _ch2,
    type = "button",
    ...buttonRest
  } = props as ButtonAsNativeProps;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
