"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { FadeIn, motion } from "@/components/motion";
import { AnimatePresence } from "framer-motion";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSending(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter signup",
          email,
          message: "Subscribed to weekly launch teardowns",
        }),
      });
    } catch {
      // noop
    }
    setSending(false);
    setSent(true);
  }

  return (
    <section
      id="newsletter"
      className="py-20 md:py-28 bg-[var(--color-ink-900)] text-[var(--color-paper)] relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="container-x relative max-w-3xl">
        <FadeIn className="text-center">
          <span className="chip chip-green mx-auto">
            <Mail className="h-3 w-3" />
            Weekly · Free · No fluff
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-[-0.025em]">
            One launch teardown every Friday.
          </h2>
          <p className="mt-4 text-[color-mix(in_oklab,var(--color-paper)_70%,transparent)] text-base md:text-lg">
            Each week we dissect one recent Kickstarter or Indiegogo campaign — what worked, what flopped, what we would copy or avoid. 2,400+ hardware founders read it on Friday morning.
          </p>
        </FadeIn>

        <FadeIn className="mt-10" delay={1}>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mx-auto max-w-md rounded-2xl bg-[var(--color-accent)] text-[var(--color-accent-ink)] p-5 flex items-center gap-3"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <div>
                  <p className="font-semibold text-[14px]">Subscribed.</p>
                  <p className="text-[12px]">First teardown lands next Friday.</p>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mx-auto max-w-lg flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="email"
                  required
                  placeholder="you@yourbrand.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 h-12 rounded-full bg-white/[0.08] border border-white/15 px-5 text-[14px] text-[var(--color-paper)] placeholder:text-[color-mix(in_oklab,var(--color-paper)_40%,transparent)] outline-none focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[color-mix(in_oklab,var(--color-accent)_18%,transparent)]"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="h-12 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] px-6 text-[14px] font-semibold hover:bg-[var(--color-accent-hover)] transition-colors disabled:opacity-50"
                >
                  {sending ? "Subscribing…" : <>Subscribe <ArrowRight className="h-4 w-4" /></>}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="mt-4 text-center text-[11px] text-[color-mix(in_oklab,var(--color-paper)_45%,transparent)]">
            One email per week. Unsubscribe with one click. We never share your email.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
