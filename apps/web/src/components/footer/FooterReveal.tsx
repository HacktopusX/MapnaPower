"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type FooterRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function FooterReveal({ children, className, delay = 0.1 }: FooterRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ filter: "blur(4px)", y: -8, opacity: 0 }}
      whileInView={{ filter: "blur(0px)", y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
