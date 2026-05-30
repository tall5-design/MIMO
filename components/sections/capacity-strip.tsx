"use client";

import { Calendar, ShieldCheck, Users } from "lucide-react";
import { FadeIn } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";
import { openCalModal } from "@/components/cal-modal";

export function CapacityStrip({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).capacity;
  return (
    <section className="relative py-12 md:py-14 bg-[var(--color-ink-900)] text-[var(--color-paper)] overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 30%, rgba(5,206,120,0.38), transparent 50%), radial-gradient(circle at 90% 70%, rgba(14,165,233,0.22), transparent 50%)",
        }}
      />
      <div className="container-x relative">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-6 rounded-lg bg-white/5 ring-1 ring-white/10 px-6 md:px-8 py-6 md:py-7">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink-900)]">
                <Calendar className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent)] font-medium">
                  {copy.current}
                </p>
                <p className="mt-0.5 text-[14px] sm:text-base font-medium">
                  {copy.onboarding} <span className="font-display font-semibold text-[var(--color-paper)]">{copy.campaignsPerQuarter}</span>
                </p>
              </div>
            </div>

            <div className="hidden md:block h-10 w-px bg-white/10" />

            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-[var(--color-paper)]">
                <Users className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-200)] font-medium">
                  {copy.quarter}
                </p>
                <p className="mt-0.5 text-[14px] sm:text-base font-medium">
                  <span className="inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)] mr-2 align-middle" />
                  <span className="font-display font-semibold text-[var(--color-paper)]">2</span> {copy.remaining}
                </p>
              </div>
            </div>

            <div className="hidden md:block h-10 w-px bg-white/10" />

            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-[var(--color-paper)]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-normal text-[var(--color-ink-200)] font-medium">
                  {copy.guarantee}
                </p>
                <p className="mt-0.5 text-[14px] sm:text-base font-medium">
                  {copy.guaranteeText}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={openCalModal}
              className="md:ml-auto inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink-900)] px-6 h-11 text-[14px] font-semibold hover:-translate-y-0.5 transition-transform"
            >
              {copy.cta}
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
