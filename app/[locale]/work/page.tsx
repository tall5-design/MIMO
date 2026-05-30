import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { CAMPAIGNS, slugFor } from "@/lib/campaigns";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageHeader } from "@/components/page-header";
import { Work } from "@/components/sections/work";
import { ProofGallery } from "@/components/sections/proof-gallery";
import { Compare } from "@/components/sections/compare";
import { CampaignMarquee } from "@/components/sections/campaign-marquee";
import { Footer } from "@/components/sections/footer";
import { FloatingDock } from "@/components/floating-dock";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mimofb.com";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const alternates = {
    canonical: `/${locale}/work`,
    languages: {
      en: "/en/work",
      zh: "/zh/work",
      "x-default": "/en/work",
    },
  };
  return locale === "zh"
    ? {
        title: "作品 · MIMO Kickstarter 上线内容与公开项目参考",
        description: "查看 MIMO 的公开视频、产品、创始人和 Kickstarter-style campaign 参考，以及可按品类筛选的作品。",
        alternates,
      }
    : {
        title: "Work · MIMO Kickstarter Launch Content and Public Project References",
        description: "Browse selected public project references across video, Kickstarter page assets, product, founder, and campaign work.",
        alternates,
      };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const dict = getDictionary(locale as Locale);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name:
      locale === "zh"
        ? "作品 · MIMO Kickstarter 上线内容与公开项目参考"
        : "Work · MIMO Kickstarter Launch Content and Public Project References",
    url: `${BASE}/${locale}/work`,
    inLanguage: locale === "zh" ? "zh-CN" : "en-US",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: CAMPAIGNS.length,
      itemListElement: CAMPAIGNS.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        url: `${BASE}/${locale}/work/${slugFor(c.name)}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <ScrollProgress />
      <Nav dict={dict} locale={locale as Locale} />
      <main id="main" className="flex-1">
        <PageHeader locale={locale as Locale} page="work" />
        <ProofGallery locale={locale as Locale} />
        <Work dict={dict} />
        <CampaignMarquee locale={locale as Locale} />
        <Compare locale={locale as Locale} />
      </main>
      <Footer dict={dict} locale={locale as Locale} />
      <FloatingDock locale={locale as Locale} />
    </>
  );
}
