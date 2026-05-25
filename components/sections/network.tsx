import {
  Building2,
  Factory,
  MicVocal,
  Newspaper,
  Plug,
  Radio,
  Truck,
  UserCheck,
} from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const POOLS = [
  {
    icon: UserCheck,
    title: "Platform reps",
    metric: "Direct lines",
    body: "Kickstarter and Indiegogo account managers we have worked with for years. Verification escalations, editorial features, Project We Love placement — handled with one Slack message, not three weeks of email tag.",
  },
  {
    icon: Newspaper,
    title: "Tech press",
    metric: "300+ outlets",
    body: "TechCrunch, Engadget, Yanko Design, Gadget Flow, GearJunkie, Tom's Guide, The Verge contributors. Warm pitches that get opened — not cold blasts that get filtered.",
  },
  {
    icon: MicVocal,
    title: "Creators",
    metric: "1,200+ vetted",
    body: "YouTube and TikTok creators graded by category — productivity, EDC, photo, audio, mobility. We have the real CPM data and the off-the-record notes on who delivers.",
  },
  {
    icon: Radio,
    title: "Newsletter operators",
    metric: "80+ niches",
    body: "Morning Brew, Stratechery alternatives, Hacker News, Reddit moderators. We pitch the operator who controls the send button — no middleman, no margin stacking.",
  },
  {
    icon: Factory,
    title: "Manufacturing partners",
    metric: "Shenzhen + Dongguan",
    body: "If your samples are eight weeks out, we know who can shave that to three. Tooling shops, PCB houses, packaging vendors — all vetted, all paid on time.",
  },
  {
    icon: Truck,
    title: "Fulfillment ops",
    metric: "BackerKit + 3PL",
    body: "BackerKit certified. Freight forwarders in HK, Shenzhen, LA, Rotterdam. Customs brokers who already know your harmonised codes. Post-funding is a separate war — we have run it.",
  },
  {
    icon: Plug,
    title: "Warmed ad accounts",
    metric: "$10M+ spend history",
    body: "Meta and Google ad accounts with years of spend history. New accounts get throttled at launch — precisely when you can least afford it. Ours scale on day one.",
  },
  {
    icon: Building2,
    title: "Legal and finance",
    metric: "HK / US / EU",
    body: "Trademark counsel, IP firms, accountants who actually understand crowdfunding revenue recognition, escrow structures, and Stripe payout timing for hardware.",
  },
];

export function Network() {
  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper-warm)]">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
            The moat
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
            Our real product is the rolodex.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg">
            Eight years of relationships you cannot rent. This is what new agencies cannot copy, and what gets you to launch in 8 weeks instead of 8 months.
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {POOLS.map((p) => {
            const Icon = p.icon;
            return (
              <StaggerItem key={p.title}>
                <div className="group h-full rounded-3xl bg-[var(--color-paper)] ring-1 ring-[var(--color-ink-100)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)] hover:ring-[var(--color-accent)]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[var(--color-ink-50)] text-[var(--color-ink-700)] group-hover:bg-[var(--color-accent)] group-hover:text-white transition-colors">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[var(--color-accent-deep)] bg-[var(--color-accent-soft)] px-2 py-1 rounded-full">
                      {p.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-[var(--color-ink-900)]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[13px] sm:text-sm text-[var(--color-ink-500)] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
