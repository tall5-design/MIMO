import { Award } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

export function Awards({ dict }: { dict: Dictionary }) {
  return (
    <section className="py-16 md:py-20 bg-[var(--color-paper)] border-y border-[var(--color-ink-100)]">
      <div className="container-x">
        <FadeIn className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
            Recognition
          </p>
          <h3 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.awards.title}
          </h3>
        </FadeIn>
        <Stagger className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          {dict.awards.items.map((a) => (
            <StaggerItem key={a}>
              <div className="flex items-start gap-3 rounded-2xl bg-[var(--color-paper-warm)] ring-1 ring-[var(--color-ink-100)] px-5 py-4 transition-all hover:ring-[var(--color-accent)]">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span className="text-[14px] sm:text-base font-medium text-[var(--color-ink-700)]">
                  {a}
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
