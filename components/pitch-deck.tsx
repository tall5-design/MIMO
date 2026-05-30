"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Film,
  HelpCircle,
  Keyboard,
  Layers,
  Link2,
  Mail,
  Maximize2,
  MessageCircle,
  Minimize2,
  PenLine,
  Play,
  RotateCw,
  StickyNote,
  Target,
  Timer,
  Users,
  X,
} from "lucide-react";
import { motion } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { CAMPAIGNS } from "@/lib/campaigns";
import { cn } from "@/lib/utils";

type Slide = {
  id: string;
  kicker?: string;
  dark?: boolean;
  render: (ctx: PitchCtx) => React.ReactNode;
  notes?: { en: string; zh: string };
};

type PitchCtx = {
  locale: Locale;
  isZh: boolean;
  t: (en: string, zh: string) => string;
  prospect: { company: string; product: string; contact: string };
};

export function PitchDeck({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const t = (en: string, zh: string) => (isZh ? zh : en);
  const search = useSearchParams();
  const prospect = {
    company: search?.get("for") ?? "",
    product: search?.get("product") ?? "",
    contact: search?.get("contact") ?? "",
  };
  const ctx: PitchCtx = { locale, isZh, t, prospect };

  const slides = useMemo(() => SLIDES, []);
  const slideParam = search?.get("slide") ?? "";
  const initialIndex = useMemo(() => {
    if (!slideParam) {
      if (typeof window !== "undefined" && window.location.hash) {
        const id = window.location.hash.slice(1);
        const idx = slides.findIndex((s) => s.id === id);
        if (idx >= 0) return idx;
      }
      return 0;
    }
    const idx = slides.findIndex((s) => s.id === slideParam);
    return idx >= 0 ? idx : 0;
  }, [slideParam, slides]);
  const [i, setI] = useState(initialIndex);
  const [fs, setFs] = useState(false);
  const showNotes = (search?.get("notes") ?? "") === "1";
  const printMode = (search?.get("print") ?? "") === "1";
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [help, setHelp] = useState(false);
  const [copied, setCopied] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  async function copyShareLink() {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  }

  const next = useCallback(
    () => setI((p) => Math.min(p + 1, slides.length - 1)),
    [slides.length],
  );
  const prev = useCallback(() => setI((p) => Math.max(p - 1, 0)), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const id = slides[i]?.id;
    if (!id) return;
    const url = new URL(window.location.href);
    url.hash = id;
    window.history.replaceState(null, "", url.toString());
  }, [i, slides]);

  useEffect(() => {
    function onHash() {
      const id = window.location.hash.slice(1);
      const idx = slides.findIndex((s) => s.id === id);
      if (idx >= 0) setI(idx);
    }
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [slides]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        setI(0);
      } else if (e.key === "End") {
        setI(slides.length - 1);
      } else if (e.key === "Escape") {
        if (help) {
          setHelp(false);
          return;
        }
        if (document.fullscreenElement) {
          document.exitFullscreen?.();
          return;
        }
        window.location.href = `/${locale}`;
      } else if (e.key === "f" || e.key === "F") {
        toggleFs();
      } else if (e.key === "t" || e.key === "T") {
        setRunning((p) => !p);
      } else if (e.key === "r" || e.key === "R") {
        setElapsed(0);
        setRunning(false);
      } else if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        setHelp((p) => !p);
      } else if (e.key === "c" || e.key === "C") {
        copyShareLink();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, slides.length, locale, help]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setElapsed((p) => p + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    function onFs() {
      setFs(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  function toggleFs() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  }

  const slide = slides[i];
  const dark = slide.dark ?? false;

  if (printMode) {
    return (
      <div className="pitch-print bg-[var(--color-paper)] text-[var(--color-ink-900)]">
        {slides.map((s, idx) => (
          <section
            key={s.id}
            className={cn(
              "pitch-print-slide px-10 py-16 min-h-screen flex flex-col justify-center",
              s.dark ? "bg-[var(--color-ink-900)] text-[var(--color-paper)]" : "bg-[var(--color-paper)]",
            )}
            style={{ pageBreakAfter: idx === slides.length - 1 ? "auto" : "always", breakAfter: idx === slides.length - 1 ? "auto" : "page" }}
          >
            <p
              className={cn(
                "text-[10px] uppercase tracking-normal font-semibold mb-2",
                s.dark ? "text-[var(--color-accent)]" : "text-[var(--color-accent-deep)]",
              )}
            >
              {String(idx + 1).padStart(2, "0")} {s.kicker ? `· ${s.kicker}` : ""}
            </p>
            <div className="w-full max-w-6xl mx-auto">{s.render(ctx)}</div>
            {s.notes ? (
              <p
                className={cn(
                  "mt-10 text-[12px] italic max-w-3xl mx-auto",
                  s.dark ? "text-[var(--color-ink-300)]" : "text-[var(--color-ink-500)]",
                )}
              >
                {t("Notes: ", "备注：")}
                {isZh ? s.notes.zh : s.notes.en}
              </p>
            ) : null}
          </section>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "presenter-deck fixed inset-0 z-50 flex flex-col transition-colors duration-300",
        dark
          ? "bg-[var(--color-ink-900)] text-[var(--color-paper)]"
          : "bg-[var(--color-paper)] text-[var(--color-ink-900)]",
      )}
    >
      <header className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-6 py-4">
        <Link
          href={`/${locale}`}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-normal font-semibold transition-colors",
            dark
              ? "text-[var(--color-ink-500)] hover:text-[var(--color-paper)]"
              : "text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]",
          )}
        >
          <X className="h-4 w-4" /> {t("Exit (Esc)", "退出 (Esc)")}
        </Link>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((p) => !p)}
            onDoubleClick={() => {
              setElapsed(0);
              setRunning(false);
            }}
            aria-label={t("Toggle timer (T) · double-click reset", "切换计时（T）· 双击重置")}
            title={t("T: toggle · R: reset", "T: 切换 · R: 重置")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 h-9 text-[12px] tabular-nums font-semibold transition-colors",
              running
                ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                : dark
                  ? "bg-white/10 text-[var(--color-paper)] hover:bg-white/20"
                  : "bg-[var(--color-ink-50)] text-[var(--color-ink-700)] hover:bg-[var(--color-ink-100)]",
            )}
          >
            {elapsed === 0 && !running ? <Timer className="h-3.5 w-3.5" /> : null}
            {formatElapsed(elapsed)}
            {elapsed > 0 ? (
              <RotateCw
                className="h-3 w-3 opacity-60"
                onClick={(e) => {
                  e.stopPropagation();
                  setElapsed(0);
                  setRunning(false);
                }}
              />
            ) : null}
          </button>
          <p className={cn("text-[12px] tabular-nums", dark ? "text-[var(--color-ink-300)]" : "text-[var(--color-ink-500)]")}>
            {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </p>
          <button
            type="button"
            onClick={copyShareLink}
            aria-label={t("Copy share link (C)", "复制分享链接 (C)")}
            title={t("Copy share link", "复制分享链接")}
            className={cn(
              "grid h-9 w-9 place-items-center rounded-full transition-colors",
              copied
                ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                : dark
                  ? "text-[var(--color-ink-300)] hover:bg-white/10"
                  : "text-[var(--color-ink-500)] hover:bg-[var(--color-ink-50)]",
            )}
          >
            {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setHelp((p) => !p)}
            aria-label={t("Keyboard shortcuts (?)", "键盘快捷键 (?)")}
            title={t("Shortcuts", "快捷键")}
            className={cn(
              "grid h-9 w-9 place-items-center rounded-full transition-colors",
              dark
                ? "text-[var(--color-ink-300)] hover:bg-white/10"
                : "text-[var(--color-ink-500)] hover:bg-[var(--color-ink-50)]",
            )}
          >
            <HelpCircle className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={toggleFs}
            aria-label={fs ? t("Exit fullscreen", "退出全屏") : t("Fullscreen", "全屏")}
            className={cn(
              "grid h-9 w-9 place-items-center rounded-full transition-colors",
              dark
                ? "text-[var(--color-ink-300)] hover:bg-white/10"
                : "text-[var(--color-ink-500)] hover:bg-[var(--color-ink-50)]",
            )}
          >
            {fs ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {help ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("Keyboard shortcuts", "键盘快捷键")}
          className="absolute inset-0 z-30 grid place-items-center bg-black/60 backdrop-blur-sm p-6"
          onClick={() => setHelp(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[var(--color-paper)] text-[var(--color-ink-900)] rounded-xl shadow-2xl border border-[var(--color-ink-100)] max-w-md w-full p-7"
          >
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] inline-flex items-center gap-1.5">
                <Keyboard className="h-3.5 w-3.5" />
                {t("Shortcuts", "快捷键")}
              </p>
              <button
                type="button"
                onClick={() => setHelp(false)}
                aria-label={t("Close", "关闭")}
                className="grid h-9 w-9 place-items-center rounded-full text-[var(--color-ink-500)] hover:bg-[var(--color-ink-50)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              {[
                ["→ / Space / PageDown", t("Next slide", "下一页")],
                ["← / PageUp", t("Previous slide", "上一页")],
                ["Home / End", t("Jump to first / last", "跳到首页 / 末页")],
                ["F", t("Toggle fullscreen", "切换全屏")],
                ["T", t("Start / pause timer", "启动 / 暂停计时")],
                ["R", t("Reset timer", "重置计时")],
                ["C", t("Copy share link", "复制分享链接")],
                ["?", t("Toggle this help", "切换此帮助")],
                ["Esc", t("Close help / exit deck", "关闭帮助 / 退出演示")],
              ].map(([k, l]) => (
                <li key={k} className="flex items-center justify-between gap-3">
                  <kbd className="font-mono text-[11px] bg-[var(--color-ink-50)] border border-[var(--color-ink-100)] rounded px-2 py-0.5 text-[var(--color-ink-700)]">
                    {k}
                  </kbd>
                  <span className="text-[var(--color-ink-500)]">{l}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 pt-4 border-t border-[var(--color-ink-100)] text-[11px] text-[var(--color-ink-500)] inline-flex items-center gap-1.5">
              <Copy className="h-3 w-3" />
              {t("On touch devices: swipe left/right to navigate.", "触摸设备：左右滑动切换。")}
            </p>
          </div>
        </div>
      ) : null}

      <main
        className="flex-1 grid place-items-center overflow-y-auto px-4 sm:px-6 md:px-16 py-20 touch-pan-y"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
          touchStartY.current = e.touches[0]?.clientY ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current == null || touchStartY.current == null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
          const dx = endX - touchStartX.current;
          const dy = endY - touchStartY.current;
          touchStartX.current = null;
          touchStartY.current = null;
          if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
          if (dx < 0) next();
          else prev();
        }}
      >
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
              <p
                className={cn(
                  "text-[11px] uppercase tracking-normal font-semibold mb-6",
                  dark ? "text-[var(--color-accent)]" : "text-[var(--color-accent-deep)]",
                )}
              >
                {slide.kicker}
              </p>
            ) : null}
            {slide.render(ctx)}
          </motion.div>
        </AnimatePresence>
      </main>

      {showNotes && slide.notes ? (
        <aside
          aria-label={t("Speaker notes", "演讲备注")}
          className={cn(
            "absolute right-4 bottom-20 z-20 max-w-sm rounded-lg shadow-lg border p-4",
            dark
              ? "bg-[var(--color-ink-800)] border-white/10 text-[var(--color-paper)]"
              : "bg-[var(--color-paper)] border-[var(--color-ink-100)] text-[var(--color-ink-900)]",
          )}
        >
          <p
            className={cn(
              "text-[10px] uppercase tracking-normal font-semibold mb-2 inline-flex items-center gap-1.5",
              dark ? "text-[var(--color-accent)]" : "text-[var(--color-accent-deep)]",
            )}
          >
            <StickyNote className="h-3 w-3" />
            {t("Speaker notes", "演讲备注")}
          </p>
          <p className={cn("text-[13px] leading-relaxed", dark ? "text-[var(--color-paper)]/85" : "text-[var(--color-ink-700)]")}>
            {isZh ? slide.notes.zh : slide.notes.en}
          </p>
        </aside>
      ) : null}

      <footer className="absolute bottom-0 inset-x-0 z-10 flex items-center justify-between px-6 py-4">
        <div className="hidden md:flex items-center gap-1.5 max-w-[60%] flex-wrap">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setI(idx)}
              aria-label={t(`Slide ${idx + 1}`, `第 ${idx + 1} 页`)}
              className="inline-flex h-11 w-7 items-center justify-center rounded-full transition-colors"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  idx === i
                    ? "w-8 bg-[var(--color-accent)]"
                    : dark
                      ? "w-1.5 bg-white/20"
                      : "w-1.5 bg-[var(--color-ink-200)]",
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={prev}
            aria-label={t("Previous", "上一页")}
            disabled={i === 0}
            className={cn(
              "grid h-11 w-11 place-items-center rounded-full border disabled:opacity-40 transition-colors",
              dark
                ? "border-white/20 text-[var(--color-paper)] hover:border-white"
                : "border-[var(--color-ink-200)] text-[var(--color-ink-700)] hover:border-[var(--color-ink-900)]",
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={t("Next", "下一页")}
            disabled={i === slides.length - 1}
            className="grid h-11 w-11 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] disabled:opacity-40 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}

function formatElapsed(s: number): string {
  const m = Math.floor(s / 60);
  const ss = (s % 60).toString().padStart(2, "0");
  return `${m}:${ss}`;
}

const SLIDES: Slide[] = [
  // 01 · Cover
  {
    id: "cover",
    dark: true,
    notes: {
      en: "Open with the prospect's name. State why you are here in one sentence. Then move on — don't read the slide. Set a 30-minute frame for the conversation.",
      zh: "用客户名字开场。一句话说明目的。不要照念标题。把对话框定在 30 分钟内。",
    },
    render: ({ t, prospect }) => (
      <div className="text-center">
        <p className="text-[12px] uppercase tracking-[0.2em] font-semibold text-[var(--color-accent)]">
          {t(
            "MIMO · Premium Kickstarter Launch Studio · Hong Kong",
            "MIMO · 高质感 Kickstarter 上线制作 · 香港",
          )}
        </p>
        {prospect.contact || prospect.company ? (
          <p className="mt-10 text-lg md:text-2xl text-[var(--color-ink-300)]">
            {t("Prepared for", "为")}{" "}
            <span className="text-[var(--color-paper)] font-semibold">
              {prospect.contact || prospect.company}
              {prospect.contact && prospect.company ? ` · ${prospect.company}` : ""}
            </span>
          </p>
        ) : null}
        <h1 className="mt-8 font-display text-[44px] sm:text-[60px] md:text-[88px] lg:text-[112px] font-semibold leading-[1.02] tracking-normal text-[var(--color-paper)]">
          {prospect.product ? (
            <>
              {t("How we take", "我们如何把")}
              <br />
              <span className="text-[var(--color-accent)]">{prospect.product}</span>
              <br />
              {t("to Kickstarter.", "带上 Kickstarter。")}
            </>
          ) : (
            <>
              {t("Premium", "高质感")}
              <br />
              {t("Kickstarter", "Kickstarter")}
              <br />
              <span className="text-[var(--color-accent)]">{t("launches.", "上线制作。")}</span>
            </>
          )}
        </h1>
        <p className="mt-10 text-base md:text-xl text-[var(--color-ink-300)] max-w-2xl mx-auto">
          {t(
            "Strategy, video, page assets, ads, and bilingual copy — under one team.",
            "策略、视频、页面素材、广告与双语文案 — 一支团队完成。",
          )}
        </p>
      </div>
    ),
  },

  // 02 · The stake
  {
    id: "stake",
    kicker: undefined,
    notes: {
      en: "Hammer the 48-hour window. Most failed campaigns fail in day one. Premium video correlates with 3× pledges across our category. Don't oversell — ask if they have seen this play out themselves.",
      zh: "强调 48 小时窗口。大多数失败的项目败在第一天。优质视频和 3 倍支持高度相关。不要夸大，反问对方是否亲眼见过这种情况。",
    },
    render: ({ t, prospect }) => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
            {t("Why this matters", "为什么重要")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.06]">
            {t(
              "The first 48 hours decide the campaign.",
              "上线前 48 小时决定结果。")}
          </h2>
          <p className="mt-6 text-lg md:text-xl text-[var(--color-ink-500)] leading-relaxed">
            {t(
              "Backers judge fast. Polished video, a credible page, and tight ad creative pull early pledges — which trigger Kickstarter's ranking algorithm and earn organic reach.",
              "支持者判断很快。一支精致视频、一个可信页面与紧凑的广告素材，会带来早期支持 — 触发 Kickstarter 排名算法，赢得自然流量。",
            )}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { v: t("3×", "3×"), l: t("Pledges with premium video", "优质视频带来的支持倍数") },
            { v: t("48h", "48 小时"), l: t("Window to hit Popular", "进入 Popular 的窗口") },
            { v: t("70%", "70%"), l: t("Backers watch the video", "支持者会看视频") },
            { v: t("$8K", "$8K"), l: t("MIMO full launch", "MIMO 全案上线") },
          ].map((s) => (
            <div key={s.l} className="rounded-lg border border-[var(--color-ink-100)] p-6 bg-[var(--color-paper-soft)]">
              <p className="font-display text-4xl md:text-5xl font-semibold tracking-normal text-[var(--color-accent-deep)]">
                {s.v}
              </p>
              <p className="mt-2 text-[13px] text-[var(--color-ink-500)]">{s.l}</p>
            </div>
          ))}
        </div>
        {prospect.product ? (
          <p className="md:col-span-2 mt-6 text-[14px] text-[var(--color-ink-500)] italic">
            {t(`For ${prospect.product}, this means one shot to set the tone.`, `对 ${prospect.product} 来说，这意味着只有一次定调机会。`)}
          </p>
        ) : null}
      </div>
    ),
  },

  // 03 · Four pillars
  {
    id: "pillars",
    kicker: undefined,
    notes: {
      en: "Quick map. Don't drill in yet — you have a slide per pillar. 30 seconds total. If they ask about one specifically, jump to its slide via the dots.",
      zh: "快速概览。不要展开 — 每个模块有独立页面。30 秒讲完。客户问起就用下方圆点跳到对应页。",
    },
    render: ({ t }) => (
      <div>
        <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
          {t("What we make", "我们交付")}
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05]">
          {t("Four pillars. One coordinated launch.", "四大模块。一次协同上线。")}
        </h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: <Layers className="h-6 w-6" />,
              title: t("Design", "设计"),
              body: t("Page architecture, visual system, photo selects.", "页面架构、视觉系统、图片选择。"),
            },
            {
              icon: <Film className="h-6 w-6" />,
              title: t("Video", "视频"),
              body: t("Campaign film, founder cuts, social variants.", "主视频、创始人剪辑、社媒变体。"),
            },
            {
              icon: <PenLine className="h-6 w-6" />,
              title: t("Page & Copy", "页面与文案"),
              body: t("Bilingual EN + 中文 page, captions, CTAs.", "中英文页面、字幕与号召行动。"),
            },
            {
              icon: <Target className="h-6 w-6" />,
              title: t("Ads & Rollout", "广告与上线"),
              body: t("Hook matrix, paid variants, launch calendar.", "钩子矩阵、付费变体、上线日历。"),
            },
          ].map((p) => (
            <div key={p.title} className="rounded-lg border border-[var(--color-ink-100)] p-6 bg-[var(--color-paper)] hover:border-[var(--color-accent)] transition-colors">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                {p.icon}
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-normal">{p.title}</h3>
              <p className="mt-2 text-[14px] text-[var(--color-ink-500)] leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // 04 · System
  {
    id: "system",
    kicker: undefined,
    notes: {
      en: "Walk through 1→6. Emphasize: positioning before shooting. Reusing footage across channels — not re-shooting. End with the 2–4 week timeline so they know pace.",
      zh: "从 1 走到 6。强调：先定位，再拍摄。一次拍摄复用于多渠道，不补拍。结尾点出 2–4 周节奏。",
    },
    render: ({ t }) => {
      const steps = [
        { n: "01", title: t("Position", "定位"), body: t("Audience, offer, channels, message angle.", "受众、卖点、渠道、信息角度。") },
        { n: "02", title: t("Design shoot", "设计拍摄"), body: t("Shot list, mood, location, schedule.", "镜头清单、视觉、场地、日程。") },
        { n: "03", title: t("Capture", "拍摄"), body: t("Hero, details, use cases, founder, proof.", "主视觉、细节、场景、创始人、证明。") },
        { n: "04", title: t("Cut by channel", "按渠道剪辑"), body: t("Kickstarter, Reels, TikTok, ads, deck.", "Kickstarter、Reels、TikTok、广告、提案。") },
        { n: "05", title: t("Write & localize", "文案与本地化"), body: t("Page, captions, hooks, EN + 中文.", "页面、字幕、钩子、中英文。") },
        { n: "06", title: t("Deliver & review", "交付与复盘"), body: t("Library, calendar, post-launch read.", "素材库、日历、上线后复盘。") },
      ];
      return (
        <div>
          <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
            {t("How it runs", "如何推进")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05]">
            {t("Six steps. Two to four weeks.", "六步。两到四周。")}
          </h2>
          <ol className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {steps.map((s, idx) => (
              <li key={s.n} className="rounded-lg border border-[var(--color-ink-100)] p-5 bg-[var(--color-paper)] relative">
                <p className="font-display text-3xl font-semibold text-[var(--color-ink-200)]">{s.n}</p>
                <p className="mt-3 font-display text-lg font-semibold leading-tight">{s.title}</p>
                <p className="mt-1 text-[12px] text-[var(--color-ink-500)] leading-snug">{s.body}</p>
                {idx < steps.length - 1 ? (
                  <ArrowRight className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-ink-300)]" />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      );
    },
  },

  // 05 · Design
  {
    id: "design",
    dark: true,
    notes: {
      en: "Lead with: architecture beats pixels. Show that every block earns its place. If they push back on cost, this is where you show the system saves time downstream.",
      zh: "核心：架构胜于像素。每个模块都为决策服务。客户对成本有顾虑时，用这页说明系统会节省后续时间。",
    },
    render: ({ t }) => (
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-2">
          <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)] mb-6">
            {t("01 · Design", "01 · 设计")}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-normal leading-[1.05] text-[var(--color-paper)]">
            {t("Page architecture before pixels.", "先有页面架构，再做视觉。")}
          </h2>
          <p className="mt-6 text-base md:text-lg text-[var(--color-ink-300)] leading-relaxed">
            {t(
              "We map the page sections, the order of proof, and the visual hierarchy before any design happens. Every block earns its place against a backer decision.",
              "在出视觉前，先规划页面结构、证明顺序和视觉层级。每个模块都需要对支持者决策负责。",
            )}
          </p>
          <ul className="mt-8 space-y-3">
            {[
              t("Hero, story, feature, proof, reward, FAQ blocks", "主视觉、故事、功能、证明、回报、FAQ 模块"),
              t("Color system, type, spacing rhythm tokens", "色彩系统、字体、间距节奏 token"),
              t("Photo selects mapped to each section", "图片选择按模块映射"),
              t("Reward visual cards + comparison tables", "回报视觉卡 + 对比表格"),
            ].map((l) => (
              <li key={l} className="flex items-start gap-2.5 text-[14px] text-[var(--color-paper)]/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3 grid grid-cols-2 gap-3">
          {["/gator/image10.png", "/gator/image11.png", "/gator/image22.png", "/gator/image25.png"].map((src) => (
            <div key={src} className="relative aspect-[4/3] rounded-lg overflow-hidden bg-white/5 border border-white/10">
              <Image src={src} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // 06 · Video
  {
    id: "video",
    notes: {
      en: "Click play if reel is wired. Otherwise: 'I can send the reel after the call.' Stress one shoot day — they pay for one day, get 6+ assets. That's leverage.",
      zh: "如果片子已接入，点播放。否则：'通话后发给你。' 强调一天拍摄产出 6+ 套素材，杠杆很高。",
    },
    render: ({ t }) => (
      <div>
        <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
          {t("02 · Video", "02 · 视频")}
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05]">
          {t("One film. Many cuts.", "一支主片。多套剪辑。")}
        </h2>
        <p className="mt-5 text-base md:text-lg text-[var(--color-ink-500)] max-w-3xl">
          {t(
            "We shoot once, edit for every channel. The campaign film carries the page. Short cuts feed ads, social, and updates without re-shoots.",
            "拍一次，按渠道分别剪辑。主视频支撑页面。短剪辑供广告、社媒和更新使用，无需补拍。",
          )}
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-7 relative aspect-video rounded-lg overflow-hidden bg-[var(--color-ink-900)]">
            <Image src="/gator/image9.png" alt="" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover opacity-60" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
                <Play className="h-8 w-8 ml-1" />
              </span>
            </div>
            <p className="absolute bottom-4 left-4 text-[12px] uppercase tracking-normal font-semibold text-[var(--color-paper)]">
              {t("Campaign film · 90–120s", "主视频 · 90–120 秒")}
            </p>
          </div>
          <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-3">
            {[
              { name: t("Reels · 15s hook", "Reels · 15 秒钩子"), img: "/gator/image11.png" },
              { name: t("TikTok · founder cut", "TikTok · 创始人剪辑"), img: "/gator/image10.png" },
              { name: t("Ad variants · 6×", "广告变体 · 6 套"), img: "/gator/image22.png" },
              { name: t("Update clips", "更新片段"), img: "/gator/image25.png" },
            ].map((c) => (
              <div key={c.name} className="relative aspect-video rounded-md overflow-hidden border border-[var(--color-ink-100)]">
                <Image src={c.img} alt="" fill sizes="25vw" className="object-cover" />
                <span className="absolute bottom-1.5 left-1.5 text-[10px] font-semibold bg-[var(--color-paper)]/90 backdrop-blur px-2 py-0.5 rounded-full">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },

  // 07 · Page & Copy
  {
    id: "page-copy",
    notes: {
      en: "Show that both sides are written, not translated. If the prospect is targeting CN market, dwell here longer. Mention the bilingual review process.",
      zh: "强调两种语言都是重写的，不是翻译。如果客户目标是中国市场，在这页多停留。提到中英文双向审校流程。",
    },
    render: ({ t }) => (
      <div>
        <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
          {t("03 · Page & Copy", "03 · 页面与文案")}
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05]">
          {t("Native EN. Native 中文.", "原生英文。原生中文。")}
        </h2>
        <p className="mt-5 text-base md:text-lg text-[var(--color-ink-500)] max-w-3xl">
          {t(
            "Chinese is rewritten for rhythm and audience expectation — not translated. Both languages get the same care.",
            "中文按节奏与受众期待重写，不做直译。两种语言用同一种标准。",
          )}
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-lg border border-[var(--color-ink-100)] p-6 bg-[var(--color-paper-soft)]">
            <p className="text-[10px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)]">EN</p>
            <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">
              The book scanner that captures everything in one second.
            </h3>
            <p className="mt-3 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
              Lay any book flat. ET MAX corrects the curve, removes shadows, and exports a clean page — at 24MP.
            </p>
            <p className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--color-accent-deep)]">
              Back the launch <ArrowRight className="h-3 w-3" />
            </p>
          </div>
          <div className="rounded-lg border border-[var(--color-ink-100)] p-6 bg-[var(--color-paper-soft)]">
            <p className="text-[10px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)]">中文</p>
            <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">
              一秒扫描整本书的扫描仪。
            </h3>
            <p className="mt-3 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
              书本摊开即可。ET MAX 自动校正曲面、消除阴影，导出洁净的页面 — 2400 万像素。
            </p>
            <p className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--color-accent-deep)]">
              支持上线 <ArrowRight className="h-3 w-3" />
            </p>
          </div>
        </div>
        <p className="mt-4 text-[12px] text-[var(--color-ink-500)] italic">
          {t("Example — actual page copy is drafted around your product.", "示例 — 实际页面文案围绕你的产品撰写。")}
        </p>
      </div>
    ),
  },

  // 08 · Ads & Rollout
  {
    id: "ads",
    dark: true,
    notes: {
      en: "Pre-launch list is the unlock. T-21 is when most teams panic; we start then. Ad spend is approved separately — make that clear so price isn't ambiguous.",
      zh: "预热名单是关键。T-21 时大多数团队开始慌，我们在那个时间点就启动。广告预算另行确认，让价格清楚。",
    },
    render: ({ t }) => (
      <div>
        <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)] mb-6">
          {t("04 · Ads & Rollout", "04 · 广告与上线")}
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05] text-[var(--color-paper)]">
          {t("Hooks tested before launch day.", "上线前先测钩子。")}
        </h2>
        <p className="mt-5 text-base md:text-lg text-[var(--color-ink-300)] max-w-3xl">
          {t(
            "We build a hook × audience matrix, ship pre-launch ads to gather a list, and warm Kickstarter's algorithm with day-one volume.",
            "建立钩子 × 受众矩阵，预热广告积累名单，上线日用早期支持唤醒 Kickstarter 算法。",
          )}
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)]">
              {t("Hook matrix", "钩子矩阵")}
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[var(--color-paper)]/85">
              {[
                t("Problem-first hook", "问题切入"),
                t("Demo-first hook", "演示切入"),
                t("Founder-first hook", "创始人切入"),
                t("Comparison hook", "对比切入"),
              ].map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)]">
              {t("Audiences", "受众")}
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[var(--color-paper)]/85">
              {[
                t("Kickstarter backer lookalikes", "Kickstarter 支持者相似人群"),
                t("Category enthusiasts", "品类爱好者"),
                t("Founder community", "创始人社群"),
                t("Retargeting visitors", "再营销访客"),
              ].map((a) => (
                <li key={a} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)]">
              {t("Calendar", "日历")}
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[var(--color-paper)]/85">
              {[
                t("T−21 · Teasers + list build", "T−21 · 预告 + 收集名单"),
                t("T−7 · Founder posts + AMA", "T−7 · 创始人内容 + AMA"),
                t("T−0 · Launch + ad burst", "T−0 · 上线 + 广告爆发"),
                t("T+14 · Updates + retarget", "T+14 · 更新 + 再营销"),
              ].map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ),
  },

  // 09 · Team
  {
    id: "team",
    notes: {
      en: "Five roles. One project lead. No account manager. The person on the call is the person doing the work. That's the differentiator vs agencies.",
      zh: "五个角色，一个负责人。没有客户经理。今天和你通话的人就是真正做事的人。这是和广告公司的关键差别。",
    },
    render: ({ t }) => {
      const roles = [
        { icon: <Target className="h-5 w-5" />, title: t("Creative Director", "创意总监"), body: t("Strategy, direction, page architecture.", "策略、方向、页面架构。") },
        { icon: <Camera className="h-5 w-5" />, title: t("Production Lead", "制作负责人"), body: t("Shoot plan, crew, location, talent.", "拍摄计划、团队、场地、演员。") },
        { icon: <Film className="h-5 w-5" />, title: t("Editor", "剪辑师"), body: t("Cut, color, sound, channel exports.", "剪辑、调色、声音、渠道导出。") },
        { icon: <PenLine className="h-5 w-5" />, title: t("Copy Lead · EN + 中文", "文案负责人 · 中英文"), body: t("Page copy, captions, hooks, CTAs.", "页面文案、字幕、钩子、号召行动。") },
        { icon: <Target className="h-5 w-5" />, title: t("Rollout Manager", "上线负责人"), body: t("Calendar, ads, publishing, review.", "日历、广告、发布、复盘。") },
      ];
      return (
        <div>
          <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
            {t("Team", "团队")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05]">
            {t("Five roles. One project lead.", "五个角色。一个项目负责人。")}
          </h2>
          <p className="mt-5 text-base md:text-lg text-[var(--color-ink-500)] max-w-3xl">
            {t(
              "Senior people on every workstream. You speak to the lead — not an account manager.",
              "每个工作流都是资深成员负责。你直接对接负责人，而不是客户经理。",
            )}
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {roles.map((r) => (
              <div key={r.title} className="rounded-lg border border-[var(--color-ink-100)] p-5">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                  {r.icon}
                </span>
                <p className="mt-4 font-display text-base font-semibold leading-tight">{r.title}</p>
                <p className="mt-2 text-[12px] text-[var(--color-ink-500)] leading-snug">{r.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-lg bg-[var(--color-paper-soft)] border border-[var(--color-ink-100)] p-5 flex items-center gap-3 text-[14px] text-[var(--color-ink-500)]">
            <Users className="h-5 w-5 text-[var(--color-accent-deep)] shrink-0" />
            {t(
              "Lean by design. No layers. Faster decisions.",
              "结构精简，没有冗余层级，决策更快。",
            )}
          </div>
        </div>
      );
    },
  },

  // 10 · Work
  {
    id: "work",
    dark: true,
    notes: {
      en: "Pick 2 that match the prospect's category. Click through if they ask. Don't read every name. Private references on request after fit confirmed.",
      zh: "挑 2 个和客户品类相近的展开讲。客户问就点进去。不用读所有名字。私密参考在确认匹配后再分享。",
    },
    render: ({ t }) => {
      const picks = CAMPAIGNS.slice(0, 6);
      return (
        <div>
          <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)] mb-6">
            {t("Selected work", "公开作品")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05] text-[var(--color-paper)]">
            {t("Public references.", "公开参考。")}
          </h2>
          <p className="mt-5 text-base md:text-lg text-[var(--color-ink-300)] max-w-3xl">
            {t(
              "A sample of public product launches in the categories MIMO works in. Private references shared on fit.",
              "MIMO 工作过的公开产品上线示例。私密参考在确认匹配后分享。",
            )}
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {picks.map((c) => (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg overflow-hidden bg-white/[0.04] border border-white/10 hover:border-[var(--color-accent)] transition-colors"
              >
                <div className="relative aspect-[16/10]">
                  <Image src={c.image} alt={c.name} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-normal font-semibold text-[var(--color-accent)]">
                    {c.category}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[var(--color-paper)]">{c.name}</p>
                  <p className="mt-1 text-[12px] text-[var(--color-ink-300)] line-clamp-2">{c.tagline}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      );
    },
  },

  // 11 · Price
  {
    id: "price",
    notes: {
      en: "State the number first. Pause. Don't apologize. Right column makes the boundary clear — no surprises later. If price is too high, propose the $3K sprint, not a discount.",
      zh: "先说价格。停顿。不要解释。右侧列出边界 — 后续无意外。如果太贵，提 3K 冲刺包，不要打折。",
    },
    render: ({ t }) => (
      <div>
        <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
          {t("Investment", "投入")}
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05]">
          {t("$8,000 · full launch package.", "$8,000 · 全案上线包。")}
        </h2>
        <p className="mt-5 text-base md:text-lg text-[var(--color-ink-500)] max-w-3xl">
          {t(
            "One price. Stated upfront. Hard costs itemized separately.",
            "一个价格，提前讲清楚。硬成本单独列明。",
          )}
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-lg bg-[var(--color-ink-900)] text-[var(--color-paper)] p-8">
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)]">
              {t("Included", "包含")}
            </p>
            <ul className="mt-5 space-y-3">
              {[
                t("Strategy + page architecture", "策略 + 页面架构"),
                t("Campaign video (one production day)", "主视频（一天拍摄）"),
                t("4–6 short-form ad cuts", "4–6 套短视频广告"),
                t("Photo selects for every page section", "页面图片选择"),
                t("Bilingual EN + 中文 page copy", "中英文页面文案"),
                t("Hook matrix + audience plan", "钩子矩阵 + 受众计划"),
                t("Launch calendar + rollout review", "上线日历 + 复盘"),
              ].map((l) => (
                <li key={l} className="flex items-start gap-2.5 text-[14px]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-[var(--color-ink-100)] p-8 bg-[var(--color-paper-soft)]">
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)]">
              {t("Approved separately", "另行确认")}
            </p>
            <ul className="mt-5 space-y-3 text-[14px] text-[var(--color-ink-700)]">
              {[
                t("Paid ad spend", "付费广告预算"),
                t("Talent + location fees", "演员 + 场地费用"),
                t("Travel beyond Hong Kong", "香港以外差旅"),
                t("Additional shoot days", "额外拍摄日"),
                t("Third-party rights / licensing", "第三方版权 / 授权"),
              ].map((l) => (
                <li key={l} className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-ink-300)]" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[12px] text-[var(--color-ink-500)] italic">
              {t(
                "Audit ($1.5K) and sprint ($3K) packages available for narrower scope.",
                "诊断（$1.5K）和冲刺（$3K）适合更小范围。",
              )}
            </p>
          </div>
        </div>
      </div>
    ),
  },

  // 12 · Next step
  {
    id: "next",
    dark: true,
    notes: {
      en: "Ask: 'What's the timeline you have in mind?' Set a follow-up date before leaving the call. Send the deck link + brief template within 1 hour.",
      zh: "提问：'你心里大概什么时间线？' 在结束前定下次跟进时间。1 小时内发出演示链接与简述模板。",
    },
    render: ({ t, locale, prospect }) => (
      <div className="text-center max-w-4xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-accent)]">
          {t("Next step", "下一步")}
        </p>
        <h2 className="mt-8 font-display text-5xl md:text-7xl lg:text-8xl font-semibold tracking-normal leading-[1.02] text-[var(--color-paper)]">
          {prospect.product ? (
            <>
              {t("Let's plan", "一起规划")}
              <br />
              <span className="text-[var(--color-accent)]">{prospect.product}.</span>
            </>
          ) : (
            <>
              {t("Send the", "把项目")}
              <br />
              <span className="text-[var(--color-accent)]">{t("brief.", "简述发来。")}</span>
            </>
          )}
        </h2>
        <p className="mt-8 text-lg text-[var(--color-ink-300)]">
          {t("Reply within one business day · Hong Kong UTC+8.", "1 个工作日内回复 · 香港 UTC+8。")}
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <a
            href="mailto:hi@mimofb.com"
            className="rounded-lg bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] transition-colors p-5 flex items-center gap-4"
          >
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
              <Mail className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)]">
                {t("Email", "邮箱")}
              </p>
              <p className="font-display text-lg font-semibold text-[var(--color-paper)] truncate">hi@mimofb.com</p>
            </div>
          </a>
          <div className="rounded-lg bg-white/[0.06] border border-white/10 p-5 flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent)]">
                {t("WeChat", "微信")}
              </p>
              <p className="font-display text-lg font-semibold text-[var(--color-paper)]">alligator003</p>
            </div>
          </div>
          <Link
            href={`/${locale}/contact${prospect.product ? `?package=${encodeURIComponent(prospect.product)}` : ""}#contact-form`}
            className="rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)] p-5 flex items-center gap-4 hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent-ink)]/15">
              <ArrowRight className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-normal font-semibold opacity-80">
                {t("Start a project", "开始项目")}
              </p>
              <p className="font-display text-lg font-semibold">
                {t("Send the brief", "发送简述")}
              </p>
            </div>
          </Link>
        </div>
      </div>
    ),
  },
];
