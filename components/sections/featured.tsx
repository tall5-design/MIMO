import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import {
  formatMoney,
  formatPct,
  shortMoney,
  slugFor,
  topRaisedCampaigns,
} from "@/lib/campaigns";

const CATEGORY_LABELS: Record<string, { en: string; zh: string }> = {
  Tech: { en: "Tech", zh: "科技" },
  Home: { en: "Home", zh: "家居" },
  EDC: { en: "EDC", zh: "随身装备" },
  Wearable: { en: "Wearable", zh: "穿戴" },
  Photo: { en: "Photo", zh: "影像" },
  Audio: { en: "Audio", zh: "音频" },
  Mobility: { en: "Mobility", zh: "出行" },
};

export function Featured({ dict }: { dict: Dictionary }) {
  const isZh = (dict.nav.work as string) === "作品";
  const locale: Locale = isZh ? "zh" : "en";
  const t = (en: string, zh: string) => (isZh ? zh : en);
  const top = topRaisedCampaigns(4);

  return (
    <section id="work" className="py-20 md:py-28 bg-[var(--color-paper-warm)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
            {t("Recent results", "近期成绩")}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.featured.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {dict.featured.subtitle}
          </p>
        </FadeIn>

        <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {top.map(({ campaign, detail }) => {
            const category =
              CATEGORY_LABELS[campaign.category]?.[locale] ?? campaign.category;
            return (
              <StaggerItem key={campaign.name}>
                <Link
                  href={`/${locale}/work/${slugFor(campaign.name)}`}
                  className="group relative block overflow-hidden rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] shadow-[var(--shadow-soft)] p-7 md:p-9 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] hover:ring-[var(--color-ink-300)]"
                >
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-500)] font-medium">
                        {category}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                        {campaign.name}
                      </h3>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="relative mt-8 md:mt-12 flex items-end justify-between gap-3">
                    <p className="font-display text-4xl md:text-5xl font-semibold tracking-normal number-display text-[var(--color-ink-900)]">
                      <span className="hidden sm:inline">
                        {formatMoney(detail.stats.raised, locale)}
                      </span>
                      <span className="sm:hidden">
                        {shortMoney(detail.stats.raised, locale)}
                      </span>
                    </p>
                    <span className="mb-1 inline-flex items-center rounded-full bg-[var(--color-accent-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--color-accent-deep)] number-display">
                      {formatPct(detail.stats.pctFunded)}{" "}
                      {t("funded", "达成")}
                    </span>
                  </div>
                  <p className="relative mt-1 text-[12px] sm:text-sm text-[var(--color-ink-500)]">
                    {t("Raised on Kickstarter", "Kickstarter 实际筹得")}
                  </p>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
