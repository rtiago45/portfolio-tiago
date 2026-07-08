"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * The vertical trace: a hairline rail on the left that fills with the
 * accent color as the "request" (the visitor) travels down the page.
 */
export function TraceLine() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    mass: 0.4,
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-y-0 left-4 z-40 hidden w-px md:left-8 md:block"
    >
      <div className="absolute inset-0 bg-line" />
      <motion.div
        style={{ scaleY }}
        className="absolute inset-0 origin-top bg-gradient-to-b from-accent/10 via-accent/50 to-accent"
      />
    </div>
  );
}
