import {
  CalendarClock,
  HandCoins,
  LineChart,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

const REASONS = [
  LineChart,
  HandCoins,
  CalendarClock,
  Network,
  Sparkles,
  ShieldCheck,
];

export function WhyMimo({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).whyMimo;
  return (
    <section id="why-mimo" className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            {copy.chip}
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-normal text-[var(--color-ink-900)]">
            {copy.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
            {copy.intro}
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {copy.reasons.map((r, i) => {
            const Icon = REASONS[i];
            return (
              <StaggerItem key={r.title}>
                <div className="h-full rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-6 md:p-7 transition-colors duration-300 hover:border-[var(--color-ink-900)]">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-ink-900)] text-[var(--color-paper)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] uppercase tracking-normal text-[var(--color-accent-deep)] font-semibold">
                      {r.kicker}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg md:text-xl font-medium tracking-normal text-[var(--color-ink-900)]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                    {r.body}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
