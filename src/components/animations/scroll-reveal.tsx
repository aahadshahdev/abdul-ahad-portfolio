"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ScrollRevealProps = {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
};

const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollReveal({
  children,
  delay = 0,
  yOffset = 20,
  className,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.6,
        delay,
        ease: ARCHITECTURAL_EASE,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
