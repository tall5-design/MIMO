"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { FadeIn, Stagger, StaggerItem, motion } from "@/components/motion";
import { buttonClasses } from "@/components/ui/button";
import { openCalModal } from "@/components/cal-modal";
import Loader from "@/components/ui/loader-4";
import { cn } from "@/lib/utils";

const HERO_CARDS = [
  {
    title: "Kickstarter Kit",
    tag: { en: "Campaign video", zh: "上线视频" },
    amount: { en: "Page + ads", zh: "页面 + 广告" },
    meta: { en: "video, page, social", zh: "视频、页面、社媒" },
    image: "/gator/image10.png",
  },
  {
    title: "Launch Cuts",
    tag: { en: "Short-form edits", zh: "短视频剪辑" },
    amount: { en: "Pre-launch", zh: "预热" },
    meta: { en: "hooks, ads, updates", zh: "钩子、广告、更新" },
    image: "/gator/image11.png",
  },
  {
    title: "Bilingual Page Copy",
    tag: { en: "Native localization", zh: "自然本地化" },
    amount: { en: "EN + CN", zh: "英 + 中" },
    meta: { en: "page, captions, CTAs", zh: "页面、字幕、号召行动" },
    image: "/gator/image9.png",
  },
];

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const specialization = locale === "zh" ? "重点服务：" : "Built for:";
  const cardLabel = locale === "zh" ? "上线系统" : "Launch system";
  const audience =
    locale === "zh"
      ? "Kickstarter 产品上线"
      : "products launching on Kickstarter";

  return (
    <section className="relative bg-[var(--color-paper)] border-b border-[var(--color-ink-100)] overflow-hidden">
      <DotGrid />
      <Spotlight />
      <Loader className="pointer-events-none absolute right-4 top-6 z-0 opacity-90 sm:right-8 md:right-12 md:top-10 lg:right-16" />
      <Loader className="pointer-events-none absolute bottom-12 left-12 z-0 hidden opacity-90 md:block lg:left-16" />

      <div className="container-x relative pt-10 pb-14 md:pt-20 md:pb-20 lg:pt-20 lg:pb-24">
        <Stagger className="max-w-6xl mx-auto text-center">
          <StaggerItem>
            <span className="chip chip-green">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75 animate-ping-slow" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
              </span>
              {dict.hero.eyebrow}
            </span>
          </StaggerItem>

          <StaggerItem>
            <h1
              className={cn(
                "mt-7 font-display font-semibold text-[var(--color-ink-900)]",
                locale === "zh"
                  ? "text-[34px] sm:text-[44px] md:text-[56px] lg:text-[64px] leading-[1.15] tracking-normal"
                  : "text-[40px] sm:text-5xl md:text-6xl lg:text-[72px] leading-[1.04] tracking-normal",
              )}
            >
              <span>{dict.hero.title} </span>
              <br />
              <UnderlineWord>{dict.hero.titleAccent}</UnderlineWord>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-5 mx-auto max-w-3xl text-[15px] sm:text-base md:text-xl text-[var(--color-ink-500)] leading-relaxed px-4 sm:px-0">
              {dict.hero.subtitle}
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-4 sm:mt-5 text-[12px] sm:text-sm font-medium text-[var(--color-ink-500)] inline-flex flex-wrap items-center justify-center gap-x-1.5 px-4">
              <span className="text-[var(--color-ink-500)]">{specialization}</span>
              {" "}
              <span className="text-[var(--color-accent-deep)] font-semibold">
                {audience}
              </span>
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 md:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 px-4 sm:px-0">
              <button
                type="button"
                onClick={openCalModal}
                className={cn(buttonClasses("accent", "lg"), "shadow-[var(--shadow-green)]")}
              >
                {dict.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#work" className={cn(buttonClasses("outline", "lg"))}>
                {dict.hero.secondaryCta}
              </a>
            </div>
          </StaggerItem>

          <StaggerItem>
            <LiveStatStrip dict={dict} />
          </StaggerItem>
        </Stagger>

        <FadeIn delay={6} className="mt-14 md:mt-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-5xl mx-auto">
            {HERO_CARDS.map((c, i) => (
              <TiltCard key={c.title} delay={i * 0.08}>
                <a
                  href="#work"
                  className="block bg-[var(--color-paper)] border border-[var(--color-ink-100)] rounded-lg overflow-hidden hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-lift)] transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] bg-[var(--color-paper-soft)]">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      priority={i === 0}
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[var(--color-paper)]/95 backdrop-blur px-2.5 py-1 text-[10px] font-semibold uppercase tracking-normal text-[var(--color-ink-700)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                      {cardLabel}
                    </span>
                  </div>
                  <div className="p-4 sm:p-5 border-t border-[var(--color-ink-100)]">
                    <p className="text-[10px] uppercase tracking-normal text-[var(--color-ink-500)] font-semibold">
                      {c.tag[locale]}
                    </p>
                    <p className="mt-1.5 font-display text-lg sm:text-xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                      {c.title}
                    </p>
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <p className="font-display text-2xl sm:text-3xl font-semibold number-display text-[var(--color-ink-900)]">
                        {c.amount[locale]}
                      </p>
                      <p className="text-[11px] text-[var(--color-ink-500)] number-display">
                        {c.meta[locale]}
                      </p>
                    </div>
                  </div>
                </a>
              </TiltCard>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function UnderlineWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10 text-[var(--color-ink-900)]">{children}</span>
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.7, ease: [0.25, 1, 0.5, 1] }}
        style={{ transformOrigin: "left center" }}
        className="absolute inset-x-0 -bottom-0.5 h-[8px] sm:h-[10px] md:h-[14px] lg:h-[18px] bg-[var(--color-accent)] -z-0 rounded-sm"
      />
    </span>
  );
}

function LiveStatStrip({ dict }: { dict: Dictionary }) {
  const items = dict.stats.items;
  return (
    <div className="mt-10 sm:mt-12 inline-flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-4 px-6 py-4 rounded-lg bg-[var(--color-paper-soft)] border border-[var(--color-ink-100)]">
      {items.map((item, index) => (
        <div key={item.label} className="contents">
          {index > 0 ? <Sep /> : null}
          <Stat
            label={item.label}
            prefix={"prefix" in item ? item.prefix : undefined}
            value={item.value}
            suffix={item.suffix}
          />
        </div>
      ))}
    </div>
  );
}

function Stat({
  prefix,
  value,
  suffix,
  label,
}: {
  prefix?: string;
  value: number;
  suffix?: string;
  label: string;
}) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-display text-xl sm:text-2xl font-semibold number-display text-[var(--color-ink-900)]">
        {prefix ?? ""}
        {value}
        {suffix ?? ""}
      </span>
      <span className="text-[11px] sm:text-[12px] uppercase tracking-normal text-[var(--color-ink-500)] font-medium">
        {label}
      </span>
    </div>
  );
}

function Sep() {
  return (
    <span aria-hidden className="hidden sm:inline-block h-4 w-px bg-[var(--color-ink-200)]" />
  );
}

function DotGrid() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10 opacity-[0.55]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, color-mix(in oklab, var(--color-ink-900) 10%, transparent) 1px, transparent 0)",
        backgroundSize: "20px 20px",
        maskImage:
          "radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)",
      }}
    />
  );
}

function Spotlight() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 0%, color-mix(in oklab, var(--color-accent) 12%, transparent), transparent 60%)",
      }}
    />
  );
}

function TiltCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sy = useSpring(ry, { stiffness: 180, damping: 20 });

  function onMove(e: React.MouseEvent) {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  }
  function reset() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15 + delay, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      style={{
        rotateX: sx,
        rotateY: sy,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}
