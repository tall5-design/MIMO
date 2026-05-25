import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { locales, type Locale } from "@/lib/i18n/config";
import { CAMPAIGNS, findCampaign, slugFor } from "@/lib/campaigns";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/sections/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { getDictionary } from "@/lib/i18n/dictionaries";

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
  const { slug } = await params;
  const c = findCampaign(slug);
  if (!c) return {};
  return {
    title: `${c.name} — ${c.tagline} · MIMO case study`,
    description: `${c.name} crowdfunding case study. ${c.tagline}. Operated end-to-end by MIMO.`,
    openGraph: {
      title: `${c.name} · MIMO case study`,
      description: c.tagline,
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

  const related = CAMPAIGNS.filter(
    (other) => other.category === c.category && other.name !== c.name,
  ).slice(0, 3);

  return (
    <>
      <ScrollProgress />
      <Nav dict={dict} locale={locale as Locale} />
      <main id="main" className="flex-1 bg-[var(--color-paper)]">
        <section className="border-b border-[var(--color-ink-100)] bg-[var(--color-paper-warm)]">
          <div className="container-x py-10 md:py-16">
            <Link
              href={`/${locale}#work`}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-ink-500)] hover:text-[var(--color-ink-900)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all campaigns
            </Link>
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <span className="chip chip-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  {c.category} · Operated end-to-end
                </span>
                <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--color-ink-900)]">
                  {c.name}
                </h1>
                <p className="mt-3 text-base md:text-lg text-[var(--color-ink-500)] max-w-xl">
                  {c.tagline}
                </p>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-ink-900)] text-[var(--color-paper)] px-5 h-11 text-[14px] font-semibold hover:bg-[var(--color-ink-700)] transition-colors"
                >
                  View on Kickstarter
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--color-ink-100)] bg-[var(--color-paper-soft)]">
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

        <section className="py-16 md:py-20">
          <div className="container-x grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <Stat label="Campaign category" value={c.category} />
            <Stat label="Platform" value="Kickstarter" />
            <Stat label="Operated by" value="MIMO · Hong Kong" />
          </div>
        </section>

        <section className="py-12 md:py-16 border-y border-[var(--color-ink-100)]">
          <div className="container-x max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[var(--color-ink-900)]">
              How MIMO operated this campaign
            </h2>
            <ul className="mt-6 space-y-3">
              {[
                "Market teardown + backer profiling before page draft",
                "Studio photo + 90s hero film + 6 ad variants tested",
                "10,000+ email leads built in pre-launch with $200–$2K test budget",
                "Day-1 war room: ads, comments, PR, stretch goals",
                "BackerKit + freight + 3PL hand-off to D2C",
              ].map((s) => (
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
              Want this for your campaign?
              {" "}
              <Link
                href={`/${locale}#contact`}
                className="font-semibold text-[var(--color-accent-deep)] hover:underline"
              >
                Start a conversation →
              </Link>
            </p>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="py-16 md:py-20">
            <div className="container-x">
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[var(--color-ink-900)]">
                More in {c.category}
              </h2>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                {related.map((r) => (
                  <Link
                    key={r.name}
                    href={`/${locale}/work/${slugFor(r.name)}`}
                    className="group block rounded-2xl border border-[var(--color-ink-100)] overflow-hidden hover:border-[var(--color-ink-900)] transition-colors"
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
                        {r.tagline}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer dict={dict} />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[var(--color-ink-100)] bg-[var(--color-paper)] p-5">
      <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[var(--color-ink-400)]">
        {label}
      </p>
      <p className="mt-1.5 font-display text-lg md:text-xl font-semibold tracking-tight text-[var(--color-ink-900)]">
        {value}
      </p>
    </div>
  );
}
