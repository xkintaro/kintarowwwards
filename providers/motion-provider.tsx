"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Loads only the animation features the site uses (no drag/layout).
 * Use `m.*` from "framer-motion/m" inside; `strict` makes `motion.*` throw in development.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
