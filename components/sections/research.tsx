import { ClipboardList, Microscope, Target, Users } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const STEPS = [
  {
    n: "R1",
    icon: Microscope,
    title: "Market and competitor teardown",
    body: "We rip apart every comparable product on Amazon, Kickstarter, Indiegogo, and direct-to-consumer. Price ladders, feature deltas, review sentiment, return rates. You leave with a single page showing where your product wins, and where it bleeds.",
    deliverables: ["Top 12 competitors mapped", "Price + feature matrix", "Review-mining sentiment heatmap", "White-space opportunity ranking"],
  },
  {
    n: "R2",
    icon: Users,
    title: "Backer profiling",
    body: "Who actually pledges in your category? We pull historical Kickstarter data — backer counts by tier, repeat-pledge cohorts, geographic spread, average pledge value. Then we run cheap survey panels to validate the persona before creative starts.",
    deliverables: ["3 backer personas with verbatim quotes", "Tier-sensitivity model", "Geo + age + income breakdown", "Validation survey (n ≥ 200)"],
  },
  {
    n: "R3",
    icon: Target,
    title: "Demand testing",
    body: "Before a dollar of production-grade marketing, we run $200–$2,000 in price-disclosed ads. Cost per email lead, post engagement, landing conversion. The output is a go / no-go with hard numbers — not a vibe, not a feeling.",
    deliverables: ["Real ad creative tested in market", "CPL benchmark", "Landing conversion %", "Written go / no-go recommendation"],
  },
  {
    n: "R4",
    icon: ClipboardList,
    title: "Pricing and funding-target model",
    body: "We model your funding goal against actual pledge-tier conversion data from comparable hardware campaigns. Stretch goals map to ad-spend break-even. You launch with a number we can defend in front of a board.",
    deliverables: ["Funding goal recommendation", "Tier pricing + rewards", "Stretch goal ladder", "Break-even ad CPL by day"],
  },
];

export function Research() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
            How we research
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            Four research lenses. All four run before we touch a logo.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            Most agencies start with brand guidelines. We start with the question of whether your category will actually support a launch — and refund you if it won't.
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.n}>
                <div className="h-full rounded-3xl bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl md:text-4xl font-semibold text-[var(--color-ink-100)] leading-none">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl md:text-2xl font-semibold tracking-tight text-[var(--color-ink-900)]">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[14px] sm:text-[15px] text-[var(--color-ink-500)] leading-relaxed">
                    {s.body}
                  </p>
                  <div className="mt-5 pt-5 border-t border-[var(--color-ink-100)]">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-400)] font-semibold">
                      What you get
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {s.deliverables.map((d) => (
                        <li
                          key={d}
                          className="inline-flex items-center rounded-full bg-[var(--color-ink-50)] px-2.5 py-1 text-[12px] font-medium text-[var(--color-ink-700)]"
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
