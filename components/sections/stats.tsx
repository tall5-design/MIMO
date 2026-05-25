import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Counter, FadeIn, Stagger, StaggerItem } from "@/components/motion";

export function Stats({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative py-20 md:py-28 bg-[var(--color-ink-900)] text-[var(--color-paper)] overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(5,206,120,0.25), transparent 55%), radial-gradient(circle at 80% 70%, rgba(168,85,247,0.22), transparent 55%)",
        }}
      />
      <div className="container-x relative">
        <FadeIn className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)] font-medium">
            Track record
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
            {dict.stats.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-200)] text-base md:text-lg max-w-xl">
            {dict.stats.subtitle}
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {dict.stats.items.map((it) => (
            <StaggerItem key={it.label}>
              <div className="rounded-3xl bg-white/5 backdrop-blur ring-1 ring-white/10 p-6 md:p-8 hover:bg-white/[0.08] transition-colors">
                <div className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
                  <Counter
                    target={it.value}
                    prefix={"prefix" in it ? it.prefix : ""}
                    suffix={it.suffix}
                  />
                </div>
                <div className="mt-3 text-[13px] sm:text-sm text-[var(--color-ink-200)] leading-snug">
                  {it.label}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
