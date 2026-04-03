"use client";

import type { ReactNode } from "react";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export type AnimatedElementProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "fade" | "scale";
  duration?: number;
  stagger?: number;
  index?: number;
};

export function AnimatedElement({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 600,
  stagger = 0,
  index = 0,
}: AnimatedElementProps) {
  const { ref, isVisible } = useScrollAnimation({
    delay: delay + stagger * index,
    triggerOnce: true,
  });

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case "up":
          return "translateY(30px)";
        case "down":
          return "translateY(-30px)";
        case "left":
          return "translateX(30px)";
        case "right":
          return "translateX(-30px)";
        case "scale":
          return "scale(0.9)";
        case "fade":
          return "scale(1)";
        default:
          return "translateY(30px)";
      }
    }
    return "translateY(0) translateX(0) scale(1)";
  };

  return (
    <div
      ref={ref}
      className={className}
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
