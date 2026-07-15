"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in seconds before the entrance animation starts. */
  delay?: number;
  /** Pixels to travel upward into place. */
  y?: number;
};

/**
 * Fades + slides its children into view the first time they enter the viewport.
 * Respects the user's reduced-motion preference by rendering statically.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
