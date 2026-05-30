"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * MIMO mark — a green rocket lifting off on a trail of green smoke
 * (product launch / lift-off), paired with an animated MIMO wordmark.
 *
 * Mount: the smoke puffs in, the rocket rises into place, then the letters
 * reveal one-by-one (rise + de-blur).
 * Hover: the rocket bobs up and the smoke drifts as the letters run a wave.
 * Static (animate={false} or prefers-reduced-motion): everything at rest.
 * The rocket and smoke are accent green in every theme; the wordmark rides on
 * currentColor so it follows the dark-mode token swap and the footer's
 * forced-paper override automatically.
 */

const LETTERS = ["M", "I", "M", "O"];

const letterVariants: Variants = {
  hidden: { y: "0.55em", opacity: 0, filter: "blur(6px)" },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { delay: 0.4 + i * 0.075, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
  hover: (i: number) => ({
    y: [0, -4, 0],
    transition: { delay: i * 0.05, duration: 0.42, ease: [0.34, 1.56, 0.64, 1] },
  }),
};

const rocketVariants: Variants = {
  hidden: { y: 7, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { delay: 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  hover: { y: [0, -3, 0], transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } },
};

const flameVariants: Variants = {
  hidden: { scaleY: 0.4, opacity: 0 },
  visible: { scaleY: 1, opacity: 1, transition: { delay: 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  hover: { scaleY: [1, 1.25, 1], transition: { duration: 0.5, ease: "easeInOut" } },
};

// Smoke puffs: [cx, cy, r, opacity]
const PUFFS: [number, number, number, number][] = [
  [15, 26.5, 2.3, 0.5],
  [11.6, 28.4, 2.7, 0.34],
  [18.2, 28.8, 2.1, 0.4],
  [14, 30.4, 1.8, 0.24],
];

const puffVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: { delay: 0.05 + i * 0.08, type: "spring", stiffness: 320, damping: 18 },
  }),
  hover: (i: number) => ({
    y: [0, 2.5, 0],
    transition: { delay: i * 0.05, duration: 0.7, ease: "easeInOut" },
  }),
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
        viewBox="0 0 32 32"
        className="h-7 w-7 shrink-0"
        fill="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="mimo-rocket-body" x1="16" y1="2" x2="16" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#16e08a" />
            <stop offset="1" stopColor="#048a53" />
          </linearGradient>
          <linearGradient id="mimo-rocket-flame" x1="16" y1="22" x2="16" y2="29" gradientUnits="userSpaceOnUse">
            <stop stopColor="#d9f7ea" />
            <stop offset="0.5" stopColor="#05ce78" />
            <stop offset="1" stopColor="#04a865" />
          </linearGradient>
        </defs>

        {/* green smoke trail */}
        {PUFFS.map(([cx, cy, r, op], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="var(--color-accent)"
            opacity={op}
            custom={i}
            variants={on ? puffVariants : undefined}
          />
        ))}

        {/* rocket — tilted slightly for lift-off motion */}
        <g transform="rotate(-9 16 14)">
          <motion.g variants={on ? rocketVariants : undefined}>
            {/* exhaust flame */}
            <motion.path
              d="M13.7 22.4 Q16 29.2 18.3 22.4 Z"
              fill="url(#mimo-rocket-flame)"
              style={{ transformOrigin: "16px 22px", transformBox: "fill-box" }}
              variants={on ? flameVariants : undefined}
            />
            {/* fins */}
            <path d="M11 16.4 L6.8 22 L11 21.2 Z" fill="#036c41" />
            <path d="M21 16.4 L25.2 22 L21 21.2 Z" fill="#036c41" />
            {/* nozzle */}
            <path d="M13.6 21 L18.4 21 L17.4 23.4 L14.6 23.4 Z" fill="#036c41" />
            {/* body */}
            <path
              d="M16 2.4 C12.3 6 11 11 11 15.6 L11 20.2 C11 20.9 11.5 21.4 12.2 21.4 L19.8 21.4 C20.5 21.4 21 20.9 21 20.2 L21 15.6 C21 11 19.7 6 16 2.4 Z"
              fill="url(#mimo-rocket-body)"
            />
            {/* porthole */}
            <circle cx="16" cy="12" r="2.7" fill="#04231a" />
            <circle cx="16" cy="12" r="2.7" fill="none" stroke="#a8f0cf" strokeWidth="1" opacity="0.9" />
            <circle cx="15.1" cy="11.1" r="0.8" fill="#cff6e2" opacity="0.8" />
          </motion.g>
        </g>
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
