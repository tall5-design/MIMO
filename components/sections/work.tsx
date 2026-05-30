"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import {
  campaignDetail,
  campaignTagline,
  CAMPAIGNS,
  CATEGORY_FILTERS,
  formatBackers,
  formatPct,
  shortMoney,
  slugFor,
} from "@/lib/campaigns";
import { FadeIn, motion } from "@/components/motion";
import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { getSiteCopy } from "@/lib/i18n/site-copy";
import { openCalModal } from "@/components/cal-modal";

const CATEGORY_LABELS: Record<Locale, Record<string, string>> = {
  en: {
    All: "All",
    Tech: "Tech",
    Home: "Home",
    EDC: "EDC",
    Wearable: "Wearable",
    Photo: "Photo",
    Audio: "Audio",
    Mobility: "Mobility",
  },
  zh: {
    All: "全部",
    Tech: "科技",
    Home: "家居",
    EDC: "EDC",
    Wearable: "可穿戴",
    Photo: "影像",
    Audio: "音频",
    Mobility: "出行",
  },
};

export function Work({ dict }: { dict: Dictionary }) {
  const routeParams = useParams<{ locale?: string }>();
  const locale = (routeParams?.locale ?? "en") as Locale;
  const copy = getSiteCopy(locale);
  const [filter, setFilter] = useState<(typeof CATEGORY_FILTERS)[number]>("All");
  const [visible, setVisible] = useState(12);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? CAMPAIGNS
        : CAMPAIGNS.filter((c) => c.category === filter),
    [filter],
  );

  const shown = filtered.slice(0, visible);
  const hasMore = filtered.length > visible;

  return (
    <section id="work" className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
            {copy.common.campaigns}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            {dict.work.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {dict.work.subtitle}
          </p>
        </FadeIn>

        <FadeIn className="mt-8 md:mt-10" delay={1}>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((f) => {
              const active = f === filter;
              const count =
                f === "All"
                  ? CAMPAIGNS.length
                  : CAMPAIGNS.filter((c) => c.category === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setFilter(f);
                    setVisible(12);
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200",
                    active
                      ? "bg-[var(--color-ink-900)] text-[var(--color-paper)] shadow-[0_4px_12px_-4px_rgba(0,0,0,0.3)]"
                      : "bg-[var(--color-ink-50)] text-[var(--color-ink-700)] hover:bg-[var(--color-ink-100)]",
                  )}
                >
                  {CATEGORY_LABELS[locale][f]}
                  <span
                    className={cn(
                      "tabular-nums text-[11px] font-semibold px-1.5 py-0.5 rounded-full",
                      active
                        ? "bg-white/15 text-[var(--color-paper)]"
                        : "bg-[var(--color-paper)] text-[var(--color-ink-500)]",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeIn>

        <motion.div
          layout
          className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((c, i) => {
              const detail = campaignDetail(c.name);
              const raisedShort = detail
                ? shortMoney(detail.stats.raised, locale)
                : null;
              return (
                <motion.a
                  key={c.name}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(i * 0.04, 0.4),
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  href={`/${locale}/work/${slugFor(c.name)}`}
                  className="group block overflow-hidden rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.18)] hover:ring-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-paper)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-ink-50)]">
                    <Image
                      src={c.image}
                      alt={
                        locale === "zh"
                          ? `${c.name} Kickstarter 众筹项目`
                          : `${c.name} Kickstarter campaign`
                      }
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[10px] font-semibold uppercase tracking-normal text-[var(--color-ink-700)]">
                      {CATEGORY_LABELS[locale][c.category]}
                    </span>
                    {raisedShort ? (
                      <span
                        className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)] px-2.5 py-1 text-[10px] font-semibold tabular-nums text-[var(--color-accent-ink)] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.25)]"
                        aria-label={
                          locale === "zh"
                            ? `在 Kickstarter 筹得 ${raisedShort}`
                            : `Raised ${raisedShort} on Kickstarter`
                        }
                      >
                        {raisedShort}
                      </span>
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                  <div className="p-5 md:p-6 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg md:text-xl font-semibold tracking-normal text-[var(--color-ink-900)] truncate">
                        {c.name}
                      </h3>
                      <p className="mt-1 text-[13px] sm:text-sm text-[var(--color-ink-500)] line-clamp-2">
                        {campaignTagline(c, locale)}
                      </p>
                      {detail ? (
                        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium tabular-nums text-[var(--color-ink-500)]">
                          <span className="text-[var(--color-accent-hover)]">
                            {locale === "zh"
                              ? `达成 ${formatPct(detail.stats.pctFunded)}`
                              : `${formatPct(detail.stats.pctFunded)} funded`}
                          </span>
                          {typeof detail.stats.backers === "number" ? (
                            <span>
                              {locale === "zh"
                                ? `${formatBackers(detail.stats.backers)} 位支持者`
                                : `${formatBackers(detail.stats.backers)} backers`}
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-ink-50)] text-[var(--color-ink-700)] transition-all duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-accent-ink)]">
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {hasMore ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + 12)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-200)] px-6 py-3 text-[14px] font-medium text-[var(--color-ink-900)] hover:ring-[var(--color-ink-900)] hover:-translate-y-0.5 transition-all"
            >
              {copy.common.loadMore}
              <span className="text-[12px] text-[var(--color-ink-500)] tabular-nums">
                {visible} / {filtered.length}
              </span>
            </button>
          </div>
        ) : null}

        <FadeIn className="mt-10 text-center" delay={2}>
          <p className="text-[13px] text-[var(--color-ink-500)]">
            {locale === "zh"
              ? `当前显示 ${shown.length} / ${CAMPAIGNS.length} 个公开项目参考。${dict.work.viewLabel}。`
              : `Showing ${shown.length} of ${CAMPAIGNS.length} public project references. ${dict.work.viewLabel}.`}
          </p>
        </FadeIn>

        <FadeIn className="mt-12 md:mt-16" delay={2}>
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-[var(--color-paper-soft)] ring-1 ring-[var(--color-ink-100)] px-6 py-10 text-center sm:px-10">
            <p className="font-display text-xl md:text-2xl font-semibold text-[var(--color-ink-900)]">
              {locale === "zh"
                ? "想让你的产品成为下一个上线案例？"
                : "Want your product to be the next launch here?"}
            </p>
            <p className="max-w-md text-[14px] text-[var(--color-ink-500)]">
              {locale === "zh"
                ? "聊聊你的时间线，我们一起规划上线节奏。"
                : "Tell us your timeline and we will map the launch with you."}
            </p>
            <button
              type="button"
              onClick={openCalModal}
              className="mt-1 inline-flex items-center gap-2 rounded-full bg-[var(--color-ink-900)] px-6 py-3 text-[14px] font-medium text-[var(--color-paper)] shadow-[0_4px_12px_-4px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-paper-soft)]"
            >
              {locale === "zh" ? "规划你的上线" : "Plan your launch"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
