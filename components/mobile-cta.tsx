"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";
import { openCalModal } from "@/components/cal-modal";

export function MobileCta({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).mobileCta;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="lg:hidden fixed bottom-3 left-3 right-3 z-30"
        >
          <div className="rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] p-1.5 flex items-center gap-1.5 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.35)]">
            <a
              href="weixin://"
              aria-label={copy.wechat}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.08]"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={openCalModal}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] h-11 px-5 text-[14px] font-semibold"
            >
              {copy.cta}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
