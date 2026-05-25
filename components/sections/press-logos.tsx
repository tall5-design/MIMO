import { FadeIn } from "@/components/motion";

const OUTLETS = [
  "TechCrunch",
  "Engadget",
  "Yanko Design",
  "Gadget Flow",
  "GearJunkie",
  "Tom's Guide",
  "Wired",
  "The Verge",
  "Digital Trends",
  "New Atlas",
  "Hypebeast",
  "Highsnobiety",
];

export function PressLogos() {
  return (
    <section className="py-14 md:py-20 border-y border-[var(--color-ink-100)] bg-[var(--color-paper)]">
      <div className="container-x">
        <FadeIn className="text-center">
          <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--color-ink-400)]">
            Campaigns we&apos;ve operated have been covered in
          </p>
        </FadeIn>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-10 md:gap-x-12">
          {OUTLETS.map((o) => (
            <span
              key={o}
              className="font-display text-sm sm:text-base md:text-lg font-semibold tracking-tight text-[var(--color-ink-300)] hover:text-[var(--color-ink-900)] transition-colors cursor-default"
            >
              {o}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
