import {
  Building2,
  Factory,
  MicVocal,
  Newspaper,
  Plug,
  Radio,
  Truck,
  UserCheck,
} from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

const POOLS = [
  UserCheck,
  Newspaper,
  MicVocal,
  Radio,
  Factory,
  Truck,
  Plug,
  Building2,
];

export function Network({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).network;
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

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {copy.pools.map(([title, metric, body], i) => {
            const Icon = POOLS[i];
            return (
              <StaggerItem key={title}>
                <div className="group h-full rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)] hover:ring-[var(--color-accent)]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--color-ink-50)] text-[var(--color-ink-700)] group-hover:bg-[var(--color-accent)] group-hover:text-white transition-colors">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] bg-[var(--color-accent-soft)] px-2 py-1 rounded-full">
                      {metric}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-normal text-[var(--color-ink-900)]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] sm:text-sm text-[var(--color-ink-500)] leading-relaxed">
                    {body}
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
