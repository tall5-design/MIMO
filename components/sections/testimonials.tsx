"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn, motion } from "@/components/motion";
import { AnimatePresence } from "framer-motion";

export function Testimonials({ dict }: { dict: Dictionary }) {
  const [i, setI] = useState(0);
  const items = dict.testimonials.items;
  const item = items[i];

  const next = () => setI((p) => (p + 1) % items.length);
  const prev = () => setI((p) => (p - 1 + items.length) % items.length);

  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
            Voices
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.testimonials.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {dict.testimonials.subtitle}
          </p>
        </FadeIn>

        <FadeIn className="mt-12" delay={1}>
          <div className="relative rounded-3xl bg-[var(--color-paper-warm)] ring-1 ring-[var(--color-ink-100)] p-8 md:p-14 overflow-hidden">
            <Quote
              aria-hidden
              className="absolute -top-2 -left-2 h-32 w-32 md:h-48 md:w-48 text-[var(--color-accent)]/10"
            />
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                className="relative"
              >
                <blockquote className="font-display text-xl sm:text-2xl md:text-3xl font-medium leading-snug tracking-tight text-[var(--color-ink-900)] max-w-3xl">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 md:mt-8 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] text-sm font-semibold">
                    {item.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-[var(--color-ink-900)]">
                      {item.name}
                    </p>
                    <p className="text-[12px] sm:text-sm text-[var(--color-ink-500)]">
                      {item.role}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="mt-8 md:mt-10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {items.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setI(idx)}
                    aria-label={`Testimonial ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-[var(--color-ink-900)]" : "w-1.5 bg-[var(--color-ink-200)] hover:bg-[var(--color-ink-300)]"}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous"
                  className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] text-[var(--color-ink-700)] hover:bg-[var(--color-ink-50)] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next"
                  className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] hover:bg-[var(--color-ink-700)] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
