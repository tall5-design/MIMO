"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Mail,
  MessageCircle,
  Rocket,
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
  dict: _dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const slides: SlideDef[] = SLIDES();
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
    <div className="fixed inset-0 z-50 bg-[var(--color-paper)] text-[var(--color-ink-900)] flex flex-col">
      <header className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-6 py-4">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] font-semibold text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]"
        >
          <X className="h-4 w-4" /> Exit deck (Esc)
        </Link>
        <p className="text-[12px] tabular-nums text-[var(--color-ink-500)]">
          {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </p>
      </header>

      <main className="flex-1 grid place-items-center px-6 md:px-16 py-20">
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
              <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--color-accent-deep)] mb-6">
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
              aria-label={`Slide ${idx + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                idx === i
                  ? "w-8 bg-[var(--color-accent)]"
                  : "w-1.5 bg-[var(--color-ink-200)] hover:bg-[var(--color-ink-400)]",
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous"
            disabled={i === 0}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--color-ink-200)] text-[var(--color-ink-700)] hover:border-[var(--color-ink-900)] disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next"
            disabled={i === slides.length - 1}
            className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] hover:bg-[var(--color-ink-700)] disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}

function SLIDES(): SlideDef[] {
  return [
    {
      id: "cover",
      render: () => (
        <div className="text-center">
          <p className="text-[12px] uppercase tracking-[0.18em] font-semibold text-[var(--color-accent-deep)]">
            MIMO · Crowdfunding agency · Hong Kong
          </p>
          <h1 className="mt-8 font-display text-[80px] md:text-[140px] font-semibold leading-[0.92] tracking-[-0.04em]">
            We launch
            <br />
            <span className="text-[var(--color-accent)]">$1M+</span> hardware
            <br />
            campaigns.
          </h1>
          <p className="mt-10 text-xl md:text-2xl text-[var(--color-ink-500)]">
            Since 2016 · $30M+ raised · 100+ campaigns
          </p>
        </div>
      ),
    },
    {
      id: "scorecard",
      kicker: "Eight-year scorecard",
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] leading-[1.05]">
            Receipts, not promises.
          </h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { v: "$30M+", l: "Pledged across all campaigns" },
              { v: "100+", l: "Campaigns operated" },
              { v: "5", l: "Campaigns over $1M each" },
              { v: "$10M+", l: "Meta & Google ad spend" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-[var(--color-ink-100)] p-7">
                <p className="font-display text-5xl md:text-6xl font-semibold number-display tracking-[-0.04em] text-[var(--color-accent-deep)]">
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
      id: "wins",
      kicker: "Million-dollar club",
      render: () => {
        const wins = [
          { name: "CZUR ET Max", tag: "Pro book scanner", amt: "$1,129,386", img: "/gator/image10.png" },
          { name: "Lofree Flow 2", tag: "Mechanical keyboard", amt: "$1,036,106", img: "/gator/image11.png" },
          { name: "VIZO Z1 Pro", tag: "AR glasses", amt: "$662,609", img: "/gator/image9.png" },
        ];
        return (
          <div>
            <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-[-0.03em]">
              Recent wins we ran end-to-end.
            </h2>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {wins.map((w) => (
                <div key={w.name} className="rounded-2xl border border-[var(--color-ink-100)] overflow-hidden">
                  <div className="relative aspect-[16/10] bg-[var(--color-paper-soft)]">
                    <Image src={w.img} alt={w.name} fill sizes="33vw" className="object-cover" />
                  </div>
                  <div className="p-5 border-t border-[var(--color-ink-100)]">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-400)] font-semibold">{w.tag}</p>
                    <p className="mt-1 font-display text-2xl font-semibold">{w.name}</p>
                    <p className="mt-2 font-display text-3xl number-display font-semibold text-[var(--color-accent-deep)]">{w.amt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      },
    },
    {
      id: "why",
      kicker: "Why founders pick us",
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-[-0.03em]">
            Six reasons. Five take you minutes to verify.
          </h2>
          <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5 text-lg md:text-xl">
            {[
              "5 campaigns over $1M each · $30M+ raised",
              "Refund clause if pre-launch data is weak",
              "8 weeks to launch, not 8 months",
              "$10M+ ad spend on Meta + Google, warmed accounts",
              "2022 IGG Best Copywriting Award · invited to CES",
              "You always own every account",
            ].map((r) => (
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
      kicker: "How a launch runs",
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-[-0.03em]">
            Five gates. Each unlocks the next.
          </h2>
          <ol className="mt-10 grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { n: "01", t: "Validate", d: "Market + go/no-go" },
              { n: "02", t: "Position", d: "Pricing + tiers" },
              { n: "03", t: "Build", d: "Page + creative" },
              { n: "04", t: "Launch", d: "War room day 1" },
              { n: "05", t: "Scale", d: "Late-pledge + ship" },
            ].map((s) => (
              <li key={s.n} className="rounded-2xl border border-[var(--color-ink-100)] p-6">
                <p className="font-display text-3xl font-semibold text-[var(--color-ink-200)]">{s.n}</p>
                <p className="mt-3 font-display text-xl font-semibold">{s.t}</p>
                <p className="mt-1 text-[14px] text-[var(--color-ink-500)]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    {
      id: "pillars",
      kicker: "Three pillars · one team",
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-[-0.03em]">
            We staff all three. No hand-off, no excuses.
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { t: "Creative", d: "Page + hero film + ad creative + EDMs" },
              { t: "Ads", d: "$10M+ spent · Meta · Google · TikTok · Reddit" },
              { t: "PR", d: "300+ outlets · 1,200+ vetted creators" },
            ].map((p) => (
              <div key={p.t} className="rounded-2xl bg-[var(--color-ink-900)] text-[var(--color-paper)] p-7">
                <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-accent)]">Pillar</p>
                <p className="mt-3 font-display text-3xl font-semibold">{p.t}</p>
                <p className="mt-3 text-[15px] text-[color-mix(in_oklab,var(--color-paper)_70%,transparent)]">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "guarantee",
      kicker: "The bet we make",
      render: () => (
        <div className="text-center max-w-4xl mx-auto">
          <Award className="h-12 w-12 text-[var(--color-accent)] mx-auto" />
          <h2 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] leading-[1.05]">
            We test before you scale.
            <br />
            Or you don&apos;t pay.
          </h2>
          <p className="mt-8 text-xl md:text-2xl text-[var(--color-ink-500)] leading-relaxed">
            $200–$2,000 in real ad testing. If signal is weak we recommend no-launch and refund unused fees. Bar is your campaign winning, not our invoice clearing.
          </p>
        </div>
      ),
    },
    {
      id: "rolodex",
      kicker: "The moat — eight years of relationships",
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-[-0.03em]">
            Our real product is the rolodex.
          </h2>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-[15px]">
            {[
              ["Platform reps", "Direct lines into KS + IGG"],
              ["Tech press", "300+ vetted outlets"],
              ["Creators", "1,200+ rated by category"],
              ["Newsletter ops", "80+ niche newsletters"],
              ["Factories", "Shenzhen + Dongguan"],
              ["BackerKit + 3PL", "Certified · freight ready"],
              ["Warmed ad accounts", "$10M+ spend history"],
              ["Legal + finance", "HK / US / EU"],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-[var(--color-ink-100)] p-5">
                <p className="font-semibold text-[var(--color-ink-900)]">{t}</p>
                <p className="mt-1 text-[13px] text-[var(--color-ink-500)]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "process-cost",
      kicker: "Pricing · transparent up front",
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-[-0.03em]">
            Three ways to engage.
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { n: "Audit", p: "$1,500", per: "one-time", d: "Written go/no-go in 7 days." },
              { n: "Pre-launch", p: "$10k+", per: "monthly", d: "List, page, ad creative.", hot: true },
              { n: "Full campaign", p: "Revenue share", per: "perf", d: "We win when you win." },
            ].map((t) => (
              <div
                key={t.n}
                className={cn(
                  "rounded-2xl p-7",
                  t.hot
                    ? "bg-[var(--color-ink-900)] text-[var(--color-paper)]"
                    : "border border-[var(--color-ink-100)]",
                )}
              >
                <p className="font-display text-2xl font-semibold">{t.n}</p>
                <p className={cn("mt-3 font-display text-4xl font-semibold number-display", t.hot ? "text-[var(--color-accent)]" : "")}>
                  {t.p}
                </p>
                <p className={cn("mt-1 text-[12px] uppercase tracking-[0.14em] font-semibold", t.hot ? "text-[color-mix(in_oklab,var(--color-paper)_60%,transparent)]" : "text-[var(--color-ink-400)]")}>
                  {t.per}
                </p>
                <p className={cn("mt-4 text-[14px]", t.hot ? "text-[color-mix(in_oklab,var(--color-paper)_75%,transparent)]" : "text-[var(--color-ink-500)]")}>
                  {t.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "capacity",
      kicker: "Real-time inventory",
      render: () => (
        <div className="text-center max-w-3xl mx-auto">
          <Rocket className="h-12 w-12 text-[var(--color-accent)] mx-auto" />
          <h2 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] leading-[1.05]">
            We onboard
            <br />
            <span className="text-[var(--color-accent)]">4 new campaigns</span>
            <br />
            per quarter.
          </h2>
          <p className="mt-8 text-xl text-[var(--color-ink-500)]">
            <span className="text-[var(--color-ink-900)] font-semibold">2 slots</span> remaining this quarter.
          </p>
        </div>
      ),
    },
    {
      id: "questions",
      kicker: "What we will ask you",
      render: () => (
        <div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-[-0.03em]">
            Three questions decide if we are a fit.
          </h2>
          <ul className="mt-12 space-y-6">
            {[
              "Where is your product today — idea, prototype, or manufacturing ready?",
              "What category — consumer electronics, geek, photo, outdoor, wearable, audio?",
              "What is your marketing budget range — under $10k, $10–50k, $50–200k, or revenue share?",
            ].map((q, i) => (
              <li key={q} className="flex items-baseline gap-4 text-2xl md:text-3xl">
                <span className="font-display text-3xl md:text-4xl font-semibold text-[var(--color-accent)] number-display">
                  0{i + 1}
                </span>
                <span className="text-[var(--color-ink-700)] leading-snug">{q}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "cta",
      kicker: "Next step",
      render: () => (
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="font-display text-6xl md:text-8xl font-semibold tracking-[-0.04em] leading-[0.95]">
            Let&apos;s build
            <br />
            your launch.
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Contact icon={<Mail className="h-5 w-5" />} label="Email" value="hi@mimofb.com" />
            <Contact icon={<MessageCircle className="h-5 w-5" />} label="WeChat" value="alligator003" />
            <Contact icon={<ArrowRight className="h-5 w-5" />} label="Quiz" value="3 questions · 60s" />
          </div>
        </div>
      ),
    },
  ];
}

function Contact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-[var(--color-ink-900)] text-[var(--color-paper)] p-6 flex items-center gap-4">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
        {icon}
      </span>
      <div className="text-left">
        <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[color-mix(in_oklab,var(--color-paper)_60%,transparent)]">
          {label}
        </p>
        <p className="font-display text-xl font-semibold">{value}</p>
      </div>
    </div>
  );
}

// Suppress unused import warnings used inside slide closures
void ArrowLeft;
