"use client";

import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";

const ITEMS = [
  "$1,129,386 raised · CZUR ET Max",
  "$1,036,106 raised · Lofree Flow 2",
  "$1,115,000 raised · CZUR ET24 Pro",
  "$675,448 raised · Aura Mate Pro",
  "$662,609 raised · VIZO Z1 Pro AR",
  "$522,327 raised · Funxim Wireless",
  "$372,872 raised · Fancy Pro",
  "$146,008 raised · KJM Projector",
  "$161,993 raised · MIHOGO E-bike",
  "+ 40 more $100k–$1M campaigns",
];

export function LiveTicker() {
  const items = [...ITEMS, ...ITEMS];
  const [tick, setTick] = useState(8);

  useEffect(() => {
    const t = setInterval(() => {
      setTick((p) => (p >= 90 ? 4 : p + Math.floor(Math.random() * 6) + 2));
    }, 2200);
    return () => clearInterval(t);
  }, []);

  void tick;
  return (
    <div className="relative bg-[var(--color-ink-900)] text-[var(--color-paper)] border-b border-[var(--color-ink-100)] overflow-hidden">
      <div className="flex items-center">
        <span className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-accent)] text-[var(--color-accent-ink)] text-[11px] font-semibold uppercase tracking-[0.14em] shrink-0">
          <TrendingUp className="h-3.5 w-3.5" />
          Live
        </span>
        <div className="flex-1 overflow-hidden">
          <div className="flex animate-[marquee_60s_linear_infinite] whitespace-nowrap will-change-transform">
            {items.map((item, i) => (
              <span
                key={i}
                className="mx-6 inline-flex items-center gap-2 text-[12px] font-medium tabular-nums text-[var(--color-ink-200)]"
              >
                <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
