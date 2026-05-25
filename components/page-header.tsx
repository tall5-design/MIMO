import { FadeIn } from "@/components/motion";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

type HeaderKey = keyof Dictionary["pageHeaders"];

export function PageHeader({
  locale,
  page,
}: {
  locale: Locale;
  page: HeaderKey;
}) {
  const dict = getDictionary(locale);
  const h = dict.pageHeaders[page];
  return (
    <section className="bg-[var(--color-paper-warm)] border-b border-[var(--color-ink-100)]">
      <div className="container-x py-14 md:py-24">
        <FadeIn className="max-w-3xl">
          <span className="chip chip-green">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            {h.kicker}
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--color-ink-900)]">
            {h.title}
          </h1>
          <p className="mt-5 text-base md:text-xl text-[var(--color-ink-500)] leading-relaxed">
            {h.intro}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
