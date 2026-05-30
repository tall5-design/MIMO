"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Mail, MessageCircle, X } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { motion } from "@/components/motion";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

const WECHAT_ID = "alligator003";
const EMAIL = "hi@mimofb.com";

export function FloatingDock({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).floatingDock;
  const common = getSiteCopy(locale).common;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!scrolled) return null;

  return (
    <div className="hidden lg:flex fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex-col items-end gap-3">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={{ duration: 0.18, ease: [0.25, 1, 0.5, 1] }}
            className="rounded-lg bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.22)] p-2 min-w-[220px]"
          >
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-[var(--color-ink-50)] transition-colors"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                <Mail className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-500)] font-medium">
                  {common.email}
                </p>
                <p className="text-[13px] font-medium text-[var(--color-ink-900)] truncate">
                  {EMAIL}
                </p>
              </div>
            </a>
            <a
              href={`weixin://dl/chat?${WECHAT_ID}`}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-[var(--color-ink-50)] transition-colors"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[color-mix(in_oklab,var(--color-ink-700)_15%,white)] text-[var(--color-ink-900)]">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-500)] font-medium">
                  {common.wechat}
                </p>
                <p className="text-[13px] font-medium text-[var(--color-ink-900)] truncate">
                  {WECHAT_ID}
                </p>
              </div>
            </a>
            <a
              href={`/${locale}/contact#contact-form`}
              onClick={() => setOpen(false)}
              className="mt-1 block rounded-xl bg-[var(--color-ink-900)] text-[var(--color-paper)] text-center text-[13px] font-medium px-3 py-2.5"
            >
              {copy.contactForm}
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={common.backToTop}
          className="grid h-12 w-12 place-items-center rounded-full bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] text-[var(--color-ink-700)] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 transition-transform"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? copy.closeMenu : copy.openMenu}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-5 h-12 text-[14px] font-medium shadow-[0_8px_24px_-8px_rgba(5,206,120,0.55)] transition-transform hover:-translate-y-0.5",
            open
              ? "bg-[var(--color-ink-900)] text-[var(--color-paper)]"
              : "bg-[var(--color-accent)] text-[var(--color-paper)]",
          )}
        >
          {open ? (
            <>
              <X className="h-4 w-4" />
              {copy.close}
            </>
          ) : (
            <>
              <MessageCircle className="h-4 w-4" />
              {copy.open}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
