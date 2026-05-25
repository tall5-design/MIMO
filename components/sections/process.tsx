"use client";

import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn, motion } from "@/components/motion";

export function Process({ dict }: { dict: Dictionary }) {
  const isZh = (dict.nav.work as string) === "案例";
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 30%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="process"
      className="relative py-20 md:py-28 bg-[var(--color-paper-warm)]"
    >
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
            {isZh ? "流程" : "Process"}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.process.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {dict.process.subtitle}
          </p>
        </FadeIn>

        <div ref={ref} className="relative mt-12 md:mt-16">
          <div
            aria-hidden
            className="absolute left-[19px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-[var(--color-ink-100)]"
          />
          <motion.div
            aria-hidden
            style={{ height }}
            className="absolute left-[19px] md:left-1/2 md:-translate-x-1/2 top-0 w-px bg-[var(--color-accent)]"
          />

          <ol className="space-y-10 md:space-y-16">
            {dict.process.steps.map((step, i) => {
              const onRight = i % 2 === 1;
              return (
                <motion.li
                  key={step.n}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12 items-center"
                >
                  <span
                    aria-hidden
                    className="absolute left-2.5 md:left-1/2 md:-translate-x-1/2 top-1.5 md:top-1/2 md:-translate-y-1/2 h-4 w-4 rounded-full bg-[var(--color-paper)] ring-2 ring-[var(--color-accent)]"
                  >
                    <span className="absolute inset-0.5 rounded-full bg-[var(--color-accent)]" />
                  </span>

                  <div
                    className={`pl-12 md:pl-0 ${onRight ? "md:order-2 md:pl-16" : "md:order-1 md:pr-16 md:text-right"}`}
                  >
                    <p className="font-display text-5xl md:text-7xl font-semibold text-[var(--color-ink-100)] leading-none">
                      {step.n}
                    </p>
                    <h3 className="mt-3 font-display text-xl md:text-2xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[14px] sm:text-[15px] text-[var(--color-ink-500)] leading-relaxed max-w-md md:max-w-none">
                      {step.body}
                    </p>
                  </div>
                  <div
                    className={`hidden md:block ${onRight ? "md:order-1" : "md:order-2"}`}
                  >
                    <div className="aspect-[4/3] rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] overflow-hidden relative">
                      <div className="absolute inset-0 bg-[var(--color-paper-warm)]" />
                      <div className="relative h-full grid place-items-center text-[var(--color-ink-300)] text-sm font-medium">
                        {isZh ? `步骤 ${step.n}` : `Step ${step.n}`}
                      </div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
