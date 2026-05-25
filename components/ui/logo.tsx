"use client";

import { cn } from "@/lib/utils";
import { motion } from "@/components/motion";

/**
 * Chart-bar "M" mark — four ascending bars forming an M silhouette,
 * signaling growth / launch trajectory. Bars ride from bottom on mount.
 * Green sweep is a CSS animation so it follows the dark-mode token swap.
 */
export function Logo({
  className,
  animate = true,
}: {
  className?: string;
  animate?: boolean;
}) {
  const bars = [
    { x: 1.5, y: 11, h: 17 },
    { x: 7,   y: 18, h: 10 },
    { x: 12.5, y: 14, h: 14 },
    { x: 18,  y: 4,  h: 24 },
  ];

  return (
    <span className={cn("inline-flex items-center gap-2.5 text-[var(--color-ink-900)]", className)}>
      <svg
        viewBox="0 0 26 32"
        fill="currentColor"
        className="h-7 w-6"
        aria-hidden
      >
        {bars.map((b, i) => (
          <motion.rect
            key={i}
            x={b.x}
            y={b.y}
            width={5}
            height={b.h}
            rx={1.5}
            className="logo-bar"
            initial={animate ? { scaleY: 0, originY: 1 } : false}
            animate={animate ? { scaleY: 1 } : undefined}
            transition={
              animate
                ? { delay: 0.12 + i * 0.08, duration: 0.5, ease: [0.25, 1, 0.5, 1] }
                : undefined
            }
            style={
              {
                transformOrigin: `${b.x + 2.5}px ${b.y + b.h}px`,
                animationDelay: `${i * 0.2}s`,
              } as React.CSSProperties
            }
          />
        ))}
        <motion.line
          x1="1"
          y1="30"
          x2="25"
          y2="30"
          stroke="var(--color-accent)"
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={animate ? { pathLength: 0 } : false}
          animate={animate ? { pathLength: 1 } : undefined}
          transition={animate ? { delay: 0.6, duration: 0.7, ease: "easeOut" } : undefined}
        />
      </svg>
      <span className="font-display text-lg font-semibold tracking-normal logo-wordmark">
        MIMO
      </span>
    </span>
  );
}
