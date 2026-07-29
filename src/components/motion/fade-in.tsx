"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds — for sequencing siblings without a parent stagger container. */
  delay?: number;
  /** Vertical travel distance in px. Smaller reads as more "premium" than a big slide. */
  distance?: number;
  once?: boolean;
};

/**
 * The one scroll-reveal primitive every section composes with, instead of
 * hand-rolling `initial`/`whileInView` on each element. Respects
 * prefers-reduced-motion by collapsing to a plain opacity fade with no
 * travel — motion is a delight, not a requirement to read the page.
 */
export function FadeIn({ children, className, delay = 0, distance = 16, once = true }: FadeInProps) {
  const reduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.2 : 0.6, delay, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
