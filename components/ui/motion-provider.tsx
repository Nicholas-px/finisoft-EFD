"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Motion's global reduced-motion switch. Transform and layout animations are
 * skipped for visitors who ask for reduced motion, while simple opacity
 * changes remain as a gentle enhancement.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
