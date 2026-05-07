"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "up" (default) | "fade" | "scale" */
  variant?: "up" | "fade" | "scale";
  as?: "div" | "section" | "li" | "article";
};

const variants: Record<string, Variants> = {
  up: {
    hidden: { opacity: 0, y: 32 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 22, stiffness: 110, mass: 0.6 },
    },
  },
  fade: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.95 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", damping: 24, stiffness: 130 },
    },
  },
};

/**
 * Viewport-triggered reveal using Motion's whileInView + spring physics.
 * Wraps any block of content with a smooth, physics-driven entrance.
 * Reduced-motion safe.
 */
export function MotionReveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  as = "div",
}: MotionRevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  if (reduce) {
    const StaticTag = as as React.ElementType;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={variants[variant]}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}

export default MotionReveal;
