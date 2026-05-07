"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

type MotionParallaxProps = {
  children: ReactNode;
  className?: string;
  /** how much vertical drift in px from the section coming into view to leaving (default 80px) */
  intensity?: number;
  /** scale at the start of the section (default 1) */
  scaleFrom?: number;
  /** scale at the end of the section (default 1.08) */
  scaleTo?: number;
};

/**
 * Scroll-driven parallax wrapper backed by Motion's useScroll + useTransform.
 * Drives a smooth y-translate and subtle scale based on the wrapper's progress
 * through the viewport. prefers-reduced-motion safe.
 */
export function MotionParallax({
  children,
  className = "",
  intensity = 80,
  scaleFrom = 1,
  scaleTo = 1.08,
}: MotionParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [intensity, -intensity]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [scaleFrom, scaleTo, scaleFrom]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={reduce ? undefined : { y, scale }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default MotionParallax;
