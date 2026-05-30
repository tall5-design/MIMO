"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Camera, Check, Film, LayoutGrid, Type } from "lucide-react";
import { FadeIn, Stagger, StaggerItem, motion } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";
import { openCalModal } from "@/components/cal-modal";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STAGES = [
  { icon: LayoutGrid },
  { icon: Camera },
  { icon: Film },
  { icon: Type },
];

const SAMPLES = [
  { src: "/gator/image10.png", alt: "CZUR ET Max campaign page" },
  { src: "/gator/image14.png", alt: "CZUR Core campaign page" },
  { src: "/gator/image39.png", alt: "StarryHub projector campaign page" },
  { src: "/gator/image33.png", alt: "Fancy Pro webcam campaign page" },
];

export function DesignSystem({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).designSystem;
  return (
    <section className="py-20 md:py-28 bg-[var(--color-ink-900)] text-[var(--color-paper)] overflow-hidden">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent)] font-medium">
            {copy.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
            {copy.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-200)] text-base md:text-lg">
            {copy.intro}
          </p>
        </FadeIn>

        <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {STAGES.map((s, i) => {
            const stage = copy.stages[i];
            const Icon = s.icon;
            return (
              <StaggerItem key={stage.title}>
                <div className="h-full rounded-lg bg-white/5 ring-1 ring-white/10 p-6 hover:bg-white/[0.08] transition-colors">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--color-accent)] text-[var(--color-ink-900)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-normal">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-200)] leading-relaxed">
                    {stage.body}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <FadeIn className="mt-16 md:mt-20" delay={2}>
          <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-200)] font-semibold">
            {copy.sampleLabel}
          </p>
          <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {SAMPLES.map((s, i) => (
              <motion.a
                key={s.src}
                href={`/${locale}/work`}
                aria-label={
                  locale === "zh"
                    ? `查看案例：${s.alt}`
                    : `View case study: ${s.alt}`
                }
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                whileHover={{ y: -4 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-white/10 bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[var(--color-ink-900)]/0 transition-colors duration-300 group-hover:bg-[var(--color-ink-900)]/40" />
                <span className="absolute bottom-2 left-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-paper)]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-normal text-[var(--color-ink-900)] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
                  {locale === "zh" ? "查看案例" : "View work"}
                  <ArrowUpRight className="h-3 w-3" />
                </span>
                <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-lg pointer-events-none" />
              </motion.a>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

const FLAGSHIP_INCLUDES: { en: string; zh: string }[] = [
  { en: "Campaign strategy and positioning", zh: "上线策略与定位" },
  { en: "Hero campaign video, fully produced", zh: "完整制作的上线主视频" },
  { en: "Designed Kickstarter page assets", zh: "定制 Kickstarter 页面素材" },
  { en: "Short-form social and ad edits", zh: "短视频与广告剪辑" },
  { en: "Bilingual page copy, EN and CN", zh: "中英双语页面文案" },
  { en: "Launch-week rollout support", zh: "上线周推进支持" },
];

export function ServicesCta({ locale }: { locale: Locale }) {
  const t = (en: string, zh: string) => (locale === "zh" ? zh : en);
  return (
    <section
      id="book"
      className="py-20 md:py-28 bg-[var(--color-paper-soft)] border-t border-[var(--color-ink-100)]"
    >
      <div className="container-x">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-[var(--color-ink-900)] text-[var(--color-paper)] ring-1 ring-[var(--color-ink-900)]/10">
          <div className="grid gap-8 p-8 md:grid-cols-2 md:gap-12 md:p-12 lg:p-14">
            <FadeIn>
              <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent)] font-medium">
                {t("Full Launch", "完整上线")}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-[2.75rem] font-semibold leading-tight">
                {t(
                  "One team for the whole launch",
                  "一个团队，负责整场上线",
                )}
              </h2>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-4xl md:text-5xl font-semibold number-display">
                  $8,000
                </span>
                <span className="text-[13px] text-[var(--color-ink-200)]">
                  {t("flagship package", "旗舰套餐")}
                </span>
              </div>
              <p className="mt-4 text-[var(--color-ink-200)] text-base leading-relaxed">
                {t(
                  "Strategy, video, page assets, social, and bilingual copy delivered together so your Kickstarter launches sharp. Smaller scopes start at a $1,500 Launch Audit.",
                  "策略、视频、页面素材、社媒与双语文案一并交付，让你的 Kickstarter 上线干净利落。更小的范围可从 $1,500 的上线审计开始。",
                )}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={openCalModal}
                  className={cn(
                    buttonClasses("accent", "lg"),
                    "shadow-[var(--shadow-green)]",
                  )}
                >
                  {t("Book a call", "预约通话")}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`/${locale}/contact`}
                  className={cn(
                    buttonClasses("outline", "lg"),
                    "bg-transparent text-[var(--color-paper)] ring-white/20 hover:ring-white/60 hover:bg-white/5",
                  )}
                >
                  {t("Contact the team", "联系团队")}
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={2}>
              <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-200)] font-semibold">
                {t("What's included", "套餐内容")}
              </p>
              <ul className="mt-5 space-y-3">
                {FLAGSHIP_INCLUDES.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-start gap-3 text-[15px] text-[var(--color-paper)]"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink-900)]">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span>{t(item.en, item.zh)}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
