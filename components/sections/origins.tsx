import Image from "next/image";
import { Award, Globe, Sparkles, Users } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const HIGHLIGHTS = [
  {
    icon: Globe,
    kicker: "Markets",
    title: "US · UK · DE · JP · KR · TW",
    body: "Localized launches across English-speaking markets and Asian crowdfunding. Real boots on the ground in Hong Kong.",
  },
  {
    icon: Users,
    kicker: "Long-term partners",
    title: "Kickstarter & Indiegogo",
    body: "Direct relationships with platform reps. Editorial features. Project We Love + Trust Team Proven badges across our campaigns.",
  },
  {
    icon: Award,
    kicker: "Recognition",
    title: "2022 IGG Best Copywriting",
    body: "Indiegogo flew us out to share our case study at IGG San Francisco. Repeatedly invited to CES alongside their team.",
  },
  {
    icon: Sparkles,
    kicker: "Categories",
    title: "Electronics · Photo · Outdoor · Geek",
    body: "Eight years of operational muscle in consumer hardware. We say no to roughly half the projects we see.",
  },
];

export function Origins() {
  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper)]">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <FadeIn className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-hover)] font-medium">
              Origins · 2016 → today
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
              Eight years operating overseas crowdfunding.
            </h2>
            <p className="mt-5 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
              We started in 2016, helping Chinese hardware founders launch on Kickstarter and Indiegogo. Five campaigns in, one cleared <span className="text-[var(--color-ink-900)] font-semibold">$1 million</span>. Five more later, we had something that started to look like a repeatable system.
            </p>
            <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
              The scorecard today: <span className="text-[var(--color-ink-900)] font-semibold">$30M+ raised</span> across 100+ projects, <span className="text-[var(--color-ink-900)] font-semibold">$10M+</span> in Meta and Google spend, and working relationships with both platforms that take a new founder weeks to even begin to build.
            </p>

            <div className="mt-8 rounded-3xl overflow-hidden ring-1 ring-[var(--color-ink-100)] relative aspect-[4/3]">
              <Image
                src="/gator/image2.jpeg"
                alt="MIMO team at Indiegogo GOGO Awards 2022"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-900)]">
                  <Award className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  Indiegogo GOGO Awards · 2022
                </p>
                <p className="mt-2 text-[var(--color-paper)] text-[14px] font-medium">
                  Best Campaign Copywriting · received on stage in San Francisco
                </p>
              </div>
            </div>
          </FadeIn>

          <Stagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {HIGHLIGHTS.map((h) => {
              const Icon = h.icon;
              return (
                <StaggerItem key={h.title}>
                  <div className="h-full rounded-3xl bg-[var(--color-paper-warm)] ring-1 ring-[var(--color-ink-100)] p-6 md:p-7 hover:bg-[var(--color-paper)] hover:ring-[var(--color-ink-300)] transition-all duration-300">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[var(--color-ink-900)] text-[var(--color-paper)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-400)] font-semibold">
                      {h.kicker}
                    </p>
                    <h3 className="mt-1 font-display text-lg md:text-xl font-semibold tracking-tight text-[var(--color-ink-900)]">
                      {h.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                      {h.body}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
