import { FadeIn } from "@/components/motion";

const PLATFORMS = [
  "Campaign video",
  "Kickstarter page",
  "Pre-launch",
  "Paid social",
  "Product proof",
  "Founder story",
  "Bilingual copy",
  "Rollout support",
];

export function TrustBar() {
  return (
    <section className="border-y border-[var(--color-ink-100)] bg-[var(--color-paper)] py-8 md:py-10">
      <div className="container-x">
        <FadeIn>
          <p className="text-center text-[11px] sm:text-xs uppercase tracking-normal text-[var(--color-ink-500)] font-medium">
            Launch assets built for product campaigns
          </p>
        </FadeIn>
        <div className="mt-6 overflow-hidden">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-12">
            {PLATFORMS.map((p) => (
              <span
                key={p}
                className="font-display text-base sm:text-lg md:text-xl font-semibold tracking-normal text-[var(--color-ink-300)] transition-colors hover:text-[var(--color-ink-700)]"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
