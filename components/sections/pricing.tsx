import { Check } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Flagship tier names per locale (the $8,000 Full Launch package).
const FLAGSHIP_NAMES = ["Full Service", "全案服务"];

export function Pricing({
  dict,
  highlightPackage,
}: {
  dict: Dictionary;
  highlightPackage?: string;
}) {
  const isZh = (dict.nav.work as string) === "案例";
  const locale = isZh ? "zh" : "en";
  const t = (en: string, zh: string) => (isZh ? zh : en);

  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
            {t("Engagement", "合作方式")}
          </p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.pricing.subtitle}
          </h2>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-[var(--color-ink-500)]">
            <span>
              {t(
                "Typical delivery: 2–4 weeks per engagement.",
                "通常 2–4 周交付，按合作方式而定。",
              )}
            </span>
            <span aria-hidden className="text-[var(--color-ink-300)]">
              ·
            </span>
            <span>
              {t(
                "Fees cover scope and labor; third-party hard costs (paid media, talent, shipping) are estimated and approved separately.",
                "服务费包含范围内的人力与产出；第三方硬成本（投放、出镜、物流）单独预估并经你确认。",
              )}
            </span>
            <span aria-hidden className="text-[var(--color-ink-300)]">
              ·
            </span>
            <span>
              {t(
                "Projects start with a 50% deposit, balance on delivery.",
                "项目以 50% 定金启动，余款交付时结清。",
              )}
            </span>
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
          {dict.pricing.tiers.map((tier) => {
            const featured = FLAGSHIP_NAMES.includes(tier.name);
            const isHighlighted =
              !!highlightPackage && highlightPackage === tier.name;
            const ctaLabel = `${tier.cta}: ${tier.name}, ${tier.price}`;
            return (
              <StaggerItem key={tier.name}>
                <div
                  className={cn(
                    "relative h-full rounded-lg p-7 md:p-8 transition-all duration-300 hover:-translate-y-1",
                    featured
                      ? "bg-[var(--color-ink-900)] text-[var(--color-paper)] ring-1 ring-[var(--color-ink-900)] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.35)]"
                      : "bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] hover:ring-[var(--color-ink-300)] hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)]",
                    isHighlighted &&
                      !featured &&
                      "ring-2 ring-[var(--color-accent)]",
                  )}
                >
                  {featured ? (
                    <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-3 py-1 text-[11px] font-semibold uppercase tracking-normal text-[var(--color-ink-900)]">
                      {t("Recommended", "推荐方案")}
                    </span>
                  ) : isHighlighted ? (
                    <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-normal text-[var(--color-accent-deep)]">
                      {t("Selected", "已选择")}
                    </span>
                  ) : null}
                  <h3
                    className={cn(
                      "font-display text-xl font-semibold tracking-normal",
                      featured ? "text-[var(--color-paper)]" : "text-[var(--color-ink-900)]",
                    )}
                  >
                    {tier.name}
                  </h3>
                  <div className="mt-4 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span
                      className={cn(
                        "font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-normal",
                        featured ? "text-[var(--color-paper)]" : "text-[var(--color-ink-900)]",
                      )}
                    >
                      {tier.price}
                    </span>
                    <span
                      className={cn(
                        "min-w-0 break-words text-[12px] sm:text-sm",
                        featured ? "text-[var(--color-ink-200)]" : "text-[var(--color-ink-500)]",
                      )}
                    >
                      {tier.period}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-4 text-[14px] sm:text-[15px] leading-relaxed",
                      featured ? "text-[var(--color-ink-200)]" : "text-[var(--color-ink-500)]",
                    )}
                  >
                    {tier.body}
                  </p>
                  <ul
                    className={cn(
                      "mt-6 space-y-2.5 border-t pt-5",
                      featured ? "border-white/15" : "border-[var(--color-ink-100)]",
                    )}
                  >
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className={cn(
                          "flex items-start gap-2.5 text-[13px] sm:text-sm",
                          featured ? "text-[var(--color-ink-100)]" : "text-[var(--color-ink-700)]",
                        )}
                      >
                        <Check
                          aria-hidden
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`/${locale}/contact?package=${encodeURIComponent(tier.name)}#contact-form`}
                    aria-label={ctaLabel}
                    className={cn(
                      "mt-7 w-full",
                      buttonClasses(featured ? "accent" : "outline", "md"),
                    )}
                  >
                    {tier.cta}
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
