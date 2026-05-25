import {
  ArrowRight,
  Boxes,
  Compass,
  Rocket,
  Sparkles,
  Target,
  Truck,
} from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

type Stage = {
  n: string;
  weeks: string;
  icon: typeof Compass;
  title: string;
  body: string;
  outputs: string[];
};

const STAGES: Stage[] = [
  {
    n: "01",
    weeks: "Week 1–2",
    icon: Compass,
    title: "Validate before we spend",
    body: "Market teardown, backer profiling, competitor pricing. We decide together whether Kickstarter is the right venue before a single dollar goes to production or ads.",
    outputs: ["Written go / no-go", "Funding target model", "3 backer personas", "Position one-liner"],
  },
  {
    n: "02",
    weeks: "Week 2–4",
    icon: Sparkles,
    title: "Build the creative",
    body: "Hero film, lifestyle photography, ad variants, campaign page, email sequences. Our award-winning copy team writes every headline — and tests three variants against each other before any goes live.",
    outputs: ["60–90s hero film", "Studio photography", "5+ ad creatives tested in market", "Page draft v1"],
  },
  {
    n: "03",
    weeks: "Week 4–8",
    icon: Target,
    title: "Pre-launch testing",
    body: "$200–$2,000 in price-disclosed ads in developed markets. We measure cost-per-lead, post engagement, and landing conversion. Numbers strong → scale. Numbers weak → no launch, refund what's left.",
    outputs: ["10,000+ email leads target", "CPL + CTR benchmarks", "Page refined to data", "Launch readiness sign-off"],
  },
  {
    n: "04",
    weeks: "Launch week",
    icon: Rocket,
    title: "Launch and operate",
    body: "Day one war room. We staff comments, optimise ads hourly, push press, chase stretch goals. Most of our campaigns funded within the first few hours.",
    outputs: ["Funded day 1", "Daily ad + KS reports", "Press placements", "Stretch goal unlocks"],
  },
  {
    n: "05",
    weeks: "Post-launch",
    icon: Boxes,
    title: "Late-pledge and BackerKit",
    body: "Late-pledge funnel ads. BackerKit surveys. Add-ons. This window routinely adds 20–40% on top of the campaign total — and most agencies cut spend the day the timer hits zero.",
    outputs: ["Late-pledge revenue", "BackerKit setup", "Add-on sales", "Backer support flow"],
  },
  {
    n: "06",
    weeks: "Fulfillment",
    icon: Truck,
    title: "Ship to backers, hand off to D2C",
    body: "Manufacturing oversight, freight, customs, fulfillment, Shopify handover. Your one-time campaign becomes the start of a real brand — not a bonfire.",
    outputs: ["3PL + freight ops", "Customs clearance", "Shopify store", "Retention playbook"],
  },
];

export function PushJourney() {
  return (
    <section id="journey" className="py-20 md:py-28 bg-[var(--color-paper-warm)] border-y border-[var(--color-ink-100)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            Start to finish
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-medium leading-tight tracking-tight text-[var(--color-ink-900)]">
            From idea on a napkin to shipped to backers.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
            Six stages. One team. Every stage ships specific outputs and clears an honest gate — we don't move forward until the data says we can.
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {STAGES.map((s, i) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.n}>
                <div className="group relative h-full rounded-2xl bg-[var(--color-paper)] border border-[var(--color-ink-100)] p-6 md:p-7 transition-colors duration-300 hover:border-[var(--color-ink-900)]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--color-ink-200)] text-[var(--color-ink-900)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-400)] font-semibold tabular-nums">
                      {s.n} · {s.weeks}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl md:text-2xl font-medium tracking-tight text-[var(--color-ink-900)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                    {s.body}
                  </p>
                  <ul className="mt-5 pt-5 border-t border-[var(--color-ink-100)] flex flex-wrap gap-1.5">
                    {s.outputs.map((o) => (
                      <li
                        key={o}
                        className="inline-flex items-center rounded-full bg-[var(--color-paper-warm)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-ink-700)]"
                      >
                        {o}
                      </li>
                    ))}
                  </ul>
                  {i < STAGES.length - 1 ? (
                    <ArrowRight
                      aria-hidden
                      className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--color-ink-200)] group-hover:text-[var(--color-accent)] transition-colors"
                    />
                  ) : null}
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
