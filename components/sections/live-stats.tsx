"use client";

import { Activity } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

export function LiveStats({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).liveStats;

  return (
    <section className="py-14 md:py-20 border-y border-[var(--color-ink-100)] bg-[var(--color-paper)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <Activity className="h-3 w-3" />
            {copy.chip}
          </span>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight tracking-normal text-[var(--color-ink-900)]">
            {copy.title}
          </h2>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {copy.labels.map((label, index) => (
            <Card
              key={label}
              label={label}
              value={copy.values[index]}
              sub={copy.subs[index]}
              highlight={index === 0}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-[11px] text-[var(--color-ink-500)]">
          <Activity className="h-3 w-3" />
          {copy.source}
        </div>
      </div>
    </section>
  );
}

function Card({
  label,
  value,
  sub,
  highlight,
}: {
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`min-w-0 rounded-lg border p-4 sm:p-5 md:p-6 transition-colors ${
        highlight
          ? "border-[var(--color-accent)] bg-[var(--color-accent-tint)]"
          : "border-[var(--color-ink-100)] bg-[var(--color-paper)]"
      }`}
    >
      <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)]">
        {label}
      </p>
      <motion.p
        key={value}
        aria-live="polite"
        aria-atomic="true"
        initial={{ opacity: 0.3, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-normal text-[var(--color-ink-900)] break-words"
      >
        {value}
      </motion.p>
      <p className="mt-1 text-[12px] text-[var(--color-ink-500)]">{sub}</p>
    </div>
  );
}
