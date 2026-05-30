import { cn } from "@/lib/utils";
import styles from "./loader-4.module.css";

// A 3×3 ripple grid that pulses through a green→cyan gradient.
// Pure CSS (RSC-safe) — no styled-components, honours prefers-reduced-motion.
// `--cell-size` can be overridden via the style prop to resize it.

const CELLS = ["", "d1", "d2", "d1", "d2", "d2", "d3", "d3", "d4"] as const;

export default function Loader({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={cn(styles.loader, className)} style={style} aria-hidden>
      {CELLS.map((d, i) => (
        <div key={i} className={cn(styles.cell, d && styles[d])} />
      ))}
    </div>
  );
}
