import { Check, Megaphone, Palette, Mic2 } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const ICONS = [Palette, Megaphone, Mic2];
const ACCENTS = [
  { ring: "ring-[var(--color-accent)]/20", glow: "rgba(5,206,120,0.35)", chip: "text-[var(--color-accent-deep)] bg-[var(--color-accent-soft)]" },
  { ring: "ring-sky-500/20", glow: "rgba(14,165,233,0.28)", chip: "text-[var(--color-ink-900)] bg-sky-50" },
  { ring: "ring-amber-500/20", glow: "rgba(245,158,11,0.28)", chip: "text-[var(--color-ink-900)] bg-amber-50" },
];

export function Services({ dict }: { dict: Dictionary }) {
  const isZh = (dict.nav.work as string) === "案例";
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
            {isZh ? "服务" : "Services"}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.services.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {dict.services.subtitle}
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {dict.services.items.map((it, i) => {
            const Icon = ICONS[i % ICONS.length];
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <StaggerItem key={it.title}>
                <div
                  className={`group relative h-full rounded-lg bg-[var(--color-paper)] ring-1 ${accent.ring} p-7 md:p-8 transition-all duration-300 hover:-translate-y-1`}
                  style={{
                    boxShadow: `0 1px 2px rgba(0,0,0,0.03), 0 24px 48px -28px ${accent.glow}`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--color-ink-900)] text-[var(--color-paper)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={`text-[11px] uppercase tracking-normal font-medium px-2.5 py-1 rounded-full ${accent.chip}`}>
                      {it.kicker}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                    {it.title}
                  </h3>
                  <p className="mt-3 text-[14px] sm:text-[15px] text-[var(--color-ink-500)] leading-relaxed">
                    {it.body}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-[var(--color-ink-100)] pt-5">
                    {it.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-[13px] sm:text-sm text-[var(--color-ink-700)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
