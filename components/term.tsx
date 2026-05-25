"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { motion } from "@/components/motion";
import { GLOSSARY } from "@/lib/glossary";

export function Term({ k, children }: { k: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const def = GLOSSARY[k.toLowerCase()];

  if (!def) return <>{children ?? k}</>;

  return (
    <span
      className="relative inline-block group cursor-help"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
    >
      <span className="underline decoration-dotted decoration-[var(--color-accent)] decoration-2 underline-offset-2 font-medium">
        {children ?? k}
      </span>
      <AnimatePresence>
        {open ? (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.25, 1, 0.5, 1] }}
            className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-20 w-[280px] rounded-xl bg-[var(--color-ink-900)] text-[var(--color-paper)] px-4 py-3 text-[13px] leading-relaxed shadow-[0_18px_36px_-12px_rgba(0,0,0,0.4)]"
          >
            <span className="block text-[10px] uppercase tracking-[0.14em] font-semibold text-[var(--color-accent)] mb-1">
              {k}
            </span>
            {def}
            <span
              aria-hidden
              className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 bg-[var(--color-ink-900)]"
            />
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
