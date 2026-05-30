"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Calculator, CheckCircle2 } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";
import { AnimatePresence } from "framer-motion";
import { Input, Select } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

type Category = "ConsumerTech" | "DesignProduct" | "SmartHome" | "Wearable" | "LifestyleProduct";

const CATEGORY_LABELS: Record<Locale, Record<Category, string>> = {
  en: {
    ConsumerTech: "Consumer tech",
    DesignProduct: "Design product",
    SmartHome: "Smart home",
    Wearable: "Wearable",
    LifestyleProduct: "Lifestyle product",
  },
  zh: {
    ConsumerTech: "消费科技",
    DesignProduct: "设计产品",
    SmartHome: "智能家居",
    Wearable: "可穿戴",
    LifestyleProduct: "生活方式产品",
  },
};

function recommend(pieces: number, channels: number, localized: boolean) {
  const score = pieces + channels * 2 + (localized ? 4 : 0);
  if (score >= 22) return "Full Service · $8K";
  if (score >= 13) return "Launch Sprint · $3K+";
  return "Launch Audit · $1.5K";
}

export function RoiCalculator({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).roi;
  const [category, setCategory] = useState<Category>("ConsumerTech");
  const [pieces, setPieces] = useState(12);
  const [channels, setChannels] = useState(3);
  const [localized, setLocalized] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const scope = useMemo(
    () => recommend(pieces, channels, localized),
    [pieces, channels, localized],
  );

  async function onReveal(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSending(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Kickstarter scope lead",
          email,
          category,
          message: `Kickstarter launch scope: ${category} · assets ${pieces} · channels ${channels} · localized ${localized ? "yes" : "no"} · recommendation ${scope}`,
        }),
      });
    } catch {
      // still reveal the planning recommendation
    }
    setSending(false);
    setSent(true);
    setRevealed(true);
  }

  return (
    <section id="roi" className="py-20 md:py-28 bg-[var(--color-paper-warm)] border-y border-[var(--color-ink-100)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <Calculator className="h-3 w-3" />
            {copy.chip}
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-normal text-[var(--color-ink-900)]">
            {copy.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {copy.intro}
          </p>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7 rounded-lg bg-[var(--color-paper)] border border-[var(--color-ink-100)] p-6 md:p-8 space-y-6">
            <Field label={copy.category}>
              <Select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
              >
                {Object.keys(CATEGORY_LABELS.en).map((c) => (
                  <option key={c} value={c}>{CATEGORY_LABELS[locale][c as Category]}</option>
                ))}
              </Select>
            </Field>

            <Field label={`${copy.retailPrice}: ${pieces}`}>
              <input
                type="range"
                min={4}
                max={36}
                step={2}
                value={pieces}
                onChange={(e) => setPieces(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)]"
              />
              <div className="flex justify-between text-[11px] text-[var(--color-ink-500)] mt-1 number-display">
                <span>4</span>
                <span>36+</span>
              </div>
            </Field>

            <Field label={`${copy.audience}: ${channels}`}>
              <input
                type="range"
                min={1}
                max={6}
                step={1}
                value={channels}
                onChange={(e) => setChannels(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)]"
              />
              <div className="flex justify-between text-[11px] text-[var(--color-ink-500)] mt-1 number-display">
                <span>1</span>
                <span>6</span>
              </div>
            </Field>

            <label className="flex items-center justify-between gap-4 rounded-lg border border-[var(--color-ink-100)] p-4">
              <span className="text-[13px] font-semibold text-[var(--color-ink-700)]">
                {locale === "zh" ? "需要中英文内容" : "Needs English and Chinese copy"}
              </span>
              <input
                type="checkbox"
                checked={localized}
                onChange={(e) => setLocalized(e.target.checked)}
                className="h-5 w-5 accent-[var(--color-accent)]"
              />
            </label>
          </div>

          <div className="lg:col-span-5 rounded-lg bg-[var(--color-ink-900)] text-[var(--color-paper)] p-7 md:p-8 lg:sticky lg:top-24">
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[color-mix(in_oklab,var(--color-accent)_70%,white)]">
              {copy.estimated}
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={revealed ? "revealed" : "blurred"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="mt-3"
              >
                <div className={cn("font-display font-semibold leading-tight tracking-normal", revealed ? "" : "blur-md select-none")}>
                  <div className="text-3xl md:text-4xl">{scope}</div>
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="mt-4 text-[12px] text-[color-mix(in_oklab,var(--color-paper)_55%,transparent)] leading-relaxed">
              {copy.rangeNote}
            </p>

            {!revealed ? (
              <form onSubmit={onReveal} className="mt-6 space-y-3">
                <Input
                  type="email"
                  required
                  placeholder={copy.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/[0.08] !text-white !border-white/15 placeholder:!text-white/40"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] px-6 min-h-12 text-[14px] font-semibold hover:bg-[var(--color-accent-hover)] transition-colors disabled:opacity-50"
                >
                  {sending ? copy.unlocking : <>{copy.unlock} <ArrowRight className="h-4 w-4" /></>}
                </button>
                <p className="text-[11px] text-[color-mix(in_oklab,var(--color-paper)_45%,transparent)] text-center">
                  {copy.emailNote}
                </p>
              </form>
            ) : (
              <div className="mt-6 rounded-lg bg-white/[0.08] p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)] mt-0.5" />
                <div>
                  <p className="text-[14px] font-medium">{sent ? copy.sent : copy.unlocked}</p>
                  <p className="text-[12px] text-[color-mix(in_oklab,var(--color-paper)_55%,transparent)]">
                    {copy.validate}
                  </p>
                  <a
                    href={`/${locale}/contact`}
                    className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    {copy.book} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-[var(--color-ink-700)] mb-2">{label}</label>
      {children}
    </div>
  );
}
