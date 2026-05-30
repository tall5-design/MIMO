"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Mail,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { motion } from "@/components/motion";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

type SlideDef = {
  id: string;
  kicker?: string;
  render: () => React.ReactNode;
};

export function Presenter({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  void dict;
  const isZh = locale === "zh";
  const slides = SLIDES(locale);
  const [i, setI] = useState(0);

  const next = useCallback(
    () => setI((p) => Math.min(p + 1, slides.length - 1)),
    [slides.length],
  );
  const prev = useCallback(() => setI((p) => Math.max(p - 1, 0)), []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "Escape") {
        window.location.href = `/${locale}`;
      } else if (e.key === "f" || e.key === "F") {
        const el = document.documentElement;
        if (!document.fullscreenElement) el.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, locale]);

  const slide = slides[i];

  return (
    <div className="presenter-deck fixed inset-0 z-50 bg-[var(--color-paper)] text-[var(--color-ink-900)] flex flex-col">
      <header className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-6 py-4">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]"
        >
          <X className="h-4 w-4" /> {isZh ? "退出演示 (Esc)" : "Exit deck (Esc)"}
        </Link>
        <p className="text-[12px] tabular-nums text-[var(--color-ink-500)]">
          {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </p>
      </header>

      <main className="flex-1 grid place-items-center overflow-y-auto px-4 sm:px-6 md:px-16 py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="w-full max-w-6xl"
          >
            {slide.kicker ? (
              <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
                {slide.kicker}
              </p>
            ) : null}
            {slide.render()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="absolute bottom-0 inset-x-0 z-10 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-1.5">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setI(idx)}
              aria-label={isZh ? `第 ${idx + 1} 页` : `Slide ${idx + 1}`}
              className="hidden h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-[var(--color-ink-50)] md:inline-flex"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  idx === i
                    ? "w-8 bg-[var(--color-accent)]"
                    : "w-1.5 bg-[var(--color-ink-200)]",
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label={isZh ? "上一页" : "Previous"}
            disabled={i === 0}
            className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-ink-200)] text-[var(--color-ink-700)] hover:border-[var(--color-ink-900)] disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={isZh ? "下一页" : "Next"}
            disabled={i === slides.length - 1}
            className="grid h-11 w-11 place-items-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] hover:bg-[var(--color-ink-700)] disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}

function SLIDES(locale: Locale): SlideDef[] {
  const zh = locale === "zh";
  const t = (en: string, cn: string) => (zh ? cn : en);
  const stats = zh
    ? [
        { v: "$8K", l: "全案服务包" },
        { v: "EN + 中文", l: "双语文案与本地化" },
        { v: "4", l: "核心工作流" },
        { v: "1", l: "资深创意团队" },
      ]
    : [
        { v: "$8K", l: "Full-service package" },
        { v: "EN + 中文", l: "Bilingual copy and localization" },
        { v: "4", l: "Core workstreams" },
        { v: "1", l: "Senior creative team" },
      ];
  const examples = [
    { name: "Kickstarter Kit", tag: t("Campaign video + paid social cuts", "Campaign 视频 + 广告短片"), img: "/gator/image10.png" },
    { name: "Page Assets", tag: t("Campaign page visuals + copy", "Campaign 页面视觉 + 文案"), img: "/gator/image11.png" },
    { name: "Bilingual Launch", tag: t("English + Simplified Chinese", "英文 + 简体中文"), img: "/gator/image9.png" },
  ];
  const reasons = zh
    ? [
        "Campaign 方向先于拍摄，避免无效素材",
        "视频、页面素材、captions 和发布建议同一团队交付",
        "简体中文按语气重写，不做直译",
        "8,000 美元全案价格提前讲清楚",
        "不编造数据、评价或奖项",
        "素材按 Kickstarter、网站、广告、社媒和销售场景整理",
      ]
    : [
        "Campaign direction comes before production",
        "Video, page assets, captions, and rollout notes stay with one team",
        "Simplified Chinese is rewritten for native tone",
        "USD $8,000 full-service price is clear upfront",
        "No invented metrics, testimonials, or awards",
        "Assets are packaged for Kickstarter, web, ads, social, and sales use",
      ];
  const steps = zh
    ? [
        { n: "01", title: "目标", body: "产品、支持者、渠道和时间线" },
        { n: "02", title: "方向", body: "Campaign 角度、视觉参考和镜头清单" },
        { n: "03", title: "制作", body: "拍摄视频、图片、细节和使用场景" },
        { n: "04", title: "剪辑", body: "按 Kickstarter、社媒和广告导出" },
        { n: "05", title: "交付", body: "素材库、页面文案、日历与复盘" },
      ]
    : [
        { n: "01", title: "Goal", body: "Product, backers, channels, timeline" },
        { n: "02", title: "Direction", body: "Campaign angle, references, shot list" },
        { n: "03", title: "Production", body: "Video, photos, details, use cases" },
        { n: "04", title: "Editing", body: "Kickstarter, social, and ad exports" },
        { n: "05", title: "Delivery", body: "Library, page copy, calendar, review" },
      ];
  const pricing = zh
    ? [
        { name: "上线诊断", price: "$1,500", body: "产品故事、渠道和下一步优先级。" },
        { name: "上线冲刺", price: "$3,000", body: "短期内提升一组核心上线素材。", hot: true },
        { name: "全案服务", price: "$8,000", body: "策略、制作、剪辑、文案与上线支持。" },
      ]
    : [
        { name: "Launch Audit", price: "$1,500", body: "Product story, channels, and priorities." },
        { name: "Launch Sprint", price: "$3,000", body: "A focused set of sharper launch assets.", hot: true },
        { name: "Full Service", price: "$8,000", body: "Strategy, production, editing, copy, rollout." },
      ];

  return [
    {
      id: "cover",
      render: () => (
        <div className="text-center">
          <p className="text-[12px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
            {t("MIMO · Premium Kickstarter launch partner · Hong Kong", "MIMO · 高质感 Kickstarter 上线制作 · 香港")}
          </p>
          <h1 className="mt-8 font-display text-[54px] sm:text-[68px] md:text-[84px] lg:text-[128px] font-semibold leading-[1] tracking-normal">
            {zh ? (
              <>
                Kickstarter 视频
                <br />
                页面素材
                <br />
                <span className="text-[var(--color-accent)]">与双语文案</span>
              </>
            ) : (
              <>
                Premium
                <br />
                Kickstarter video,
                <br />
                <span className="text-[var(--color-accent)]">page assets, copy.</span>
              </>
            )}
          </h1>
          <p className="mt-10 text-xl md:text-2xl text-[var(--color-ink-500)]">
            {t("For product teams preparing to launch on Kickstarter.", "服务准备上 Kickstarter 的产品团队。")}
          </p>
        </div>
      ),
    },
    {
      id: "scorecard",
      kicker: t("Clear scope", "清晰范围"),
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-normal leading-[1.05]">
            {t("A serious launch needs fewer claims and better assets.", "严肃上线需要更少夸张，更多可用资产。")}
          </h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.l} className="rounded-lg border border-[var(--color-ink-100)] p-7">
                <p className="font-display text-4xl md:text-5xl font-semibold tracking-normal text-[var(--color-accent-deep)]">
                  {s.v}
                </p>
                <p className="mt-2 text-[14px] text-[var(--color-ink-500)]">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "examples",
      kicker: t("What we build", "我们制作什么"),
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-normal">
            {t("Assets that can move across Kickstarter, web, ads, social, and sales.", "能在 Kickstarter、网站、广告、社媒和销售里复用的素材。")}
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {examples.map((w) => (
              <div key={w.name} className="rounded-lg border border-[var(--color-ink-100)] overflow-hidden">
                <div className="relative aspect-[16/10] bg-[var(--color-paper-soft)]">
                  <Image src={w.img} alt={w.name} fill sizes="33vw" className="object-cover" />
                </div>
                <div className="p-5 border-t border-[var(--color-ink-100)]">
                  <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-500)] font-semibold">{w.tag}</p>
                  <p className="mt-1 font-display text-2xl font-semibold">{w.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "why",
      kicker: t("Why MIMO", "为什么选 MIMO"),
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-normal">
            {t("One small team. Clear creative ownership.", "一支小团队，清楚负责创意结果。")}
          </h2>
          <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5 text-lg md:text-xl">
            {reasons.map((r) => (
              <li key={r} className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span className="text-[var(--color-ink-700)]">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "process",
      kicker: t("Process", "流程"),
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-normal">
            {t("From product brief to Kickstarter-ready assets.", "从产品 brief 到 Kickstarter-ready 素材。")}
          </h2>
          <ol className="mt-10 grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((s) => (
              <li key={s.n} className="rounded-lg border border-[var(--color-ink-100)] p-6">
                <p className="font-display text-3xl font-semibold text-[var(--color-ink-200)]">{s.n}</p>
                <p className="mt-3 font-display text-xl font-semibold">{s.title}</p>
                <p className="mt-1 text-[14px] text-[var(--color-ink-500)]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    {
      id: "pricing",
      kicker: t("Pricing", "价格"),
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-normal">
            {t("Simple packages. No vague retainer.", "套餐清楚，不做模糊月费。")}
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {pricing.map((p) => (
              <div
                key={p.name}
                className={cn(
                  "rounded-lg p-7",
                  p.hot ? "bg-[var(--color-ink-900)] text-[var(--color-paper)]" : "border border-[var(--color-ink-100)]",
                )}
              >
                <p className="font-display text-2xl font-semibold">{p.name}</p>
                <p className={cn("mt-3 font-display text-4xl font-semibold", p.hot ? "text-[var(--color-accent)]" : "")}>
                  {p.price}
                </p>
                <p className={cn("mt-4 text-[14px]", p.hot ? "text-[color-mix(in_oklab,var(--color-paper)_75%,transparent)]" : "text-[var(--color-ink-500)]")}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "fit",
      kicker: t("Best fit", "适合项目"),
      render: () => (
        <div className="text-center max-w-4xl mx-auto">
          <Sparkles className="h-12 w-12 text-[var(--color-accent)] mx-auto" />
          <h2 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-normal leading-[1.05]">
            {zh ? (
              <>
                适合准备上线的
                <br />
                产品团队。
              </>
            ) : (
              <>
                Built for product teams
                <br />
                launch on Kickstarter.
              </>
            )}
          </h2>
          <p className="mt-8 text-xl text-[var(--color-ink-500)]">
            {t("Consumer tech, design products, smart home, wearables, and founder-led product campaigns.", "消费科技、设计产品、智能家居、可穿戴和创始人主导的产品 campaign。")}
          </p>
        </div>
      ),
    },
    {
      id: "cta",
      kicker: t("Next step", "下一步"),
      render: () => (
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="font-display text-6xl md:text-8xl font-semibold tracking-normal leading-[1]">
            {zh ? (
              <>
                把 brief
                <br />
                发来。
              </>
            ) : (
              <>
                Send the
                <br />
                brief.
              </>
            )}
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Contact icon={<Mail className="h-5 w-5" />} label={t("Email", "邮箱")} value="hi@mimofb.com" />
            <Contact icon={<MessageCircle className="h-5 w-5" />} label={t("WeChat", "微信")} value="alligator003" />
            <Contact icon={<ArrowRight className="h-5 w-5" />} label={t("Consult", "沟通")} value={t("30 minutes", "30 分钟")} />
          </div>
        </div>
      ),
    },
  ];
}

function Contact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg bg-[var(--color-ink-900)] text-[var(--color-paper)] p-6 flex items-center gap-4">
      <span className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
        {icon}
      </span>
      <div className="text-left min-w-0">
        <p className="text-[11px] uppercase tracking-normal font-semibold text-[color-mix(in_oklab,var(--color-paper)_60%,transparent)]">
          {label}
        </p>
        <p className="font-display text-xl font-semibold break-words">{value}</p>
      </div>
    </div>
  );
}
