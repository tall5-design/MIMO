"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion, FadeIn } from "@/components/motion";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Tier = {
  name: string;
  price: number;
  retail: number;
  perks: string[];
  cap?: number;
  fundedPct: number;
};

const TIERS: Tier[] = [
  {
    name: "Super Early Bird",
    price: 129,
    retail: 249,
    perks: ["1× unit", "Free worldwide shipping", "Early-bird pricing", "First 200 backers only"],
    cap: 200,
    fundedPct: 100,
  },
  {
    name: "Kickstarter Special",
    price: 159,
    retail: 249,
    perks: ["1× unit", "Free worldwide shipping", "Limited to 1,000 units"],
    cap: 1000,
    fundedPct: 78,
  },
  {
    name: "Double Pack",
    price: 299,
    retail: 498,
    perks: ["2× units", "Save $200 vs retail", "Free shipping", "Includes premium case"],
    fundedPct: 42,
  },
  {
    name: "Family 4-Pack",
    price: 549,
    retail: 996,
    perks: ["4× units", "Save $450 vs retail", "Free shipping", "Priority production"],
    fundedPct: 18,
  },
];

export function PledgeDemo() {
  const [selected, setSelected] = useState(1);
  const tier = TIERS[selected];

  return (
    <section className="py-20 md:py-28 bg-[var(--color-ink-900)] text-[var(--color-paper)] relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="container-x relative">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <Sparkle />
            Live demo · How we structure pledge tiers
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-[-0.03em]">
            Click a tier. See how
            <br />
            we engineer a campaign.
          </h2>
          <p className="mt-4 text-[var(--color-ink-300)] text-base md:text-lg leading-relaxed max-w-xl">
            Pledge tiers are not pricing — they are conversion mechanics. Early-bird scarcity, anchor pricing, save-vs-retail framing, bulk multipliers. This is what a real campaign page looks like once we have laid it out.
          </p>
        </FadeIn>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Tier list */}
          <div className="lg:col-span-7 space-y-3">
            {TIERS.map((t, i) => {
              const active = i === selected;
              const sold = Math.round((t.cap ?? 1) * (t.fundedPct / 100));
              return (
                <motion.button
                  key={t.name}
                  type="button"
                  onClick={() => setSelected(i)}
                  whileHover={{ y: -2 }}
                  className={cn(
                    "w-full text-left rounded-2xl p-5 md:p-6 transition-colors duration-200 cursor-pointer border",
                    active
                      ? "bg-[var(--color-accent)] border-[var(--color-accent)] text-[var(--color-accent-ink)]"
                      : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08] text-[var(--color-paper)]",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={cn("text-[11px] uppercase tracking-[0.14em] font-semibold", active ? "text-[var(--color-accent-ink)]/70" : "text-[var(--color-ink-300)]")}>
                        Pledge {t.cap ? `· Limited ${t.cap}` : "· Unlimited"}
                      </p>
                      <h3 className={cn("mt-1 font-display text-lg md:text-xl font-semibold", active ? "text-[var(--color-accent-ink)]" : "text-[var(--color-paper)]")}>
                        {t.name}
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={cn("font-display text-2xl md:text-3xl font-semibold number-display", active ? "text-[var(--color-accent-ink)]" : "text-[var(--color-paper)]")}>
                        ${t.price}
                      </p>
                      <p className={cn("text-[11px] line-through number-display", active ? "text-[var(--color-accent-ink)]/60" : "text-[var(--color-ink-400)]")}>
                        ${t.retail}
                      </p>
                    </div>
                  </div>

                  {t.cap ? (
                    <div className="mt-4">
                      <div className="flex justify-between text-[11px] mb-1.5">
                        <span className={cn("font-medium uppercase tracking-[0.12em]", active ? "text-[var(--color-accent-ink)]/80" : "text-[var(--color-ink-300)]")}>
                          {sold.toLocaleString()} / {t.cap.toLocaleString()} claimed
                        </span>
                        <span className={cn("font-semibold number-display", active ? "text-[var(--color-accent-ink)]" : "text-[var(--color-accent)]")}>
                          {t.fundedPct}%
                        </span>
                      </div>
                      <div className={cn("h-1.5 rounded-full overflow-hidden", active ? "bg-[var(--color-accent-ink)]/15" : "bg-white/10")}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${t.fundedPct}%` }}
                          transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
                          className={cn("h-full rounded-full", active ? "bg-[var(--color-accent-ink)]" : "bg-[var(--color-accent)]")}
                        />
                      </div>
                    </div>
                  ) : null}
                </motion.button>
              );
            })}
          </div>

          {/* Selected tier detail */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[var(--color-paper)] text-[var(--color-ink-900)] p-7 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                >
                  <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-accent-deep)]">
                    Your pledge
                  </p>
                  <h4 className="mt-1 font-display text-2xl md:text-3xl font-semibold tracking-tight">
                    {tier.name}
                  </h4>
                  <div className="mt-4 flex items-baseline gap-3">
                    <p className="font-display text-4xl md:text-5xl font-semibold number-display">
                      ${tier.price}
                    </p>
                    <p className="text-[var(--color-ink-400)] line-through number-display">
                      ${tier.retail}
                    </p>
                    <p className="ml-auto chip chip-green">
                      Save ${tier.retail - tier.price}
                    </p>
                  </div>
                  <ul className="mt-6 space-y-2.5 border-t border-[var(--color-ink-100)] pt-5">
                    {tier.perks.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[14px] text-[var(--color-ink-700)]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-6 h-12 text-[14px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
                  >
                    Pledge ${tier.price} on Kickstarter
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="mt-3 text-[11px] text-[var(--color-ink-400)] text-center">
                    Demo only · Real campaigns we run convert at 3–8% of clicks.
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
