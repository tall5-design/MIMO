"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { motion } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

type Event = {
  brand: string;
  product: string;
  amount: string;
  image: string;
};

const EVENTS: Event[] = [
  { brand: "CZUR", product: "ET MAX · Book Scanner", amount: "$1,129,386", image: "/gator/image10.png" },
  { brand: "Lofree", product: "Flow 2 · Keyboard", amount: "$1,036,106", image: "/gator/image11.png" },
  { brand: "VIZO", product: "Z1 Pro · AR Glasses", amount: "$662,609", image: "/gator/image9.png" },
  { brand: "Aura Mate", product: "Pro · Document Scanner", amount: "$675,448", image: "/gator/image22.png" },
  { brand: "Funxim", product: "Wireless Charging Pad", amount: "$522,327", image: "/gator/image25.png" },
  { brand: "Fancy Pro", product: "Webcam & Presenter", amount: "$372,872", image: "/gator/image33.png" },
];

const SHOW_AFTER_MS = 9000;
const CYCLE_MS = 7000;
const DISPLAY_MS = 5500;
const DISMISSED_KEY = "mimo-proof-dismissed";

export function SocialProof({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).socialProof;
  const [visible, setVisible] = useState(false);
  const [idx, setIdx] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
    try {
      const d = sessionStorage.getItem(DISMISSED_KEY);
      if (d === "1") setDismissed(true);
    } catch {
      // noop
    }
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (dismissed) return;
    const first = setTimeout(() => setVisible(true), SHOW_AFTER_MS);
    return () => clearTimeout(first);
  }, [dismissed]);

  useEffect(() => {
    if (!visible) return;
    let hideT: ReturnType<typeof setTimeout>;
    let nextT: ReturnType<typeof setTimeout>;

    const tick = () => {
      hideT = setTimeout(() => {
        setVisible(false);
        nextT = setTimeout(() => {
          setIdx((p) => (p + 1) % EVENTS.length);
          setVisible(true);
        }, 600);
      }, DISPLAY_MS);
    };
    tick();

    const interval = setInterval(tick, CYCLE_MS);
    return () => {
      clearInterval(interval);
      clearTimeout(hideT);
      clearTimeout(nextT);
    };
  }, [visible]);

  function dismiss() {
    setVisible(false);
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // noop
    }
  }

  if (dismissed) return null;

  const e = EVENTS[idx];

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 left-4 z-40 pointer-events-none hidden sm:block"
    >
      <AnimatePresence>
        {visible ? (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-lg bg-[var(--color-paper)] border border-[var(--color-ink-100)] shadow-[var(--shadow-lift)] p-3 pr-4 max-w-[340px]"
          >
            <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-[var(--color-paper-soft)] shrink-0">
              <Image
                src={e.image}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)] flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3" />
                {copy.label}
              </p>
              <p className="mt-0.5 text-[13px] font-semibold text-[var(--color-ink-900)] truncate">
                {e.brand} · {e.amount}
              </p>
              <p className="text-[11px] text-[var(--color-ink-400)] truncate">
                {e.product}
              </p>
            </div>
            <button
              type="button"
              aria-label={getSiteCopy(locale).common.dismiss}
              onClick={dismiss}
              className="grid h-6 w-6 place-items-center rounded-full text-[var(--color-ink-400)] hover:text-[var(--color-ink-900)] hover:bg-[var(--color-ink-50)] transition-colors shrink-0"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
