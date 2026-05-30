import { TrendingUp } from "lucide-react";
import { FadeIn } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { totalRaisedUsd } from "@/lib/campaigns";

// Real track record. The campaign-count and ad-spend figures are MIMO's own
// stated credentials (mimofb.com); the raised total is computed from the public
// Kickstarter figures already in lib/campaigns.ts. No invented numbers.
export function TrackRecord({ locale }: { locale: Locale }) {
  const t = (en: string, zh: string) => (locale === "zh" ? zh : en);
  const total = totalRaisedUsd();
  const raisedShort =
    total >= 1_000_000 ? `$${Math.floor(total / 1_000_000)}M+` : `$${Math.round(total / 1_000)}K+`;

  const stats = [
    { v: "100+", l: t("Kickstarter campaigns operated", "众筹项目操盘经验") },
    { v: t("$10M+", "超千万美金"), l: t("in Meta & Google ad spend", "Meta 与 Google 广告投放") },
    { v: raisedShort, l: t("raised across public references", "公开案例累计筹得") },
  ];

  return (
    <section className="border-y border-[var(--color-ink-100)] bg-[var(--color-paper-soft)]">
      <div className="container-x py-12 md:py-16">
        <FadeIn className="max-w-3xl">
          <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
            <TrendingUp className="h-3.5 w-3.5" />
            {t("Track record", "实战战绩")}
          </p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-normal text-[var(--color-ink-900)] leading-snug">
            {t(
              "A team that has run launches and bought the ads behind them.",
              "既懂众筹打法，也亲手投过广告的团队。",
            )}
          </h2>
        </FadeIn>

        <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <FadeIn
              key={s.l}
              delay={i + 1}
              className="rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-6"
            >
              <p className="font-display text-4xl md:text-5xl font-semibold tracking-normal tabular-nums text-[var(--color-accent-deep)]">
                {s.v}
              </p>
              <p className="mt-2 text-[14px] text-[var(--color-ink-500)]">{s.l}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
