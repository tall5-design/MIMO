import { Check, X } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

export function Comparison({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).comparison;
  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper-warm)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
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

        <FadeIn className="mt-12 md:mt-16" delay={1}>
          <div className="rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] overflow-hidden">
            <div className="hidden md:grid grid-cols-12 px-6 py-4 bg-[var(--color-ink-50)] text-[11px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)]">
              <div className="col-span-4">{copy.headers[0]}</div>
              <div className="col-span-4 flex items-center gap-2">
                <X className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                {copy.headers[1]}
              </div>
              <div className="col-span-4 flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                {copy.headers[2]}
              </div>
            </div>
            <Stagger className="divide-y divide-[var(--color-ink-100)]">
              {copy.rows.map(([category, diy, mimo], i) => (
                <StaggerItem key={category}>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-0 px-5 md:px-6 py-5 hover:bg-[var(--color-paper-warm)] transition-colors">
                    <div className="md:col-span-4">
                      <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-400)] font-semibold md:hidden">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <p className="font-display text-base md:text-lg font-semibold text-[var(--color-ink-900)]">
                        {category}
                      </p>
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2.5">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)] md:hidden" />
                      <span className="text-[14px] sm:text-[15px] text-[var(--color-ink-500)] leading-snug">
                        {diy}
                      </span>
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)] md:hidden" />
                      <span className="text-[14px] sm:text-[15px] text-[var(--color-ink-900)] font-medium leading-snug">
                        {mimo}
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
