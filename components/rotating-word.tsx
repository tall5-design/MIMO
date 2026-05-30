"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { motion } from "@/components/motion";

export function RotatingWord({
  words,
  intervalMs = 2400,
  className,
}: {
  words: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || words.length <= 1) return;
    const t = setInterval(() => setI((p) => (p + 1) % words.length), intervalMs);
    return () => clearInterval(t);
  }, [reduce, words.length, intervalMs]);

  if (reduce) {
    return (
      <span className={`inline-block align-baseline text-[var(--color-accent-deep)] ${className ?? ""}`}>
        {words[0]}
      </span>
    );
  }

  return (
    <span className={`relative inline-block align-baseline ${className ?? ""}`}>
      <span aria-hidden className="invisible">
        {words.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ y: "60%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-60%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
          className="absolute inset-0 text-[var(--color-accent-deep)]"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
