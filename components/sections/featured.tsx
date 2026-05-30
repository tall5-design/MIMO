import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

export function Featured({ dict }: { dict: Dictionary }) {
  const isZh = (dict.nav.work as string) === "作品";
  return (
    <section id="work" className="py-20 md:py-28 bg-[var(--color-paper-warm)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
            {isZh ? "核心服务" : "Signature scopes"}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.featured.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {dict.featured.subtitle}
          </p>
        </FadeIn>

        <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {dict.featured.items.map((it) => (
            <StaggerItem key={it.name}>
              <a
                href={it.url}
                className="group relative block overflow-hidden rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] shadow-[var(--shadow-soft)] p-7 md:p-9 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] hover:ring-[var(--color-ink-300)]"
              >
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-500)] font-medium">
                      {it.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                      {it.name}
                    </h3>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="relative mt-8 md:mt-12 font-display text-4xl md:text-5xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                  {it.amount}
                </p>
                <p className="relative mt-1 text-[12px] sm:text-sm text-[var(--color-ink-500)]">
                  {isZh ? "按项目范围确认交付" : "Scoped before production"}
                </p>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
