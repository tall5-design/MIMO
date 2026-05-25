import { ClipboardList, Microscope, Target, Users } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

const STEPS = [
  { n: "R1", icon: Microscope },
  { n: "R2", icon: Users },
  { n: "R3", icon: Target },
  { n: "R4", icon: ClipboardList },
];

export function Research({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).research;
  return (
    <section className="py-20 md:py-28">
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

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {STEPS.map((s, i) => {
            const step = copy.steps[i];
            const Icon = s.icon;
            return (
              <StaggerItem key={s.n}>
                <div className="h-full rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl md:text-4xl font-semibold text-[var(--color-ink-100)] leading-none">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl md:text-2xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[14px] sm:text-[15px] text-[var(--color-ink-500)] leading-relaxed">
                    {step.body}
                  </p>
                  <div className="mt-5 pt-5 border-t border-[var(--color-ink-100)]">
                    <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-400)] font-semibold">
                      {copy.deliverablesLabel}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {step.deliverables.map((d) => (
                        <li
                          key={d}
                          className="inline-flex items-center rounded-full bg-[var(--color-ink-50)] px-2.5 py-1 text-[12px] font-medium text-[var(--color-ink-700)]"
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
