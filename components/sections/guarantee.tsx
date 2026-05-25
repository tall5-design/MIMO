import { Check, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { FadeIn } from "@/components/motion";

export function Guarantee({ dict }: { dict: Dictionary }) {
  const isZh = (dict.nav.work as string) === "案例";
  return (
    <section className="py-20 md:py-28 bg-[var(--color-ink-900)] text-[var(--color-paper)] relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 90% 10%, rgba(5,206,120,0.35), transparent 50%), radial-gradient(circle at 10% 100%, rgba(14,165,233,0.24), transparent 55%)",
        }}
      />
      <div className="container-x relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <FadeIn>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/8 ring-1 ring-white/15 px-3.5 py-1.5 text-[12px] font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              {isZh ? "先验证再放量" : "Validation before scale"}
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
              {dict.guarantee.title}
            </h2>
            <p className="mt-5 text-[var(--color-ink-200)] text-base md:text-lg leading-relaxed max-w-xl">
              {dict.guarantee.body}
            </p>
          </FadeIn>

          <FadeIn delay={2}>
            <ul className="space-y-3">
              {dict.guarantee.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 rounded-lg bg-white/5 ring-1 ring-white/10 px-5 py-4"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink-900)]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[14px] sm:text-base">{b}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
