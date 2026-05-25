import { ArrowRight, Users } from "lucide-react";
import { FadeIn } from "@/components/motion";

const SLACK_URL = process.env.NEXT_PUBLIC_SLACK_INVITE_URL ?? "#contact";

export function FounderSlack() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-4xl mx-auto rounded-3xl border border-[var(--color-ink-100)] bg-[var(--color-paper)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 md:p-10">
              <span className="chip chip-green">
                <Users className="h-3 w-3" />
                Founder-to-founder
              </span>
              <h2 className="mt-4 font-display text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight tracking-[-0.025em] text-[var(--color-ink-900)]">
                Ask the founders we already launched — before you sign anything.
              </h2>
              <p className="mt-4 text-[var(--color-ink-500)] text-base leading-relaxed">
                We run a private Slack with the founders we have already shipped. Ask them anything: pricing,
                delivery, what we got wrong, whether we are actually worth the retainer. We do not moderate the
                channel and we never see what they reply to you.
              </p>
              <a
                href={SLACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-5 h-11 text-[14px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
              >
                Request Slack invite
                <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-3 text-[12px] text-[var(--color-ink-400)]">
                Approved within 24 hours after we verify you&apos;re a real founder.
              </p>
            </div>
            <div className="lg:col-span-5 bg-[var(--color-paper-warm)] border-t lg:border-t-0 lg:border-l border-[var(--color-ink-100)] p-8 md:p-10">
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-ink-400)]">
                In the channel right now
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  { brand: "CZUR", note: "$1.1M · Book scanner" },
                  { brand: "Lofree", note: "$1M · Keyboards" },
                  { brand: "VIZO", note: "$662K · AR glasses" },
                  { brand: "Aura Mate", note: "$675K · Scanner" },
                  { brand: "Funxim", note: "$522K · Wireless" },
                ].map((m) => (
                  <li key={m.brand} className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] text-[11px] font-semibold">
                      {m.brand.charAt(0)}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold text-[var(--color-ink-900)]">{m.brand}</p>
                      <p className="text-[11px] text-[var(--color-ink-400)] number-display">{m.note}</p>
                    </div>
                  </li>
                ))}
                <li className="text-[12px] text-[var(--color-ink-400)] pt-2 border-t border-[var(--color-ink-100)]">
                  + 24 more founders
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
