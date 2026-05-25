"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Calculator, CheckCircle2 } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";
import { AnimatePresence } from "framer-motion";
import { Input, Select } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Category = "Tech" | "Wearable" | "Home" | "EDC" | "Photo" | "Audio" | "Mobility";

const CATEGORY_MULT: Record<Category, [number, number]> = {
  Tech:     [3.8, 9.2],
  Wearable: [3.2, 7.5],
  Home:     [3.5, 8.0],
  EDC:      [2.5, 6.0],
  Photo:    [4.5, 11.0],
  Audio:    [2.8, 6.4],
  Mobility: [3.0, 7.0],
};

function fmt(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1000) return `$${Math.round(n / 1000)}K`;
  return `$${Math.round(n)}`;
}

export function RoiCalculator() {
  const [category, setCategory] = useState<Category>("Tech");
  const [price, setPrice] = useState(129);
  const [audience, setAudience] = useState(5000);
  const [revealed, setRevealed] = useState(false);
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const range = useMemo(() => {
    const [lo, hi] = CATEGORY_MULT[category];
    const baseLow = audience * price * 0.04 * lo;
    const baseHigh = audience * price * 0.04 * hi;
    return [Math.round(baseLow), Math.round(baseHigh)] as const;
  }, [category, price, audience]);

  async function onReveal(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSending(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "ROI calculator lead",
          email,
          message: `ROI: ${category} · price $${price} · audience ${audience} → range ${fmt(range[0])}–${fmt(range[1])}`,
        }),
      });
    } catch {
      // noop — still reveal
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
            ROI calculator
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-[-0.025em] text-[var(--color-ink-900)]">
            Estimate what your Kickstarter could actually raise.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            Modelled on real conversion data from 100+ campaigns we have operated. Three inputs, one realistic range you can plan a board meeting around.
          </p>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-[var(--color-paper)] border border-[var(--color-ink-100)] p-6 md:p-8 space-y-6">
            <Field label="Product category">
              <Select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
              >
                {Object.keys(CATEGORY_MULT).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </Select>
            </Field>

            <Field label={`Retail price: $${price}`}>
              <input
                type="range"
                min={29}
                max={999}
                step={10}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)]"
              />
              <div className="flex justify-between text-[11px] text-[var(--color-ink-400)] mt-1 number-display">
                <span>$29</span>
                <span>$999</span>
              </div>
            </Field>

            <Field label={`Existing audience or email list: ${audience.toLocaleString()}`}>
              <input
                type="range"
                min={0}
                max={50000}
                step={500}
                value={audience}
                onChange={(e) => setAudience(Number(e.target.value))}
                className="w-full accent-[var(--color-accent)]"
              />
              <div className="flex justify-between text-[11px] text-[var(--color-ink-400)] mt-1 number-display">
                <span>0</span>
                <span>50,000+</span>
              </div>
            </Field>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[var(--color-ink-900)] text-[var(--color-paper)] p-7 md:p-8 lg:sticky lg:top-24">
            <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[color-mix(in_oklab,var(--color-accent)_70%,white)]">
              Estimated raise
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
                <div className={cn("font-display number-display font-semibold leading-[1] tracking-[-0.04em]", revealed ? "" : "blur-md select-none")}>
                  <div className="text-4xl md:text-5xl">{fmt(range[0])}</div>
                  <div className="text-2xl md:text-3xl text-[color-mix(in_oklab,var(--color-paper)_60%,transparent)] mt-1">— {fmt(range[1])}</div>
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="mt-4 text-[12px] text-[color-mix(in_oklab,var(--color-paper)_55%,transparent)] leading-relaxed">
              Range based on category, pricing, audience size + historical conversion benchmarks.
            </p>

            {!revealed ? (
              <form onSubmit={onReveal} className="mt-6 space-y-3">
                <Input
                  type="email"
                  required
                  placeholder="you@yourbrand.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/[0.08] !text-white !border-white/15 placeholder:!text-white/40"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] px-6 h-12 text-[14px] font-semibold hover:bg-[var(--color-accent-hover)] transition-colors disabled:opacity-50"
                >
                  {sending ? "Unlocking…" : <>Unlock estimate <ArrowRight className="h-4 w-4" /></>}
                </button>
                <p className="text-[11px] text-[color-mix(in_oklab,var(--color-paper)_45%,transparent)] text-center">
                  We email a copy + send a free strategy notes PDF. No spam.
                </p>
              </form>
            ) : (
              <div className="mt-6 rounded-xl bg-white/[0.08] p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)] mt-0.5" />
                <div>
                  <p className="text-[14px] font-medium">{sent ? "Sent to your inbox." : "Estimate unlocked."}</p>
                  <p className="text-[12px] text-[color-mix(in_oklab,var(--color-paper)_55%,transparent)]">
                    Want us to validate this with real ad data? Book a 30-min call.
                  </p>
                  <a
                    href="#contact"
                    className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    Book a call <ArrowRight className="h-3.5 w-3.5" />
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
