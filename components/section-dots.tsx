"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type DotItem = { id: string; label: string };

const ITEMS: DotItem[] = [
  { id: "main", label: "Top" },
  { id: "why-mimo", label: "Why us" },
  { id: "journey", label: "Process" },
  { id: "work", label: "Campaigns" },
  { id: "results", label: "Results" },
  { id: "pricing", label: "Pricing" },
  { id: "contact", label: "Contact" },
];

export function SectionDots() {
  const [active, setActive] = useState<string>("main");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 200;
      let current = ITEMS[0].id;
      for (const it of ITEMS) {
        const el = document.getElementById(it.id);
        if (el && el.offsetTop <= y) current = it.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {ITEMS.map((it) => {
        const isActive = active === it.id;
        return (
          <a
            key={it.id}
            href={`#${it.id}`}
            className="group relative inline-flex items-center gap-3"
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={cn(
                "rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] transition-opacity duration-200",
                isActive
                  ? "opacity-100"
                  : "opacity-0 group-hover:opacity-100",
              )}
            >
              {it.label}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? "h-2.5 w-2.5 bg-[var(--color-accent)] ring-2 ring-[var(--color-accent-soft)]"
                  : "h-2 w-2 bg-[var(--color-ink-300)] group-hover:bg-[var(--color-ink-700)]",
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
