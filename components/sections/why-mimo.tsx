import {
  CalendarClock,
  HandCoins,
  LineChart,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const REASONS = [
  {
    icon: LineChart,
    kicker: "Track record",
    title: "Five $1M+ campaigns, $30M raised, all verifiable",
    body: "Most agencies pitch what they could do. We pitch with screenshots of what we already did — CZUR ET Max ($1.1M), Lofree Flow 2 ($1M), VIZO Z1 Pro ($662K), every one of them linked to the live Kickstarter page so you can verify the backer count yourself.",
  },
  {
    icon: HandCoins,
    kicker: "Skin in the game",
    title: "Weak data → no launch + refund",
    body: "Initial ad test runs under $2,000 on real, price-disclosed creative. If CPL is high, engagement is flat, or landing pages don't convert, we recommend not launching and refund what's left. Written into the contract — not something we say in the meeting then forget.",
  },
  {
    icon: CalendarClock,
    kicker: "Speed to launch",
    title: "8 weeks to launch, not 8 months",
    body: "Kickstarter verification, ad account thaw, PR outreach that takes new founders weeks happen for us in days. Eight years of platform relationships compound into operational muscle memory you cannot rent.",
  },
  {
    icon: Network,
    kicker: "The rolodex",
    title: "Press, creators, factories, BackerKit",
    body: "300+ tech press contacts we have placed campaigns into before. 1,200+ vetted creators with real CPM data by category. Shenzhen and Dongguan tooling shops on speed-dial. Warmed Meta and Google ad accounts with $10M+ spend history that don't get throttled at launch.",
  },
  {
    icon: Sparkles,
    kicker: "Award-recognised craft",
    title: "2022 Indiegogo Best Copywriting Award",
    body: "Indiegogo flew us to San Francisco to share the playbook. We are invited to CES alongside their team. The pages we write convert because they are written by operators who have read a thousand winning ones — and shipped the next ones.",
  },
  {
    icon: ShieldCheck,
    kicker: "You stay in control",
    title: "Every account stays in your name",
    body: "On day one we register every account — Kickstarter, Indiegogo, Meta, Google, BackerKit — under your brand email. We log in; you own the asset. Revoke our access in a single click anytime. You always have the keys.",
  },
];

export function WhyMimo() {
  return (
    <section id="why-mimo" className="py-20 md:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            Why MIMO
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-medium leading-tight tracking-tight text-[var(--color-ink-900)]">
            Six reasons founders pick us — usually after one or two other agencies.
          </h2>
          <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
            Most founders we close have already burned cycles with someone else. These are the six things that flip the decision.
          </p>
        </FadeIn>

        <Stagger className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {REASONS.map((r) => {
            const Icon = r.icon;
            return (
              <StaggerItem key={r.title}>
                <div className="h-full rounded-2xl border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-6 md:p-7 transition-colors duration-300 hover:border-[var(--color-ink-900)]">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-ink-900)] text-[var(--color-paper)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent-deep)] font-semibold">
                      {r.kicker}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg md:text-xl font-medium tracking-tight text-[var(--color-ink-900)]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                    {r.body}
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
