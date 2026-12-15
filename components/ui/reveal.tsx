"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
};

/**
 * Scroll-triggered entrance. MotionConfig handles reduced motion globally,
 * so this always renders the same tree on the server and client.
 * The noscript rule in app/layout.tsx keeps content visible without JS.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.18,
}: RevealProps) {
  return (
    <motion.div
      data-reveal="true"
      className={cn(className)}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -60px 0px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
