"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Download, X } from "lucide-react";
import { motion } from "@/components/motion";

const KEY = "mimo-exit-intent-dismissed";

export function ExitIntent() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY) === "1") setDismissed(true);
    } catch {
      // noop
    }
  }, []);

  useEffect(() => {
    if (dismissed) return;

    let triggered = false;
    function onLeave(e: MouseEvent) {
      if (triggered) return;
      if (e.clientY <= 6 && e.relatedTarget == null) {
        triggered = true;
        setShow(true);
      }
    }
    // Fire after 18s minimum to avoid immediate trigger
    const t = setTimeout(() => {
      document.addEventListener("mouseout", onLeave);
    }, 18_000);

    return () => {
      clearTimeout(t);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [dismissed]);

  function dismiss() {
    setShow(false);
    setDismissed(true);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // noop
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Exit-intent lead",
          email,
          message: "Requested pre-launch checklist PDF",
        }),
      });
    } catch {
      // noop
    }
    setSent(true);
    setTimeout(dismiss, 2200);
  }

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[85] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Free pre-launch checklist"
          onClick={dismiss}
        >
          <motion.div
            initial={{ y: 16, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 16, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-[var(--color-paper)] rounded-2xl border border-[var(--color-ink-100)] overflow-hidden"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={dismiss}
              className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--color-ink-50)] text-[var(--color-ink-500)] z-10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-7 sm:p-8">
              {sent ? (
                <>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                    <Download className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">
                    Checklist on its way.
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-500)]">
                    Check your inbox in the next minute.
                  </p>
                </>
              ) : (
                <>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                    <Download className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-accent-deep)]">
                    Before you go
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">
                    Free Kickstarter pre-launch checklist.
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                    The same 47-point checklist we run before every $1M+ campaign. Email it to yourself in one click.
                  </p>
                  <form onSubmit={onSubmit} className="mt-5 flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      required
                      placeholder="you@yourbrand.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 h-11 rounded-full bg-[var(--color-paper)] border border-[var(--color-ink-200)] px-4 text-[14px] outline-none focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[color-mix(in_oklab,var(--color-accent)_18%,transparent)]"
                    />
                    <button
                      type="submit"
                      className="h-11 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-5 text-[14px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
                    >
                      Send me the PDF
                    </button>
                  </form>
                  <p className="mt-3 text-[11px] text-[var(--color-ink-400)]">
                    No spam. One email. Unsubscribe anytime.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
