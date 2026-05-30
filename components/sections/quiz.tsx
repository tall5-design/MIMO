"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { motion, FadeIn } from "@/components/motion";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

type Step = 0 | 1 | 2 | 3;

export function Quiz({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).quiz;
  const [step, setStep] = useState<Step>(0);
  const [a1, setA1] = useState<string | null>(null);
  const [a2, setA2] = useState<string | null>(null);
  const [a3, setA3] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  function next() {
    if (step === 3) return;
    setStep((s) => ((s + 1) as Step));
  }
  function back() {
    if (step === 0) return;
    setStep((s) => ((s - 1) as Step));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Qualifier quiz lead",
          email,
          stage: a1 ?? "",
          category: a2 ?? "",
          budget: a3 ?? "",
          message: `Qualifier quiz: stage=${a1}, category=${a2}, budget=${a3}`,
        }),
      });
    } catch {
      // noop
    }
    setSending(false);
    setDone(true);
  }

  const pct = ((step + (done ? 1 : 0)) / 4) * 100;

  return (
    <section id="quiz" className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl mx-auto text-center">
          <span className="chip chip-green">
            <Sparkles className="h-3 w-3" />
            {copy.chip}
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-normal text-[var(--color-ink-900)]">
            {copy.title}
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            {copy.intro}
          </p>
        </FadeIn>

        <FadeIn className="mt-12 max-w-2xl mx-auto" delay={1}>
          <div className="rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] overflow-hidden">
            <div className="h-1 bg-[var(--color-ink-50)]">
              <motion.div
                initial={false}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                className="h-full bg-[var(--color-accent)]"
              />
            </div>

            <div className="p-6 md:p-8 min-h-[360px]">
              <AnimatePresence mode="wait">
                {!done && step === 0 ? (
                  <QuizStep key="q1" title={copy.questions[0]} options={copy.options[0]} selected={a1} onPick={(v) => { setA1(v); next(); }} locale={locale} />
                ) : null}
                {!done && step === 1 ? (
                  <QuizStep key="q2" title={copy.questions[1]} options={copy.options[1]} selected={a2} onPick={(v) => { setA2(v); next(); }} locale={locale} />
                ) : null}
                {!done && step === 2 ? (
                  <QuizStep key="q3" title={copy.questions[2]} options={copy.options[2]} selected={a3} onPick={(v) => { setA3(v); next(); }} locale={locale} />
                ) : null}
                {!done && step === 3 ? (
                  <motion.form
                    key="email"
                    onSubmit={submit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                      {locale === "zh" ? "第 4 / 4 步" : "Step 4 of 4"}
                    </p>
                    <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                      {copy.emailTitle}
                    </h3>
                    <p className="mt-2 text-[14px] text-[var(--color-ink-500)]">
                      {copy.emailIntro}
                    </p>
                    <Input
                      type="email"
                      required
                      placeholder={copy.emailPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-5"
                    />
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={back}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ink-50)] text-[var(--color-ink-700)] px-4 h-11 text-[13px] font-medium hover:bg-[var(--color-ink-100)]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        {getSiteCopy(locale).common.back}
                      </button>
                      <button
                        type="submit"
                        disabled={sending}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-5 h-11 text-[13px] font-semibold hover:bg-[var(--color-ink-700)] disabled:opacity-50"
                      >
                        {sending ? getSiteCopy(locale).common.sending : <>{copy.submit} <ArrowRight className="h-4 w-4" /></>}
                      </button>
                    </div>
                  </motion.form>
                ) : null}
                {done ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                      {copy.doneTitle}
                    </h3>
                    <p className="mt-2 text-[14px] text-[var(--color-ink-500)]">
                      {copy.summaryLabels[0]}: <span className="font-semibold text-[var(--color-ink-900)]">{a1}</span> · {copy.summaryLabels[1]}: <span className="font-semibold text-[var(--color-ink-900)]">{a2}</span> · {copy.summaryLabels[2]}: <span className="font-semibold text-[var(--color-ink-900)]">{a3}</span>
                    </p>
                    <p className="mt-3 text-[13px] text-[var(--color-ink-500)]">
                      {copy.doneBody}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function QuizStep({
  title,
  options,
  selected,
  onPick,
  locale,
}: {
  title: string;
  options: readonly string[];
  selected: string | null;
  onPick: (v: string) => void;
  locale: Locale;
}) {
  const common = getSiteCopy(locale).common;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
        {common.question}
      </p>
      <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
        {title}
      </h3>
      <ul className="mt-6 space-y-2">
        {options.map((o) => {
          const isSelected = selected === o;
          return (
            <li key={o}>
              <button
                type="button"
                onClick={() => onPick(o)}
                className={cn(
                  "w-full text-left rounded-xl border px-4 py-3 text-[14px] font-medium transition-colors flex items-center justify-between",
                  isSelected
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-tint)] text-[var(--color-accent-deep)]"
                    : "border-[var(--color-ink-100)] bg-[var(--color-paper)] text-[var(--color-ink-900)] hover:border-[var(--color-ink-900)]",
                )}
              >
                {o}
                <ArrowRight className="h-4 w-4 text-[var(--color-ink-500)]" />
              </button>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}
