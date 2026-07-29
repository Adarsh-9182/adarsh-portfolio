"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Slow-drifting blurred color fields behind the hero. Kept to the indigo →
 * blue → violet trio from the design system (globals.css) — the point is a
 * quiet atmosphere, not a rainbow. Purely decorative, so it's marked
 * aria-hidden and skipped entirely for prefers-reduced-motion.
 */
export function GradientMesh() {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-1/4 left-1/2 h-[36rem] w-[36rem] -translate-x-2/3 rounded-full opacity-30 blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--color-accent-indigo), transparent 70%)" }}
        animate={reduceMotion ? undefined : { x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 h-[30rem] w-[30rem] translate-x-1/3 rounded-full opacity-20 blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--color-accent-violet), transparent 70%)" }}
        animate={reduceMotion ? undefined : { x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full opacity-20 blur-[100px]"
        style={{ background: "radial-gradient(circle, var(--color-accent-blue), transparent 70%)" }}
        animate={reduceMotion ? undefined : { x: [0, 25, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
