"use client";

import type { ReactNode } from "react";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export type AnimatedSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "fade";
  duration?: number;
};

export function AnimatedSection({
  children,
  className = "",
  id,
  delay = 0,
  direction = "up",
  duration = 600,
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation({ delay, triggerOnce: true });

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case "up":
          return "translateY(40px)";
        case "down":
          return "translateY(-40px)";
        case "left":
          return "translateX(40px)";
        case "right":
          return "translateX(-40px)";
        case "fade":
          return "translateY(0)";
        default:
          return "translateY(40px)";
      }
    }
    return "translateY(0) translateX(0)";
  };

  return (
    <div
      ref={ref}
      id={id}
      className={`overflow-x-clip ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1), transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
