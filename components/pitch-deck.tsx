"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, useReducedMotion } from "framer-motion";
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
  Moon,
  PenLine,
  Play,
  RotateCw,
  StickyNote,
  Sun,
  Target,
  Timer,
  Users,
  X,
} from "lucide-react";
import { motion } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import {
  formatMoney,
  formatPct,
  shortMoney,
  topRaisedCampaigns,
  totalRaisedUsd,
} from "@/lib/campaigns";
import { cn } from "@/lib/utils";

type Slide = {
  id: string;
  kicker?: string;
  render: (ctx: PitchCtx) => React.ReactNode;
  notes?: { en: string; zh: string };
};

type PitchCtx = {
  locale: Locale;
  isZh: boolean;
  t: (en: string, zh: string) => string;
  prospect: { company: string; product: string; contact: string };
};

type ThemeMode = "light" | "dark";

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 64 : -64 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -64 : 64 }),
};

const fadeVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

// Prospect query params land directly inside headlines. React escapes them as
// text, but we still cap length and collapse whitespace so a long or hostile
// value can't break the layout or smuggle control characters into the deck.
function sanitizeParam(raw: string | null | undefined): string {
  if (!raw) return "";
  const cleaned = raw
    // Strip control chars (incl. newlines/tabs) that could distort layout.
    .replace(/[\u0000-\u001f\u007f-\u009f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length > 40 ? `${cleaned.slice(0, 40).trim()}…` : cleaned;
}

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  if (mode === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
  root.style.colorScheme = mode;
  try {
    localStorage.setItem("mimo-theme", mode);
  } catch {
    // noop
  }
}

export function PitchDeck({ locale }: { locale: Locale }) {
  const search = useSearchParams();
  const [lang, setLang] = useState<Locale>(locale);
  const isZh = lang === "zh";
  const t = useCallback((en: string, zh: string) => (isZh ? zh : en), [isZh]);

  const prospect = {
    company: sanitizeParam(search?.get("for")),
    product: sanitizeParam(search?.get("product")),
    contact: sanitizeParam(search?.get("contact")),
  };
  const ctx: PitchCtx = { locale: lang, isZh, t, prospect };

  const slides = useMemo(() => SLIDES, []);
  const slideParam = search?.get("slide") ?? "";
  // Initial index must be derived only from server-available data (the slide
  // query param) so SSR and the first client render match. A hash deep-link is
  // applied after mount in an effect below.
  const initialIndex = useMemo(() => {
    if (!slideParam) return 0;
    const idx = slides.findIndex((s) => s.id === slideParam);
    return idx >= 0 ? idx : 0;
  }, [slideParam, slides]);

  const [i, setI] = useState(initialIndex);
  const [dir, setDir] = useState(1);
  const iRef = useRef(i);
  useEffect(() => {
    iRef.current = i;
  }, [i]);

  const [fs, setFs] = useState(false);
  const showNotes = (search?.get("notes") ?? "") === "1";
  const printMode = (search?.get("print") ?? "") === "1";
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [help, setHelp] = useState(false);
  const [copied, setCopied] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const helpRef = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const id = window.setTimeout(() => {
      setThemeMode(
        document.documentElement.classList.contains("dark") ? "dark" : "light",
      );
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  function toggleTheme() {
    const next: ThemeMode = themeMode === "dark" ? "light" : "dark";
    applyTheme(next);
    setThemeMode(next);
  }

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

  const next = useCallback(() => {
    setDir(1);
    setI((p) => Math.min(p + 1, slides.length - 1));
  }, [slides.length]);
  const prev = useCallback(() => {
    setDir(-1);
    setI((p) => Math.max(p - 1, 0));
  }, []);
  const goTo = useCallback((idx: number) => {
    setDir(idx > iRef.current ? 1 : -1);
    setI(idx);
  }, []);

  // Honor a hash deep-link (e.g. a shared "#price" link) after mount, so the
  // first render still matches the server. Deferred to avoid a synchronous
  // setState during the effect.
  useEffect(() => {
    if (slideParam || typeof window === "undefined" || !window.location.hash) {
      return;
    }
    const id = window.location.hash.slice(1);
    const idx = slides.findIndex((s) => s.id === id);
    if (idx < 0) return;
    const timer = window.setTimeout(() => goTo(idx), 0);
    return () => window.clearTimeout(timer);
    // Run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the hash in sync with the active slide for deep-linking.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const id = slides[i]?.id;
    if (!id) return;
    const url = new URL(window.location.href);
    url.hash = id;
    window.history.replaceState(null, "", url.toString());
  }, [i, slides]);

  // Keep the path locale in sync with the chosen language so shared links open
  // in the same language.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    const nextPath = url.pathname.replace(/^\/(en|zh)(?=\/|$)/, `/${lang}`);
    if (nextPath !== url.pathname) {
      url.pathname = nextPath;
      window.history.replaceState(null, "", url.toString());
    }
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  useEffect(() => {
    function onHash() {
      const id = window.location.hash.slice(1);
      const idx = slides.findIndex((s) => s.id === id);
      if (idx >= 0) goTo(idx);
    }
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [slides, goTo]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      // While the help dialog is open, suppress every single-key deck shortcut
      // so focus stays trapped in the dialog; only Escape (and the ? toggle)
      // remain live to close it.
      if (help) {
        if (e.key === "Escape") {
          e.preventDefault();
          setHelp(false);
        } else if (e.key === "?" || (e.shiftKey && e.key === "/")) {
          e.preventDefault();
          setHelp(false);
        }
        return;
      }
      // Don't hijack keys while the user is typing in a field.
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          /^(input|textarea|select)$/i.test(target.tagName))
      ) {
        return;
      }
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        goTo(0);
      } else if (e.key === "End") {
        goTo(slides.length - 1);
      } else if (e.key === "Escape") {
        if (document.fullscreenElement) {
          document.exitFullscreen?.();
          return;
        }
        window.location.href = `/${lang}`;
      } else if (e.key === "f" || e.key === "F") {
        toggleFs();
      } else if (e.key === "t" || e.key === "T") {
        setRunning((p) => !p);
      } else if (e.key === "r" || e.key === "R") {
        setElapsed(0);
        setRunning(false);
      } else if (e.key === "l" || e.key === "L") {
        setLang((p) => (p === "en" ? "zh" : "en"));
      } else if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        setHelp((p) => !p);
      } else if (e.key === "c" || e.key === "C") {
        copyShareLink();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, goTo, slides.length, lang, help]);

  // Trap Tab focus inside the help dialog while it is open, and restore focus
  // to the previously focused element once it closes.
  useEffect(() => {
    if (!help) return;
    const node = helpRef.current;
    if (!node) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(
        node.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute("disabled"));
    focusables()[0]?.focus();
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    node.addEventListener("keydown", onKeyDown);
    return () => {
      node.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [help]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed((p) => p + 1), 1000);
    return () => clearInterval(id);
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

  if (printMode) {
    return (
      <div className="pitch-print bg-[var(--color-paper)] text-[var(--color-ink-900)]">
        {slides.map((s, idx) => (
          <section
            key={s.id}
            className="pitch-print-slide px-10 py-16 min-h-screen flex flex-col justify-center bg-[var(--color-paper)]"
            style={{
              pageBreakAfter: idx === slides.length - 1 ? "auto" : "always",
              breakAfter: idx === slides.length - 1 ? "auto" : "page",
            }}
          >
            <p className="text-[10px] uppercase tracking-normal font-semibold mb-2 text-[var(--color-accent-deep)]">
              {String(idx + 1).padStart(2, "0")} {s.kicker ? `· ${s.kicker}` : ""}
            </p>
            <div className="w-full max-w-6xl mx-auto">{s.render(ctx)}</div>
            {s.notes ? (
              <p className="mt-10 text-[12px] italic max-w-3xl mx-auto text-[var(--color-ink-500)]">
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
    <div className="presenter-deck fixed inset-0 z-50 flex flex-col bg-[var(--color-paper)] text-[var(--color-ink-900)] transition-colors duration-300">
      <header className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-4 sm:px-6 py-4">
        <Link
          href={`/${lang}`}
          className="inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)] transition-colors"
        >
          <X className="h-4 w-4" /> <span className="hidden sm:inline">{t("Exit (Esc)", "退出 (Esc)")}</span>
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2">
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
              "hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 h-9 text-[12px] tabular-nums font-semibold transition-colors",
              running
                ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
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

          <div
            role="group"
            aria-label={t("Language", "语言")}
            className="inline-flex items-center rounded-full border border-[var(--color-ink-100)] p-0.5"
          >
            {(["en", "zh"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                aria-label={code === "en" ? "English" : "中文"}
                className={cn(
                  "grid h-8 min-w-9 place-items-center rounded-full px-2 text-[12px] font-semibold transition-colors",
                  lang === code
                    ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                    : "text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]",
                )}
              >
                {code === "en" ? "EN" : "中"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeMode === "dark" ? t("Light mode", "浅色模式") : t("Dark mode", "深色模式")}
            title={themeMode === "dark" ? t("Light mode", "浅色模式") : t("Dark mode", "深色模式")}
            className="grid h-9 w-9 place-items-center rounded-full text-[var(--color-ink-500)] hover:bg-[var(--color-ink-50)] hover:text-[var(--color-ink-900)] transition-colors"
          >
            {themeMode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <p className="text-[12px] tabular-nums text-[var(--color-ink-500)]">
            {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </p>

          <button
            type="button"
            onClick={copyShareLink}
            aria-label={t("Copy share link (C)", "复制分享链接 (C)")}
            title={t("Copy share link", "复制分享链接")}
            className={cn(
              "hidden sm:grid h-9 w-9 place-items-center rounded-full transition-colors",
              copied
                ? "bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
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
            className="hidden sm:grid h-9 w-9 place-items-center rounded-full text-[var(--color-ink-500)] hover:bg-[var(--color-ink-50)] transition-colors"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={toggleFs}
            aria-label={fs ? t("Exit fullscreen", "退出全屏") : t("Fullscreen", "全屏")}
            className="grid h-9 w-9 place-items-center rounded-full text-[var(--color-ink-500)] hover:bg-[var(--color-ink-50)] transition-colors"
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
            ref={helpRef}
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
                ["L", t("Switch language", "切换语言")],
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
        id="main"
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
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={slide.id}
            custom={dir}
            variants={reduce ? fadeVariants : slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduce ? 0.2 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-6xl"
          >
            {slide.kicker ? (
              <p className="text-[11px] uppercase tracking-normal font-semibold mb-6 text-[var(--color-accent-deep)]">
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
          className="absolute right-4 bottom-20 z-20 max-w-sm rounded-lg shadow-lg border p-4 bg-[var(--color-paper)] border-[var(--color-ink-100)] text-[var(--color-ink-900)]"
        >
          <p className="text-[10px] uppercase tracking-normal font-semibold mb-2 inline-flex items-center gap-1.5 text-[var(--color-accent-deep)]">
            <StickyNote className="h-3 w-3" />
            {t("Speaker notes", "演讲备注")}
          </p>
          <p className="text-[13px] leading-relaxed text-[var(--color-ink-700)]">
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
              onClick={() => goTo(idx)}
              aria-label={t(`Slide ${idx + 1}`, `第 ${idx + 1} 页`)}
              aria-current={idx === i ? "true" : undefined}
              className="inline-flex h-11 w-7 items-center justify-center rounded-full transition-colors"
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
        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={prev}
            aria-label={t("Previous", "上一页")}
            disabled={i === 0}
            className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-ink-200)] text-[var(--color-ink-700)] hover:border-[var(--color-ink-900)] disabled:opacity-40 transition-colors"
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

const WECHAT_ID = "alligator003";

function WeChatCard({ t }: { t: (en: string, zh: string) => string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(WECHAT_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={
        copied
          ? t("WeChat ID copied", "微信号已复制")
          : t(`Copy WeChat ID ${WECHAT_ID}`, `复制微信号 ${WECHAT_ID}`)
      }
      title={t("Copy WeChat ID", "复制微信号")}
      className="text-left w-full rounded-lg bg-[var(--color-paper-soft)] border border-[var(--color-ink-100)] hover:border-[var(--color-accent)] transition-colors p-5 flex items-center gap-4"
    >
      <span className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
        {copied ? <Check className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
          {t("WeChat", "微信")}
        </p>
        <p className="font-display text-lg font-semibold">{WECHAT_ID}</p>
      </div>
      <span
        className="ml-auto text-[11px] font-semibold text-[var(--color-ink-500)]"
        aria-hidden="true"
      >
        {copied ? t("Copied", "已复制") : t("Tap to copy", "点击复制")}
      </span>
    </button>
  );
}

// Optional campaign reel. Set NEXT_PUBLIC_REEL_URL to an MP4/WebM file (e.g.
// "/reel.mp4" in /public) or a YouTube/Vimeo link to play it inline. When unset,
// the play button opens the top campaign's real video on Kickstarter.
const REEL_URL = process.env.NEXT_PUBLIC_REEL_URL ?? "";
const REEL_IS_FILE = /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(REEL_URL);

function reelEmbedUrl(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0&playsinline=1`;
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1`;
  return null;
}

function PitchReel({
  poster,
  caption,
  fallbackUrl,
  t,
}: {
  poster: string;
  caption: string;
  fallbackUrl: string;
  t: (en: string, zh: string) => string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing && REEL_URL) {
    return (
      <div className="md:col-span-7 relative aspect-video rounded-lg overflow-hidden bg-black">
        {REEL_IS_FILE ? (
          <video
            src={REEL_URL}
            className="absolute inset-0 h-full w-full"
            controls
            autoPlay
            playsInline
          />
        ) : (
          <iframe
            src={reelEmbedUrl(REEL_URL) ?? REEL_URL}
            className="absolute inset-0 h-full w-full"
            title={t("Campaign film", "主视频")}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    );
  }

  const poster_ = (
    <>
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 768px) 58vw, 100vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] transition-transform group-hover:scale-105">
          <Play className="h-8 w-8 ml-1" />
        </span>
      </div>
      <p className="absolute bottom-4 left-4 text-[12px] uppercase tracking-normal font-semibold text-white">
        {caption}
      </p>
    </>
  );

  if (REEL_URL) {
    return (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={t("Play campaign film", "播放主视频")}
        className="group md:col-span-7 relative aspect-video w-full rounded-lg overflow-hidden bg-black text-left"
      >
        {poster_}
      </button>
    );
  }

  return (
    <a
      href={fallbackUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("Watch the campaign on Kickstarter", "在 Kickstarter 观看该项目")}
      className="group md:col-span-7 relative aspect-video block rounded-lg overflow-hidden bg-black"
    >
      {poster_}
      <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 text-[11px] font-semibold text-white/90">
        {t("Watch on Kickstarter", "在 Kickstarter 观看")}
        <ArrowRight className="h-3 w-3" />
      </span>
    </a>
  );
}

const SLIDES: Slide[] = [
  // 01 · Cover
  {
    id: "cover",
    notes: {
      en: "Open with the prospect's name. State why you are here in one sentence. Then move on, don't read the slide. Set a 30-minute frame for the conversation.",
      zh: "用客户名字开场。一句话说明目的。不要照念标题。把对话框定在 30 分钟内。",
    },
    render: ({ t, prospect }) => (
      <div className="text-center">
        <p className="text-[12px] uppercase tracking-[0.2em] font-semibold text-[var(--color-accent-deep)]">
          {t(
            "MIMO · Premium Kickstarter Launch Partner · Hong Kong",
            "MIMO · 高质感 Kickstarter 上线制作 · 香港",
          )}
        </p>
        {prospect.contact || prospect.company ? (
          <p className="mt-10 text-lg md:text-2xl text-[var(--color-ink-500)]">
            {t("Prepared for", "为")}{" "}
            <span className="text-[var(--color-ink-900)] font-semibold">
              {prospect.contact || prospect.company}
              {prospect.contact && prospect.company ? ` · ${prospect.company}` : ""}
            </span>
          </p>
        ) : null}
        <h1 className="mt-8 font-display text-[44px] sm:text-[60px] md:text-[88px] lg:text-[112px] font-semibold leading-[1.02] tracking-normal text-[var(--color-ink-900)]">
          {prospect.product ? (
            <>
              {t("How we take", "我们如何把")}
              <br />
              <span className="text-[var(--color-accent-deep)]">{prospect.product}</span>
              <br />
              {t("to Kickstarter.", "带上 Kickstarter。")}
            </>
          ) : (
            <>
              {t("Premium", "高质感")}
              <br />
              {t("Kickstarter", "Kickstarter")}
              <br />
              <span className="text-[var(--color-accent-deep)]">{t("launches.", "上线制作。")}</span>
            </>
          )}
        </h1>
        <p className="mt-10 text-base md:text-xl text-[var(--color-ink-500)] max-w-2xl mx-auto">
          {t(
            "Strategy, video, page assets, ads, and bilingual copy, all under one team.",
            "策略、视频、页面素材、广告与双语文案，一支团队完成。",
          )}
        </p>
      </div>
    ),
  },

  // 02 · The stake
  {
    id: "stake",
    notes: {
      en: "Hammer the 48-hour window. Most failed campaigns fail in day one. Premium video correlates with 3× pledges across our category. Don't oversell. Ask if they've seen this play out themselves.",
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
              "Backers judge fast. Polished video, a credible page, and tight ad creative pull early pledges, which trigger Kickstarter's ranking algorithm and earn organic reach.",
              "支持者判断很快。一支精致视频、一个可信页面与紧凑的广告素材，会带来早期支持，触发 Kickstarter 排名算法，赢得自然流量。",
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
        <p className="md:col-span-2 text-[12px] text-[var(--color-ink-500)] leading-relaxed">
          {t(
            "Figures reflect general category patterns and planning estimates, not guaranteed outcomes. Results vary by product, price, and audience.",
            "以上数字为品类普遍规律与规划估算，并非保证结果。实际表现因产品、定价与受众而异。",
          )}
        </p>
      </div>
    ),
  },

  // 03 · Four pillars
  {
    id: "pillars",
    notes: {
      en: "Quick map. Don't drill in yet, you have a slide per pillar. 30 seconds total. If they ask about one specifically, jump to its slide via the dots.",
      zh: "快速概览。不要展开，每个模块有独立页面。30 秒讲完。客户问起就用下方圆点跳到对应页。",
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
    notes: {
      en: "Walk through 1→6. Emphasize: positioning before shooting. Reuse footage across channels, don't re-shoot. End with the 2-4 week timeline so they know pace.",
      zh: "从 1 走到 6。强调：先定位，再拍摄。一次拍摄复用于多渠道，不补拍。结尾点出 2-4 周节奏。",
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
    notes: {
      en: "Lead with: architecture beats pixels. Show that every block earns its place. If they push back on cost, this is where you show the system saves time downstream.",
      zh: "核心：架构胜于像素。每个模块都为决策服务。客户对成本有顾虑时，用这页说明系统会节省后续时间。",
    },
    render: ({ t }) => (
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-2">
          <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
            {t("01 · Design", "01 · 设计")}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-normal leading-[1.05]">
            {t("Page architecture before pixels.", "先有页面架构，再做视觉。")}
          </h2>
          <p className="mt-6 text-base md:text-lg text-[var(--color-ink-500)] leading-relaxed">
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
              <li key={l} className="flex items-start gap-2.5 text-[14px] text-[var(--color-ink-700)]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-deep)]" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3 grid grid-cols-2 gap-3">
          {["/gator/image10.png", "/gator/image11.png", "/gator/image22.png", "/gator/image25.png"].map((src) => (
            <div key={src} className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[var(--color-paper-soft)] border border-[var(--color-ink-100)]">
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
      en: "Click play if reel is wired. Otherwise: 'I can send the reel after the call.' Stress one shoot day: they pay for one day, get 6+ assets. That's leverage.",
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
          <PitchReel
            poster="/gator/image9.png"
            caption={t("Campaign film · 90-120s", "主视频 · 90-120 秒")}
            fallbackUrl={
              topRaisedCampaigns(1)[0]?.campaign.url ?? "https://www.kickstarter.com"
            }
            t={t}
          />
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
      en: "Show that both sides are written, not translated. This is a neutral sample layout, not a real claim. If the prospect is targeting CN market, dwell here longer. Mention the bilingual review process.",
      zh: "强调两种语言都是重写的，不是翻译。这是中性示例排版，不是真实承诺。如果客户目标是中国市场，在这页多停留。提到中英文双向审校流程。",
    },
    render: ({ t, prospect }) => {
      // Neutral, clearly-labeled sample. Use the prospect's product when we
      // have one so it reads as "drafted around your product", otherwise a
      // generic placeholder instead of a fixed real-product name.
      const productEn = prospect.product || "your product";
      const productZh = prospect.product || "你的产品";
      return (
        <div>
          <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
            {t("03 · Page & Copy", "03 · 页面与文案")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05]">
            {t("Native EN. Native 中文.", "原生英文。原生中文。")}
          </h2>
          <p className="mt-5 text-base md:text-lg text-[var(--color-ink-500)] max-w-3xl">
            {t(
              "Chinese is rewritten for rhythm and audience expectation, not translated. Both languages get the same care.",
              "中文按节奏与受众期待重写，不做直译。两种语言用同一种标准。",
            )}
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-lg border border-[var(--color-ink-100)] p-6 bg-[var(--color-paper-soft)]">
              <p className="text-[10px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)]">EN</p>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">
                One headline that makes the promise in a single line.
              </h3>
              <p className="mt-3 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                A tight paragraph frames the problem, then shows how {productEn} solves it, with the proof a backer needs.
              </p>
              <p className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--color-accent-deep)]">
                Back the launch <ArrowRight className="h-3 w-3" />
              </p>
            </div>
            <div className="rounded-lg border border-[var(--color-ink-100)] p-6 bg-[var(--color-paper-soft)]">
              <p className="text-[10px] uppercase tracking-normal font-semibold text-[var(--color-ink-500)]">中文</p>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">
                用一句话讲清承诺的标题。
              </h3>
              <p className="mt-3 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                一段紧凑的文字先点出问题，再展示 {productZh} 如何解决，并给出支持者需要的证明。
              </p>
              <p className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--color-accent-deep)]">
                支持上线 <ArrowRight className="h-3 w-3" />
              </p>
            </div>
          </div>
          <p className="mt-4 text-[12px] text-[var(--color-ink-500)] italic">
            {t("Example only: actual page copy is drafted around your product.", "仅为示例：实际页面文案围绕你的产品撰写。")}
          </p>
        </div>
      );
    },
  },

  // 08 · Ads & Rollout
  {
    id: "ads",
    notes: {
      en: "Pre-launch list is the unlock. T-21 is when most teams panic; we start then. Ad spend is approved separately. Make that clear so price isn't ambiguous.",
      zh: "预热名单是关键。T-21 时大多数团队开始慌，我们在那个时间点就启动。广告预算另行确认，让价格清楚。",
    },
    render: ({ t }) => (
      <div>
        <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
          {t("04 · Ads & Rollout", "04 · 广告与上线")}
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05]">
          {t("Hooks tested before launch day.", "上线前先测钩子。")}
        </h2>
        <p className="mt-5 text-base md:text-lg text-[var(--color-ink-500)] max-w-3xl">
          {t(
            "We build a hook × audience matrix, ship pre-launch ads to gather a list, and warm Kickstarter's algorithm with day-one volume.",
            "建立钩子 × 受众矩阵，预热广告积累名单，上线日用早期支持唤醒 Kickstarter 算法。",
          )}
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper-soft)] p-6">
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
              {t("Hook matrix", "钩子矩阵")}
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[var(--color-ink-700)]">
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
          <div className="rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper-soft)] p-6">
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
              {t("Audiences", "受众")}
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[var(--color-ink-700)]">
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
          <div className="rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper-soft)] p-6">
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
              {t("Calendar", "日历")}
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[var(--color-ink-700)]">
              {[
                t("T-21 · Teasers + list build", "T-21 · 预告 + 收集名单"),
                t("T-7 · Founder posts + AMA", "T-7 · 创始人内容 + AMA"),
                t("T-0 · Launch + ad burst", "T-0 · 上线 + 广告爆发"),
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
              "Senior people on every workstream. You speak to the lead, not an account manager.",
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
    notes: {
      en: "Lead with the combined total, then the biggest launches. Pick 2 that match the prospect's category and click through if they ask. Private references on request after fit confirmed.",
      zh: "先讲累计总额，再讲最大的几个项目。挑 2 个和客户品类相近的展开，客户问就点进去。私密参考在确认匹配后分享。",
    },
    render: ({ t, locale, isZh }) => {
      const picks = topRaisedCampaigns(6);
      const total = shortMoney(String(totalRaisedUsd()), locale);
      return (
        <div>
          <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] mb-6">
            {t("Biggest results", "最高成绩")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-normal leading-[1.05]">
            {isZh ? (
              <>
                公开上线项目累计筹集{" "}
                <span className="text-[var(--color-accent-deep)]">{total}+</span>。
              </>
            ) : (
              <>
                Public launches that raised{" "}
                <span className="text-[var(--color-accent-deep)]">{total}+</span>{" "}
                combined.
              </>
            )}
          </h2>
          <p className="mt-5 text-base md:text-lg text-[var(--color-ink-500)] max-w-3xl">
            {t(
              "Real Kickstarter results from launches in the categories MIMO works in, ranked by funds raised. Private references shared on fit.",
              "MIMO 所在品类的真实 Kickstarter 成绩，按筹资金额排序。私密参考在确认匹配后分享。",
            )}
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {picks.map(({ campaign: c, detail }, idx) => (
              <motion.a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-lg overflow-hidden bg-[var(--color-paper-soft)] border border-[var(--color-ink-100)] hover:border-[var(--color-accent)] transition-colors"
              >
                <div className="relative aspect-[16/10]">
                  <Image src={c.image} alt={c.name} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
                  <span className="absolute top-2.5 right-2.5 inline-flex items-center rounded-full bg-[var(--color-accent)] px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[var(--color-accent-ink)] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.25)]">
                    {shortMoney(detail.stats.raised, locale)}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                    {c.category}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold">{c.name}</p>
                  <p className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-xl font-semibold tabular-nums text-[var(--color-ink-900)]">
                      {formatMoney(detail.stats.raised, locale)}
                    </span>
                    <span className="text-[12px] font-semibold tabular-nums text-[var(--color-accent-deep)]">
                      {formatPct(detail.stats.pctFunded)}
                    </span>
                  </p>
                </div>
              </motion.a>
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
      en: "State the number first. Pause. Don't apologize. Right column makes the boundary clear, no surprises later. If price is too high, propose the $3K sprint, not a discount.",
      zh: "先说价格。停顿。不要解释。右侧列出边界，后续无意外。如果太贵，提 3K 冲刺包，不要打折。",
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
                t("4-6 short-form ad cuts", "4-6 套短视频广告"),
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
    notes: {
      en: "Ask: 'What's the timeline you have in mind?' Set a follow-up date before leaving the call. Send the deck link + brief template within 1 hour.",
      zh: "提问：'你心里大概什么时间线？' 在结束前定下次跟进时间。1 小时内发出演示链接与简述模板。",
    },
    render: ({ t, locale, prospect }) => (
      <div className="text-center max-w-4xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-accent-deep)]">
          {t("Next step", "下一步")}
        </p>
        <h2 className="mt-8 font-display text-5xl md:text-7xl lg:text-8xl font-semibold tracking-normal leading-[1.02]">
          {prospect.product ? (
            <>
              {t("Let's plan", "一起规划")}
              <br />
              <span className="text-[var(--color-accent-deep)]">{prospect.product}.</span>
            </>
          ) : (
            <>
              {t("Send the", "把项目")}
              <br />
              <span className="text-[var(--color-accent-deep)]">{t("brief.", "简述发来。")}</span>
            </>
          )}
        </h2>
        <p className="mt-8 text-lg text-[var(--color-ink-500)]">
          {t("Reply within one business day · Hong Kong UTC+8.", "1 个工作日内回复 · 香港 UTC+8。")}
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <a
            href="mailto:hi@mimofb.com"
            className="rounded-lg bg-[var(--color-paper-soft)] border border-[var(--color-ink-100)] hover:border-[var(--color-accent)] transition-colors p-5 flex items-center gap-4"
          >
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
              <Mail className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                {t("Email", "邮箱")}
              </p>
              <p className="font-display text-lg font-semibold truncate">hi@mimofb.com</p>
            </div>
          </a>
          <WeChatCard t={t} />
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
