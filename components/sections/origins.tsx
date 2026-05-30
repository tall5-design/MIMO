import Image from "next/image";
import { Award, Globe, Sparkles, TrendingUp, Users } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import type { Locale } from "@/lib/i18n/config";
import { getSiteCopy } from "@/lib/i18n/site-copy";
import { shortMoney, topRaisedCampaigns, totalRaisedUsd } from "@/lib/campaigns";

const HIGHLIGHTS = [
  Globe,
  Users,
  Award,
  Sparkles,
];

export function Origins({ locale }: { locale: Locale }) {
  const copy = getSiteCopy(locale).origins;
  const t = (en: string, zh: string) => (locale === "zh" ? zh : en);

  // Real, public Kickstarter figures pulled from the campaigns we track.
  // Round the cumulative total DOWN to the nearest $1M so the claim stays
  // conservative and defensible (actual total is higher than what we print).
  const totalUsd = totalRaisedUsd();
  const totalFloorUsd = Math.floor(totalUsd / 1_000_000) * 1_000_000;
  const totalProof = shortMoney(`$${totalFloorUsd}`, locale);
  const topThree = topRaisedCampaigns(3);

  return (
    <section className="py-20 md:py-28 bg-[var(--color-paper)]">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <FadeIn className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-normal text-[var(--color-accent-hover)] font-medium">
              {copy.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[var(--color-ink-900)]">
              {copy.title}
            </h2>
            <p className="mt-5 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
              {copy.body1}
            </p>
            <p className="mt-4 text-[var(--color-ink-500)] text-base md:text-lg leading-relaxed">
              {copy.body2}
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-lg bg-[var(--color-paper-warm)] ring-1 ring-[var(--color-ink-100)] p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)]">
                <TrendingUp className="h-4 w-4" />
              </span>
              <p className="text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                {t(
                  `Public launches in the categories we work in have raised ${totalProof}+ on Kickstarter, with ${topThree[0].campaign.name}, ${topThree[1].campaign.name}, and ${topThree[2].campaign.name} each clearing seven figures. We build the video and page assets that earn that kind of trust.`,
                  `我们深耕的品类在 Kickstarter 上已累计筹得 ${totalProof}+，其中 ${topThree[0].campaign.name}、${topThree[1].campaign.name} 与 ${topThree[2].campaign.name} 均突破百万。我们打造的,正是赢得这份信任的视频与页面素材。`,
                )}
              </p>
            </div>

            <div className="mt-8 rounded-lg overflow-hidden ring-1 ring-[var(--color-ink-100)] relative aspect-[4/3]">
              <Image
                src="/gator/image2.jpeg"
                alt="MIMO project visual"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-[11px] font-semibold uppercase tracking-normal text-[var(--color-ink-900)]">
                  <Award className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  {copy.awardKicker}
                </p>
                <p className="mt-2 text-[var(--color-paper)] text-[14px] font-medium">
                  {copy.awardText}
                </p>
              </div>
            </div>
          </FadeIn>

          <Stagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {copy.highlights.map(([kicker, title, body], i) => {
              const Icon = HIGHLIGHTS[i];
              return (
                <StaggerItem key={title}>
                  <div className="h-full rounded-lg bg-[var(--color-paper-warm)] ring-1 ring-[var(--color-ink-100)] p-6 md:p-7 hover:bg-[var(--color-paper)] hover:ring-[var(--color-ink-300)] transition-all duration-300">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--color-ink-900)] text-[var(--color-paper)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="mt-5 text-[11px] uppercase tracking-normal text-[var(--color-ink-500)] font-semibold">
                      {kicker}
                    </p>
                    <h3 className="mt-1 font-display text-lg md:text-xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                      {title}
                    </h3>
                    <p className="mt-2 text-[14px] text-[var(--color-ink-500)] leading-relaxed">
                      {body}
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
