import { Link2, Mail } from "lucide-react";
import { FadeIn } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";

export function Founder({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).founder;
  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper-warm)] border-y border-[var(--color-ink-100)]">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center max-w-5xl mx-auto">
          <FadeIn className="lg:col-span-5">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-[var(--color-ink-100)]">
              {/* Placeholder portrait — replace /founder.jpg in /public when ready */}
              <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
                <svg viewBox="0 0 200 200" className="h-2/3 w-2/3 text-[var(--color-ink-300)]" aria-hidden="true" focusable="false">
                  <circle cx="100" cy="80" r="34" fill="currentColor" />
                  <path
                    d="M30 200c0-40 31-66 70-66s70 26 70 66"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[var(--color-paper)]/95 backdrop-blur px-3 py-1.5 text-[11px] font-semibold uppercase tracking-normal text-[var(--color-ink-900)] border border-[var(--color-ink-100)]">
                {copy.badge}
              </span>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={2}>
            <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-accent-deep)]">
              {copy.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-normal text-[var(--color-ink-900)]">
              {copy.title}
            </h2>
            <p className="mt-5 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
              {copy.body}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="mailto:hi@mimofb.com"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-4 h-10 text-[13px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
              >
                <Mail className="h-4 w-4" />
                hi@mimofb.com
              </a>
              {process.env.NEXT_PUBLIC_LINKEDIN_URL ? (
                <a
                  href={process.env.NEXT_PUBLIC_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-ink-200)] text-[var(--color-ink-900)] px-4 h-10 text-[13px] font-semibold hover:border-[var(--color-ink-900)] transition-colors"
                >
                  <Link2 className="h-4 w-4" />
                  {copy.linkedin}
                </a>
              ) : null}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
