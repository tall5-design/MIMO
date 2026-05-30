"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion, FadeIn } from "@/components/motion";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

type Tier = {
  /** Full package name, matches the heading. */
  name: string;
  /** Exact price label shown on both the row and the detail panel. */
  price: string;
  /** Short scope label (also rendered as the detail-panel chip). */
  scope: string;
  /** Bullet list of what the package covers. */
  features: string[];
};

/**
 * Canonical pricing ladder. Full Launch is the flagship (index 2).
 * Names, prices, scope, and feature bullets are all derived from this
 * single source so a row can never desync from its detail panel.
 */
function getTiers(locale: Locale): Tier[] {
  const isZh = locale === "zh";
  return [
    {
      name: isZh ? "上线审计" : "Launch Audit",
      price: "$1,500",
      scope: isZh ? "审计" : "Audit",
      features: isZh
        ? ["页面与素材诊断", "信息与定位评估", "拍摄方向建议", "优先级清单"]
        : ["Page and asset review", "Message and positioning read", "Shoot direction notes", "Prioritized fix list"],
    },
    {
      name: isZh ? "聚焦冲刺" : "Focused Sprint",
      price: "$3,000",
      scope: isZh ? "冲刺" : "Focused",
      features: isZh
        ? ["短视频成片组", "频道剪辑变体", "字幕与文案选项", "一次聚焦拍摄"]
        : ["Short-form edit set", "Channel-specific cuts", "Caption and copy options", "One focused shoot"],
    },
    {
      name: isZh ? "全流程上线" : "Full Launch",
      price: "$8,000",
      scope: isZh ? "完整" : "Complete",
      features: isZh
        ? ["策略", "制作", "剪辑", "本地化", "上线复盘"]
        : ["Strategy", "Production", "Editing", "Localization", "Rollout review"],
    },
  ];
}

export function PledgeDemo({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).pledgeDemo;
  const isZh = locale === "zh";
  const tiers = getTiers(locale);
  // Default to the flagship Full Launch package.
  const [selected, setSelected] = useState(tiers.length - 1);
  const tier = tiers[selected];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Roving keyboard control across the radio group.
  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % tiers.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + tiers.length) % tiers.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tiers.length - 1;
    else return;
    e.preventDefault();
    setSelected(next);
    tabRefs.current[next]?.focus();
  }

  // Carry full package context (name · price · scope) into the contact deep link.
  const packageQuery = `${tier.name} · ${tier.price} · ${tier.scope}`;

  return (
    <section className="py-20 md:py-28 bg-[var(--color-ink-900)] text-[var(--color-paper)] relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-0 opacity-[0.06] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]"
      />
      <div className="container-x relative">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <Sparkle />
            {copy.chip}
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-normal">
            {copy.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-300)] text-base md:text-lg leading-relaxed max-w-xl">
            {copy.intro}
          </p>
        </FadeIn>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div
            role="radiogroup"
            aria-label={isZh ? "选择上线套餐" : "Select a launch package"}
            className="lg:col-span-7 space-y-3"
          >
            {tiers.map((t, i) => {
              const active = i === selected;
              const flagship = i === tiers.length - 1;
              return (
                <motion.button
                  key={t.name}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelected(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  whileHover={{ y: -2 }}
                  className={cn(
                    "w-full text-left rounded-lg p-5 md:p-6 transition-colors duration-200 cursor-pointer border outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-ink-900)]",
                    active
                      ? "bg-[var(--color-accent)] border-[var(--color-accent)] text-[var(--color-accent-ink)]"
                      : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08] text-[var(--color-paper)]",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={cn("text-[11px] uppercase tracking-normal font-semibold flex items-center gap-2", active ? "text-[var(--color-accent-ink)]/70" : "text-[var(--color-ink-300)]")}>
                        {copy.pledgeLabel} · {t.scope}
                        {flagship ? (
                          <span className={cn("rounded-full px-1.5 py-0.5 text-[9px] tracking-normal", active ? "bg-[var(--color-accent-ink)]/15 text-[var(--color-accent-ink)]" : "bg-[var(--color-accent)]/20 text-[var(--color-accent)]")}>
                            {isZh ? "推荐" : "Flagship"}
                          </span>
                        ) : null}
                      </p>
                      <h3 className={cn("mt-1 font-display text-lg md:text-xl font-semibold", active ? "text-[var(--color-accent-ink)]" : "text-[var(--color-paper)]")}>
                        {t.name}
                      </h3>
                    </div>
                    <p className={cn("font-display text-2xl md:text-3xl font-semibold number-display", active ? "text-[var(--color-accent-ink)]" : "text-[var(--color-paper)]")}>
                      {t.price}
                    </p>
                  </div>
                  <p className={cn("mt-4 text-[13px]", active ? "text-[var(--color-accent-ink)]/75" : "text-[var(--color-ink-300)]")}>
                    {t.features.join(" · ")}
                  </p>
                </motion.button>
              );
            })}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-lg bg-[var(--color-paper)] text-[var(--color-ink-900)] p-7 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                >
                  <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                    {copy.detailLabel}
                  </p>
                  <h4 className="mt-1 font-display text-2xl md:text-3xl font-semibold tracking-normal">
                    {tier.name}
                  </h4>
                  <div className="mt-4 flex items-baseline gap-3">
                    <p className="font-display text-4xl md:text-5xl font-semibold number-display">
                      {tier.price}
                    </p>
                    <p className="ml-auto chip chip-green">
                      {tier.scope}
                    </p>
                  </div>
                  <ul className="mt-6 space-y-2.5 border-t border-[var(--color-ink-100)] pt-5">
                    {tier.features.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[14px] text-[var(--color-ink-700)]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`/${locale}/contact?package=${encodeURIComponent(packageQuery)}#contact-form`}
                    className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-6 min-h-12 text-[14px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
                  >
                    {copy.button}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <p className="mt-3 text-[11px] text-[var(--color-ink-500)] text-center">
                    {copy.note}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Sparkle() {
  return (
    <span className="relative inline-flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75 animate-ping-slow" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
    </span>
  );
}
