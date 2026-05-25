"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

export function FAQ({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <FadeIn className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
              {copy.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
              {copy.title}
            </h2>
            <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
              {copy.intro}
            </p>
          </FadeIn>
          <FadeIn className="lg:col-span-8" delay={1}>
            <ul className="divide-y divide-[var(--color-ink-100)] border-y border-[var(--color-ink-100)]">
              {copy.items.map(([q, a], i) => {
                const isOpen = open === i;
                return (
                  <li key={q}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-4 sm:gap-6 py-5 md:py-6 text-left group"
                    >
                      <span className="min-w-0 font-display text-base md:text-lg font-semibold text-[var(--color-ink-900)] group-hover:text-[var(--color-accent-deep)] transition-colors">
                        {q}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-paper)] rotate-45"
                            : "border-[var(--color-ink-200)] text-[var(--color-ink-700)] group-hover:border-[var(--color-ink-900)]",
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.4,
                            ease: [0.25, 1, 0.5, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-12 text-[14px] sm:text-[15px] text-[var(--color-ink-500)] leading-relaxed">
                            {a}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
