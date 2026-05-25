"use client";

import { useScroll, useSpring } from "framer-motion";
import { motion } from "@/components/motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      aria-hidden
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-[var(--color-accent)] pointer-events-none"
    />
  );
}
