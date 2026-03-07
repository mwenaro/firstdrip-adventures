"use client";

import { motion, useReducedMotion } from "motion/react";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SectionReveal({
  children,
  className,
  delay = 0,
}: SectionRevealProps) {
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0.01 : 0.5;
  const y = reducedMotion ? 0 : 28;
  const opacity = reducedMotion ? 1 : 0;

  return (
    <motion.div
      initial={{ opacity, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration, delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/** Use for staggered children (e.g. grid of cards). Wrap each item in RevealItem. */
export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: reducedMotion ? 0.01 : 0.45 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
