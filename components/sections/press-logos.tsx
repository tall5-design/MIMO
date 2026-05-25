import { FadeIn } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

const OUTLETS = [
  "Instagram",
  "TikTok",
  "YouTube Shorts",
  "Reels",
  "Website",
  "Paid social",
  "Google Business",
  "Menus",
  "Sales decks",
  "Email",
  "WeChat",
  "Landing pages",
];

export function PressLogos({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).pressLogos;
  return (
    <section className="py-14 md:py-20 border-y border-[var(--color-ink-100)] bg-[var(--color-paper)]">
      <div className="container-x">
        <FadeIn className="text-center">
          <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-ink-400)]">
            {copy.heading}
          </p>
        </FadeIn>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-10 md:gap-x-12">
          {OUTLETS.map((o) => (
            <span
              key={o}
              className="font-display text-sm sm:text-base md:text-lg font-semibold tracking-normal text-[var(--color-ink-300)] hover:text-[var(--color-ink-900)] transition-colors cursor-default"
            >
              {o}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
