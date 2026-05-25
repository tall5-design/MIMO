import { Camera, Cpu, Mountain, MonitorSmartphone } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const ICONS = [MonitorSmartphone, Cpu, Camera, Mountain];

export function Categories({ dict }: { dict: Dictionary }) {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
            Specializations
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.categories.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {dict.categories.subtitle}
          </p>
        </FadeIn>

        <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dict.categories.items.map((it, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <StaggerItem key={it.title}>
                <div className="group h-full rounded-3xl border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-6 md:p-7 transition-all duration-300 hover:border-[var(--color-ink-300)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)]">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)] transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-paper)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg md:text-xl font-semibold tracking-tight text-[var(--color-ink-900)]">
                    {it.title}
                  </h3>
                  <p className="mt-2 text-[13px] sm:text-sm text-[var(--color-ink-500)] leading-relaxed">
                    {it.body}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <FadeIn className="mt-14 md:mt-20" delay={2}>
          <div className="rounded-3xl bg-[var(--color-ink-900)] text-[var(--color-paper)] p-7 md:p-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="md:flex-1">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)] font-medium">
                Markets
              </p>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight">
                {dict.markets.title}
              </h3>
              <p className="mt-3 text-[var(--color-ink-200)] text-[14px] sm:text-base max-w-md">
                {dict.markets.subtitle}
              </p>
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 md:flex-1">
              {dict.markets.items.map((m) => (
                <li
                  key={m}
                  className="rounded-2xl bg-white/5 ring-1 ring-white/10 px-4 py-3 text-[13px] sm:text-sm font-medium"
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
