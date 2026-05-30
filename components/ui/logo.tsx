"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * MIMO mark — an "M" monogram with an accent launch arrow rising from its
 * centre (product launch / lift-off), paired with an animated MIMO wordmark.
 *
 * Mount: the M draws on, the launch arrow shoots up, then the letters reveal
 * one-by-one (rise + de-blur).
 * Hover: the arrow nudges up and the letters run a springy wave.
 * Static (animate={false} or prefers-reduced-motion): everything at rest.
 * Strokes ride on currentColor so the mark follows the dark-mode token swap
 * and the footer's forced-paper override automatically; only the arrow is
 * accent green.
 */

const LETTERS = ["M", "I", "M", "O"];

const letterVariants: Variants = {
  hidden: { y: "0.55em", opacity: 0, filter: "blur(6px)" },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { delay: 0.35 + i * 0.075, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
  hover: (i: number) => ({
    y: [0, -4, 0],
    transition: { delay: i * 0.05, duration: 0.42, ease: [0.34, 1.56, 0.64, 1] },
  }),
};

const mVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  hover: { pathLength: 1, opacity: 1 },
};

const arrowVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0, y: 3 },
  visible: { pathLength: 1, opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  hover: { y: [0, -3, 0], transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } },
};

export function Logo({
  className,
  animate = true,
}: {
  className?: string;
  animate?: boolean;
}) {
  const reduce = useReducedMotion();
  const on = animate && !reduce;

  return (
    <motion.span
      className={cn(
        "inline-flex items-center gap-2.5 text-[var(--color-ink-900)]",
        className,
      )}
      initial={on ? "hidden" : false}
      animate={on ? "visible" : false}
      whileHover={on ? "hover" : undefined}
    >
      <svg
        viewBox="0 0 30 32"
        className="h-7 w-[1.68rem]"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {/* M monogram */}
        <motion.path
          d="M5 26 L5 13 L15 20.5 L25 13 L25 26"
          variants={on ? mVariants : undefined}
        />
        {/* launch arrow shooting up out of the M's centre */}
        <motion.path
          d="M15 19 L15 4 M10.8 8.2 L15 4 L19.2 8.2"
          stroke="var(--color-accent)"
          strokeWidth={2.6}
          variants={on ? arrowVariants : undefined}
        />
      </svg>

      <span
        className="font-display text-lg font-semibold tracking-normal inline-flex"
        aria-label="MIMO"
      >
        {LETTERS.map((ch, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={on ? letterVariants : undefined}
            className="inline-block will-change-transform"
            aria-hidden
          >
            {ch}
          </motion.span>
        ))}
      </span>
    </motion.span>
  );
}
