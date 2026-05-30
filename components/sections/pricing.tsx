import { Check } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Pricing({ dict }: { dict: Dictionary }) {
  const isZh = (dict.nav.work as string) === "案例";
  const locale = isZh ? "zh" : "en";
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
            {isZh ? "合作方式" : "Engagement"}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.pricing.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {dict.pricing.subtitle}
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
          {dict.pricing.tiers.map((t) => {
            const featured = "featured" in t && t.featured;
            return (
              <StaggerItem key={t.name}>
                <div
                  className={cn(
                    "relative h-full rounded-lg p-7 md:p-8 transition-all duration-300 hover:-translate-y-1",
                    featured
                      ? "bg-[var(--color-ink-900)] text-[var(--color-paper)] ring-1 ring-[var(--color-ink-900)] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.35)]"
                      : "bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] hover:ring-[var(--color-ink-300)] hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)]",
                  )}
                >
                  {featured ? (
                    <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-3 py-1 text-[11px] font-semibold uppercase tracking-normal text-[var(--color-ink-900)]">
                      {isZh ? "重点方案" : "Most focused"}
                    </span>
                  ) : null}
                  <h3
                    className={cn(
                      "font-display text-xl font-semibold tracking-normal",
                      featured ? "text-[var(--color-paper)]" : "text-[var(--color-ink-900)]",
                    )}
                  >
                    {t.name}
                  </h3>
                  <div className="mt-4 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span
                      className={cn(
                        "font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-normal",
                        featured ? "text-[var(--color-paper)]" : "text-[var(--color-ink-900)]",
                      )}
                    >
                      {t.price}
                    </span>
                    <span
                      className={cn(
                        "min-w-0 break-words text-[12px] sm:text-sm",
                        featured ? "text-[var(--color-ink-200)]" : "text-[var(--color-ink-500)]",
                      )}
                    >
                      {t.period}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-4 text-[14px] sm:text-[15px] leading-relaxed",
                      featured ? "text-[var(--color-ink-200)]" : "text-[var(--color-ink-500)]",
                    )}
                  >
                    {t.body}
                  </p>
                  <ul
                    className={cn(
                      "mt-6 space-y-2.5 border-t pt-5",
                      featured ? "border-white/15" : "border-[var(--color-ink-100)]",
                    )}
                  >
                    {t.features.map((f) => (
                      <li
                        key={f}
                        className={cn(
                          "flex items-start gap-2.5 text-[13px] sm:text-sm",
                          featured ? "text-[var(--color-ink-100)]" : "text-[var(--color-ink-700)]",
                        )}
                      >
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            featured ? "text-[var(--color-accent)]" : "text-[var(--color-accent)]",
                          )}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`/${locale}/contact?package=${encodeURIComponent(t.name)}#contact-form`}
                    className={cn(
                      "mt-7 w-full",
                      buttonClasses(featured ? "primary" : "outline", "md"),
                    )}
                  >
                    {t.cta}
                  </a>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
