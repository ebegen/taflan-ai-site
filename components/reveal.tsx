"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Subtle scroll-into-view fade + lift. Single ease curve, 20px
 * displacement, never longer than 0.7s. The cumulative effect is
 * quiet motion — the page feels alive without distracting.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "p" | "h1" | "h2" | "ul" | "li";
}) {
  const reduce = useReducedMotion();
  const Component = motion[Tag] as typeof motion.div;
  return (
    <Component
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
}
