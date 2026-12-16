"use client";
import { motion, useReducedMotion } from "motion/react";
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={false}
      animate={reduce ? {} : { y: [5, 0], opacity: [0.88, 1] }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
