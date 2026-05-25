import { Link2, Mail } from "lucide-react";
import { FadeIn } from "@/components/motion";

export function Founder() {
  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper-warm)] border-y border-[var(--color-ink-100)]">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center max-w-5xl mx-auto">
          <FadeIn className="lg:col-span-5">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-[var(--color-ink-100)]">
              {/* Placeholder portrait — replace /founder.jpg in /public when ready */}
              <div className="absolute inset-0 grid place-items-center">
                <svg viewBox="0 0 200 200" className="h-2/3 w-2/3 text-[var(--color-ink-300)]">
                  <circle cx="100" cy="80" r="34" fill="currentColor" />
                  <path
                    d="M30 200c0-40 31-66 70-66s70 26 70 66"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[var(--color-paper)]/95 backdrop-blur px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-900)] border border-[var(--color-ink-100)]">
                Founder · Hong Kong
              </span>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={2}>
            <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--color-accent-deep)]">
              The team
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-[-0.025em] text-[var(--color-ink-900)]">
              Built by an operator who has run the platform
              <br className="hidden md:block" /> from inside.
            </h2>
            <p className="mt-5 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
              Since 2016 our founder has personally operated more than 100 crowdfunding campaigns end-to-end.
              Wrote the copy that took home the 2022 Indiegogo Best Campaign Copywriting Award. Direct working
              relationships with the platform reps you would have to chase for months. Still replies to founder DMs
              the same day — usually inside an hour.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="mailto:hi@mimofb.com"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-4 h-10 text-[13px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
              >
                <Mail className="h-4 w-4" />
                hi@mimofb.com
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-ink-200)] text-[var(--color-ink-900)] px-4 h-10 text-[13px] font-semibold hover:border-[var(--color-ink-900)] transition-colors"
              >
                <Link2 className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
