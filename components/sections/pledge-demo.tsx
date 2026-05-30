"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion, FadeIn } from "@/components/motion";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

type Tier = {
  label: string;
  price: string;
  scope: string;
};

const TIERS: Tier[] = [
  { label: "Starter", price: "$1.5K", scope: "Audit" },
  { label: "Sprint", price: "$3K", scope: "Focused" },
  { label: "Monthly", price: "$5K+", scope: "Recurring" },
  { label: "Full", price: "$8K", scope: "Complete" },
];

export function PledgeDemo({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).pledgeDemo;
  const [selected, setSelected] = useState(1);
  const tier = TIERS[selected];
  const tierCopy = copy.tiers[selected];

  return (
    <section className="py-20 md:py-28 bg-[var(--color-ink-900)] text-[var(--color-paper)] relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="container-x relative">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <Sparkle />
            {copy.chip}
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-normal">
            {copy.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-300)] text-base md:text-lg leading-relaxed max-w-xl">
            {copy.intro}
          </p>
        </FadeIn>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            {TIERS.map((t, i) => {
              const active = i === selected;
              return (
                <motion.button
                  key={copy.tiers[i][0]}
                  type="button"
                  onClick={() => setSelected(i)}
                  whileHover={{ y: -2 }}
                  className={cn(
                    "w-full text-left rounded-lg p-5 md:p-6 transition-colors duration-200 cursor-pointer border",
                    active
                      ? "bg-[var(--color-accent)] border-[var(--color-accent)] text-[var(--color-accent-ink)]"
                      : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08] text-[var(--color-paper)]",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={cn("text-[11px] uppercase tracking-normal font-semibold", active ? "text-[var(--color-accent-ink)]/70" : "text-[var(--color-ink-300)]")}>
                        {copy.pledgeLabel} · {t.scope}
                      </p>
                      <h3 className={cn("mt-1 font-display text-lg md:text-xl font-semibold", active ? "text-[var(--color-accent-ink)]" : "text-[var(--color-paper)]")}>
                        {copy.tiers[i][0]}
                      </h3>
                    </div>
                    <p className={cn("font-display text-2xl md:text-3xl font-semibold number-display", active ? "text-[var(--color-accent-ink)]" : "text-[var(--color-paper)]")}>
                      {t.price}
                    </p>
                  </div>
                  <p className={cn("mt-4 text-[13px]", active ? "text-[var(--color-accent-ink)]/75" : "text-[var(--color-ink-300)]")}>
                    {copy.tiers[i][1].join(" · ")}
                  </p>
                </motion.button>
              );
            })}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-lg bg-[var(--color-paper)] text-[var(--color-ink-900)] p-7 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tierCopy[0]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                >
                  <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                    {copy.detailLabel}
                  </p>
                  <h4 className="mt-1 font-display text-2xl md:text-3xl font-semibold tracking-normal">
                    {tierCopy[0]}
                  </h4>
                  <div className="mt-4 flex items-baseline gap-3">
                    <p className="font-display text-4xl md:text-5xl font-semibold number-display">
                      {tier.price}
                    </p>
                    <p className="ml-auto chip chip-green">
                      {tier.label}
                    </p>
                  </div>
                  <ul className="mt-6 space-y-2.5 border-t border-[var(--color-ink-100)] pt-5">
                    {tierCopy[1].map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[14px] text-[var(--color-ink-700)]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`/${locale}/contact?package=${encodeURIComponent(tierCopy[0])}#contact-form`}
                    className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-6 min-h-12 text-[14px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
                  >
                    {copy.button}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <p className="mt-3 text-[11px] text-[var(--color-ink-500)] text-center">
                    {copy.note}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Sparkle() {
  return (
    <span className="relative inline-flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75 animate-ping-slow" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
    </span>
  );
}
