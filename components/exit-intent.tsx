"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Download, X } from "lucide-react";
import { motion } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

const KEY = "mimo-exit-intent-dismissed";

export function ExitIntent({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).exitIntent;
  const common = getSiteCopy(locale).common;
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
    try {
      if (sessionStorage.getItem(KEY) === "1") setDismissed(true);
    } catch {
      // noop
    }
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (dismissed) return;

    let triggered = false;
    function trigger() {
      if (triggered) return;
      triggered = true;
      setShow(true);
    }
    // Desktop: exit-intent via cursor leaving the top of the viewport.
    function onLeave(e: MouseEvent) {
      if (e.clientY <= 6 && e.relatedTarget == null) trigger();
    }
    // Touch devices have no mouseout: fall back to a deep-scroll signal
    // (read most of the page, then start scrolling back up).
    let lastY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const depth = max > 0 ? y / max : 0;
      if (depth >= 0.65 && y < lastY - 24) trigger();
      lastY = y;
    }
    // Fire after 18s minimum to avoid immediate trigger
    const t = setTimeout(() => {
      document.addEventListener("mouseout", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
    }, 18_000);

    return () => {
      clearTimeout(t);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("scroll", onScroll);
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
    if (!email || submitting) return;
    setError(false);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Exit-intent lead",
          email,
          message:
            locale === "zh"
              ? "索取内容简报清单"
              : "Requested content brief checklist",
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setSent(true);
      setTimeout(dismiss, 2200);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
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
          aria-label={copy.aria}
          onClick={dismiss}
        >
          <motion.div
            initial={{ y: 16, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 16, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-[var(--color-paper)] rounded-lg border border-[var(--color-ink-100)] overflow-hidden"
          >
            <button
              type="button"
              aria-label={common.close}
              onClick={dismiss}
              className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--color-ink-50)] text-[var(--color-ink-500)] z-10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-7 sm:p-8">
              {sent ? (
                <>
                  <div className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                    <Download className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-normal">
                    {copy.sentTitle}
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-500)]">
                    {copy.sentBody}
                  </p>
                </>
              ) : (
                <>
                  <div className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                    <Download className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
                    {copy.before}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold tracking-normal">
                    {copy.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                    {copy.body}
                  </p>
                  <form onSubmit={onSubmit} className="mt-5 flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      required
                      disabled={submitting}
                      placeholder={copy.placeholder}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(false);
                      }}
                      className="flex-1 h-11 rounded-full bg-[var(--color-paper)] border border-[var(--color-ink-200)] px-4 text-[14px] outline-none focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[color-mix(in_oklab,var(--color-accent)_18%,transparent)] disabled:opacity-60"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="h-11 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-5 text-[14px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting
                        ? locale === "zh"
                          ? "提交中…"
                          : "Sending…"
                        : copy.submit}
                    </button>
                  </form>
                  {error ? (
                    <p
                      role="alert"
                      className="mt-3 text-[12px] font-medium text-[var(--color-error,#dc2626)]"
                    >
                      {locale === "zh"
                        ? "提交失败，请稍后重试或直接发邮件给我们。"
                        : "Something went wrong. Please try again or email us directly."}
                    </p>
                  ) : (
                    <p className="mt-3 text-[11px] text-[var(--color-ink-500)]">
                      {copy.note}
                    </p>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
