import { CAMPAIGN_NAMES } from "@/lib/campaigns";
import { FadeIn } from "@/components/motion";

export function CampaignMarquee() {
  const half = Math.ceil(CAMPAIGN_NAMES.length / 2);
  const row1 = CAMPAIGN_NAMES.slice(0, half);
  const row2 = CAMPAIGN_NAMES.slice(half);
  const r1 = [...row1, ...row1];
  const r2 = [...row2, ...row2];

  return (
    <section className="relative py-16 md:py-24 bg-[var(--color-paper)] border-y border-[var(--color-ink-100)] overflow-hidden">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
            The portfolio
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            Every brand on this wall picked us.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            48+ live campaigns we have operated end-to-end. Scrolling because there are too many to list.
          </p>
        </FadeIn>
      </div>

      <div className="mt-12 md:mt-16 relative space-y-3 md:space-y-4">
        <div className="overflow-hidden">
          <div className="flex animate-[marquee_60s_linear_infinite] whitespace-nowrap will-change-transform">
            {r1.map((name, i) => (
              <span
                key={`r1-${i}`}
                className="mx-3 md:mx-4 inline-flex items-center rounded-full bg-[var(--color-ink-50)] px-4 md:px-5 py-2 md:py-2.5 font-display text-base md:text-xl font-semibold tracking-tight text-[var(--color-ink-700)] hover:bg-[var(--color-accent-soft)] hover:text-[var(--color-accent-deep)] transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="flex animate-[marquee_70s_linear_infinite_reverse] whitespace-nowrap will-change-transform">
            {r2.map((name, i) => (
              <span
                key={`r2-${i}`}
                className="mx-3 md:mx-4 inline-flex items-center rounded-full bg-[var(--color-ink-900)] px-4 md:px-5 py-2 md:py-2.5 font-display text-base md:text-xl font-semibold tracking-tight text-[var(--color-paper)] hover:bg-[var(--color-accent)] hover:text-[var(--color-ink-900)] transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent"
        />
      </div>
    </section>
  );
}
