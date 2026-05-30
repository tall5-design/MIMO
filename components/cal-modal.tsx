"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { motion } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

const CAL_URL = process.env.NEXT_PUBLIC_CAL_URL ?? "https://cal.com/mimo/30min";

let externalOpen: ((v: boolean) => void) | null = null;
export function openCalModal() {
  externalOpen?.(true);
}

export function CalModal({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).calModal;
  const common = getSiteCopy(locale).common;
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    externalOpen = setOpen;
    return () => {
      externalOpen = null;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Focus management: remember the trigger, focus the close button on open,
  // trap Tab inside the dialog, close on Escape, and restore focus on close.
  useEffect(() => {
    if (!open) return;

    previouslyFocused.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusable = root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, iframe, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !root.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-stretch sm:items-center justify-center sm:p-6"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={copy.label}
        >
          <motion.div
            ref={dialogRef}
            initial={{ y: 24, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 24, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl h-full sm:h-[640px] bg-[var(--color-paper)] sm:rounded-lg overflow-hidden border border-[var(--color-ink-100)]"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--color-ink-100)]">
              <p className="text-[13px] font-semibold text-[var(--color-ink-900)]">
                {copy.title}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label={common.close}
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--color-ink-50)] text-[var(--color-ink-500)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <iframe
              src={CAL_URL}
              title="Cal.com scheduling"
              className="w-full h-[calc(100%-49px)] border-0 bg-[var(--color-paper)]"
              loading="lazy"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
