import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { locales, type Locale } from "@/lib/i18n/config";
import {
  campaignBlurb,
  campaignDetail,
  campaignFeatures,
  campaignTagline,
  CAMPAIGNS,
  findCampaign,
  formatBackers,
  formatMoney,
  formatPct,
  slugFor,
} from "@/lib/campaigns";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getSiteCopy } from "@/lib/i18n/site-copy";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const l of locales) {
    for (const c of CAMPAIGNS) params.push({ locale: l, slug: slugFor(c.name) });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = findCampaign(slug);
  if (!c) return {};
  const activeLocale: Locale = locales.includes(locale as Locale) ? (locale as Locale) : "en";
  const tagline = campaignTagline(c, activeLocale);
  return {
    title: `${c.name} · ${tagline} · MIMO`,
    description: activeLocale === "zh"
      ? `${c.name} 公开项目参考。${tagline}。MIMO 可围绕类似项目搭建 Kickstarter 视频、社媒短片和上线素材。`
      : `${c.name} public project reference. ${tagline}. MIMO can build Kickstarter video, social cuts, and launch assets around similar work.`,
    openGraph: {
      title: `${c.name} · MIMO case study`,
      description: tagline,
      images: [{ url: c.image }],
    },
  };
}

export default async function CampaignPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const c = findCampaign(slug);
  if (!c) notFound();
  const dict = getDictionary(locale as Locale);
  const copy = getSiteCopy(locale as Locale).workDetail;
  const tagline = campaignTagline(c, locale as Locale);

  const related = CAMPAIGNS.filter(
    (other) => other.category === c.category && other.name !== c.name,
  ).slice(0, 3);

  const detail = campaignDetail(c.name);
  const blurb = campaignBlurb(c.name, locale as Locale);
  const features = campaignFeatures(blurb);
  const resultStats = detail
    ? [
        { label: copy.raised, value: formatMoney(detail.stats.raised, locale as Locale), accent: true },
        { label: copy.funded, value: formatPct(detail.stats.pctFunded), accent: true },
        ...(detail.stats.backers
          ? [{ label: copy.backers, value: formatBackers(detail.stats.backers) }]
          : []),
        { label: copy.goal, value: formatMoney(detail.stats.goal, locale as Locale) },
      ]
    : [];

  return (
    <>
      <ScrollProgress />
      <Nav dict={dict} locale={locale as Locale} />
      <main id="main" className="flex-1 bg-[var(--color-paper)]">
        <section className="border-b border-[var(--color-ink-100)] bg-[var(--color-paper-warm)]">
          <div className="container-x py-10 md:py-16">
            <Link
              href={`/${locale}#work`}
              className="inline-flex min-h-11 items-center gap-1.5 py-2 text-[13px] font-medium text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {copy.back}
            </Link>
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <span className="chip chip-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  {c.category} · {copy.operated}
                </span>
                <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-normal text-[var(--color-ink-900)]">
                  {c.name}
                </h1>
                <p className="mt-3 text-base md:text-lg text-[var(--color-ink-500)] max-w-xl">
                  {tagline}
                </p>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-5 h-11 text-[14px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
                >
                  {copy.view}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-[var(--color-ink-100)] bg-[var(--color-paper-soft)]">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {detail ? (
          <section className="py-12 md:py-16">
            <div className="container-x">
              <div className="flex items-baseline justify-between gap-4 flex-wrap">
                <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                  {copy.resultTitle}
                </h2>
                <p className="text-[12px] text-[var(--color-ink-400)]">{copy.dataNote}</p>
              </div>
              <div
                className={cn(
                  "mt-6 grid grid-cols-2 gap-4 md:gap-6",
                  resultStats.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3",
                )}
              >
                {resultStats.map((s) => (
                  <Stat key={s.label} label={s.label} value={s.value} accent={s.accent} />
                ))}
              </div>
            </div>
          </section>
        ) : (
          <section className="py-16 md:py-20">
            <div className="container-x grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <Stat label={copy.stats[0]} value={c.category} />
              <Stat label={copy.stats[1]} value={locale === "zh" ? "公开项目页面" : "Public project page"} />
              <Stat label={copy.stats[2]} value={copy.operator} />
            </div>
          </section>
        )}

        {detail ? (
          <section className="py-12 md:py-16 border-t border-[var(--color-ink-100)]">
            <div className="container-x">
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                {copy.highlights}
              </h2>
              {features.length > 0 ? (
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper-soft)] p-4 text-[14px] text-[var(--color-ink-700)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-deep)]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-base md:text-lg text-[var(--color-ink-500)] max-w-3xl leading-relaxed">
                  {blurb}
                </p>
              )}
            </div>
          </section>
        ) : null}

        <section className="py-12 md:py-16 border-y border-[var(--color-ink-100)]">
          <div className="container-x max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
              {copy.howTitle}
            </h2>
            <ul className="mt-6 space-y-3">
              {copy.bullets.map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-3 text-[15px] text-[var(--color-ink-700)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[14px] text-[var(--color-ink-400)]">
              {copy.prompt}
              {" "}
              <Link
                href={`/${locale}#contact`}
                className="font-semibold text-[var(--color-accent-deep)] hover:underline"
              >
                {copy.start} →
              </Link>
            </p>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="py-16 md:py-20">
            <div className="container-x">
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-normal text-[var(--color-ink-900)]">
                {copy.more} {c.category}
              </h2>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                {related.map((r) => (
                  <Link
                    key={r.name}
                    href={`/${locale}/work/${slugFor(r.name)}`}
                    className="group block rounded-lg border border-[var(--color-ink-100)] overflow-hidden hover:border-[var(--color-ink-900)] transition-colors"
                  >
                    <div className="relative aspect-[16/10] bg-[var(--color-paper-soft)]">
                      <Image
                        src={r.image}
                        alt={r.name}
                        fill
                        sizes="33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <p className="font-display text-base font-semibold text-[var(--color-ink-900)]">
                        {r.name}
                      </p>
                      <p className="mt-1 text-[12px] text-[var(--color-ink-400)] line-clamp-1">
                        {campaignTagline(r, locale as Locale)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer dict={dict} locale={locale as Locale} />
    </>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-lg border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-5">
      <p className="text-[11px] uppercase tracking-normal font-semibold text-[var(--color-ink-400)]">
        {label}
      </p>
      <p
        className={cn(
          "mt-1.5 font-display text-lg md:text-2xl font-semibold tracking-normal tabular-nums",
          accent ? "text-[var(--color-accent-deep)]" : "text-[var(--color-ink-900)]",
        )}
      >
        {value}
      </p>
    </div>
  );
}
